// Replit Auth integration for Digital Workshop Collaboration Board
import * as client from "openid-client";
import { TokenSet } from "openid-client";
import passport, { AuthenticateCallback } from "passport";
import { Strategy } from "passport-openidconnect";
import session from "express-session";
import type { Express, RequestHandler } from "express";
import memoize from "memoizee";
import connectPg from "connect-pg-simple";
import { storage } from "./storage";

// Validate required environment variables
if (!process.env.REPLIT_DOMAINS) {
  throw new Error("Environment variable REPLIT_DOMAINS not provided");
}
if (!process.env.SESSION_SECRET) {
  throw new Error("Environment variable SESSION_SECRET not provided");
}
if (!process.env.REPL_ID) {
  throw new Error("Environment variable REPL_ID not provided");
}

interface OIDCConfig {
  configuration: any;
  clientId: string;
  issuerUrl: string;
}

const getOidcConfig = memoize(
  async (): Promise<OIDCConfig> => {
    console.log("Attempting to discover OIDC config...");
    const issuerUrl = process.env.ISSUER_URL ?? "https://replit.com/oidc";
    const clientId = process.env.REPL_ID!;
    
    try {
      // Use openid-client v6 discovery API
      const configuration = await client.discovery(
        new URL(issuerUrl),
        clientId,
        '' // No client secret for Replit Auth
      );
      
      console.log("OIDC discovery successful:", {
        authorization_endpoint: configuration.authorization_endpoint,
        token_endpoint: configuration.token_endpoint,
        userinfo_endpoint: configuration.userinfo_endpoint,
        end_session_endpoint: configuration.end_session_endpoint,
      });
      
      return { configuration, clientId, issuerUrl };
    } catch (error) {
      console.warn("OIDC discovery failed, using fallback configuration:", error);
      
      // Create fallback configuration object
      const configuration = {
        issuer: issuerUrl,
        authorization_endpoint: `${issuerUrl}/auth`,
        token_endpoint: `${issuerUrl}/token`,
        userinfo_endpoint: `${issuerUrl}/userinfo`,
        end_session_endpoint: `${issuerUrl}/logout`,
        client_id: clientId,
        client_secret: '',
      };
      
      console.log("Using fallback OIDC config:", {
        authorization_endpoint: configuration.authorization_endpoint,
        token_endpoint: configuration.token_endpoint,
        userinfo_endpoint: configuration.userinfo_endpoint,
      });
      
      return { configuration, clientId, issuerUrl };
    }
  },
  { maxAge: 3600 * 1000 }
);

export function getSession() {
  const sessionTtl = 7 * 24 * 60 * 60 * 1000; // 1 week
  const pgStore = connectPg(session);
  const sessionStore = new pgStore({
    conString: process.env.DATABASE_URL,
    createTableIfMissing: true, // Changed to true to auto-create sessions table
    ttl: sessionTtl,
    tableName: "sessions",
  });
  
  const isProduction = process.env.NODE_ENV === 'production';
  
  return session({
    secret: process.env.SESSION_SECRET!,
    store: sessionStore,
    resave: false,
    saveUninitialized: false,
    cookie: {
      httpOnly: true,
      secure: isProduction, // Only secure in production
      sameSite: 'lax', // Changed from 'strict' to 'lax' for OAuth compatibility
      maxAge: sessionTtl,
    },
  });
}

function updateUserSession(user: any, tokenSet: TokenSet) {
  const claims = tokenSet.claims();
  user.claims = claims;
  user.access_token = tokenSet.access_token;
  user.refresh_token = tokenSet.refresh_token;
  user.expires_at = claims?.exp;
}

async function upsertUser(claims: any) {
  await storage.upsertUser({
    id: claims.sub,
    email: claims.email,
    firstName: claims.first_name,
    lastName: claims.last_name,
    profileImageUrl: claims.profile_image_url,
  });
}

export async function setupAuth(app: Express) {
  app.set("trust proxy", 1);
  app.use(getSession());
  app.use(passport.initialize());
  app.use(passport.session());

  const { configuration, clientId, issuerUrl } = await getOidcConfig();

  // Setup strategy for each domain
  const domains = process.env.REPLIT_DOMAINS!.split(",");
  console.log("Setting up strategies for domains:", domains);
  
  for (const domain of domains) {
    const strategyName = `replitauth:${domain}`;
    console.log(`Creating strategy: ${strategyName}`);
    
    const strategy = new Strategy(
      {
        issuer: issuerUrl,
        authorizationURL: configuration.authorization_endpoint || `${issuerUrl}/auth`,
        tokenURL: configuration.token_endpoint || `${issuerUrl}/token`,
        userInfoURL: configuration.userinfo_endpoint || `${issuerUrl}/userinfo`,
        clientID: clientId,
        clientSecret: '', // Replit Auth doesn't require a client secret
        callbackURL: `https://${domain}/api/callback`,
        scope: ['openid', 'email', 'profile'],
      },
      // Correct callback signature for passport-openidconnect:
      // (issuer, sub, profile, jwtClaims, accessToken, refreshToken, params, done)
      async (issuer: string, sub: string, profile: any, jwtClaims: any, accessToken: string, refreshToken: string, params: any, done: AuthenticateCallback) => {
        try {
          const user = {
            access_token: accessToken,
            refresh_token: refreshToken,
            claims: jwtClaims,
            expires_at: jwtClaims?.exp
          };
          
          await upsertUser(jwtClaims);
          done(null, user);
        } catch (error) {
          console.error("Authentication error:", error);
          done(error);
        }
      }
    );
    passport.use(strategyName, strategy);
    console.log(`Strategy registered: ${strategyName}`);
  }
  
  // Also create a fallback strategy for localhost development
  if (!domains.includes('localhost')) {
    const localhostStrategyName = 'replitauth:localhost';
    console.log(`Creating localhost development strategy: ${localhostStrategyName}`);
    
    const localhostStrategy = new Strategy(
      {
        issuer: issuerUrl,
        authorizationURL: configuration.authorization_endpoint || `${issuerUrl}/auth`,
        tokenURL: configuration.token_endpoint || `${issuerUrl}/token`,
        userInfoURL: configuration.userinfo_endpoint || `${issuerUrl}/userinfo`,
        clientID: clientId,
        clientSecret: '',
        callbackURL: `http://localhost:5000/api/callback`,
        scope: ['openid', 'email', 'profile'],
      },
      async (issuer: string, sub: string, profile: any, jwtClaims: any, accessToken: string, refreshToken: string, params: any, done: AuthenticateCallback) => {
        try {
          const user = {
            access_token: accessToken,
            refresh_token: refreshToken,
            claims: jwtClaims,
            expires_at: jwtClaims?.exp
          };
          
          await upsertUser(jwtClaims);
          done(null, user);
        } catch (error) {
          console.error("Authentication error:", error);
          done(error);
        }
      }
    );
    passport.use(localhostStrategyName, localhostStrategy);
    console.log(`Localhost strategy registered: ${localhostStrategyName}`);
  }

  passport.serializeUser((user: Express.User, cb) => cb(null, user));
  passport.deserializeUser((user: Express.User, cb) => cb(null, user));

  app.get("/api/login", (req, res, next) => {
    // Debug log to see what hostname we're getting
    console.log("Login request - req.hostname:", req.hostname);
    console.log("Login request - req.headers.host:", req.headers.host);
    console.log("Login request - req.get('host'):", req.get('host'));
    console.log("Login request - req.headers.origin:", req.headers.origin);
    console.log("Login request - req.headers.referer:", req.headers.referer);
    
    // Check if the request is coming through a public Replit domain
    const origin = req.headers.origin || req.headers.referer || '';
    const domains = process.env.REPLIT_DOMAINS!.split(",");
    
    // Use production domain strategy if request comes from public domain
    const isFromPublicDomain = domains.some(domain => origin.includes(domain));
    
    let strategyName: string;
    if (isFromPublicDomain) {
      const publicDomain = domains.find(domain => origin.includes(domain));
      strategyName = `replitauth:${publicDomain}`;
      console.log("Using PUBLIC domain strategy:", strategyName);
    } else {
      // Use localhost strategy for local development
      const host = req.get('host') || req.hostname;
      const hostWithoutPort = host.split(':')[0];
      strategyName = `replitauth:${hostWithoutPort}`;
      console.log("Using LOCAL strategy:", strategyName);
    }
    
    passport.authenticate(strategyName, {
      prompt: "login consent",
      scope: ["openid", "email", "profile"],
    })(req, res, next);
  });

  app.get("/api/callback", (req, res, next) => {
    // Debug log to see what hostname we're getting
    console.log("Callback request - req.hostname:", req.hostname);
    console.log("Callback request - req.headers.host:", req.headers.host);
    console.log("Callback request - req.get('host'):", req.get('host'));
    console.log("Callback request - req.headers.origin:", req.headers.origin);
    console.log("Callback request - req.headers.referer:", req.headers.referer);
    
    // Check if the request is coming through a public Replit domain
    const origin = req.headers.origin || req.headers.referer || '';
    const domains = process.env.REPLIT_DOMAINS!.split(",");
    
    // Use production domain strategy if request comes from public domain
    const isFromPublicDomain = domains.some(domain => origin.includes(domain));
    
    let strategyName: string;
    if (isFromPublicDomain) {
      const publicDomain = domains.find(domain => origin.includes(domain));
      strategyName = `replitauth:${publicDomain}`;
      console.log("Using PUBLIC domain callback strategy:", strategyName);
    } else {
      // Use localhost strategy for local development
      const host = req.get('host') || req.hostname;
      const hostWithoutPort = host.split(':')[0];
      strategyName = `replitauth:${hostWithoutPort}`;
      console.log("Using LOCAL callback strategy:", strategyName);
    }
    
    passport.authenticate(strategyName, {
      successReturnToOrRedirect: "/",
      failureRedirect: "/api/login",
    })(req, res, next);
  });

  app.get("/api/logout", async (req, res) => {
    const { configuration, clientId, issuerUrl } = await getOidcConfig();
    
    req.logout(() => {
      const logoutUrl = configuration.end_session_endpoint || `${issuerUrl}/logout`;
      console.log("Logout URL:", logoutUrl);
      
      if (logoutUrl && logoutUrl !== 'undefined/logout') {
        // Construct logout URL manually with proper parameters
        const params = new URLSearchParams({
          client_id: clientId,
          post_logout_redirect_uri: `${req.protocol}://${req.get('host')}`,
        });
        const logoutUrlWithParams = `${logoutUrl}?${params.toString()}`;
        console.log("Redirecting to:", logoutUrlWithParams);
        res.redirect(logoutUrlWithParams);
      } else {
        console.log("No valid logout URL, redirecting to home");
        res.redirect("/");
      }
    });
  });
}

export const isAuthenticated: RequestHandler = async (req, res, next) => {
  const user = req.user as any;

  if (!req.isAuthenticated() || !user.expires_at) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  const now = Math.floor(Date.now() / 1000);
  if (now <= user.expires_at) {
    return next();
  }

  const refreshToken = user.refresh_token;
  if (!refreshToken) {
    return res.status(401).json({ message: "Unauthorized" });
  }

  try {
    const { configuration, clientId } = await getOidcConfig();
    
    // Use openid-client v6 API for token refresh
    const tokenSet = await client.refreshTokenGrant(
      configuration,
      refreshToken
    );
    
    user.access_token = tokenSet.access_token;
    user.refresh_token = tokenSet.refresh_token;
    user.expires_at = tokenSet.claims()?.exp;
    return next();
  } catch (error) {
    console.error("Token refresh failed:", error);
    return res.status(401).json({ message: "Unauthorized" });
  }
};