// Authentication routes for Digital Workshop Collaboration Board
// Using Replit Auth integration
import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth, isAuthenticated } from "./replitAuth";

export async function registerRoutes(app: Express): Promise<Server> {
  // Auth middleware
  await setupAuth(app);

  // Auth routes
  app.get('/api/auth/user', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const user = await storage.getUser(userId);
      if (!user) {
        return res.status(404).json({ message: "User not found" });
      }
      res.json(user);
    } catch (error) {
      console.error("Error fetching user:", error);
      res.status(500).json({ message: "Failed to fetch user" });
    }
  });

  // Profile routes
  app.get('/api/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const profile = await storage.getProfile(userId);
      res.json(profile);
    } catch (error) {
      console.error("Error fetching profile:", error);
      res.status(500).json({ message: "Failed to fetch profile" });
    }
  });

  app.post('/api/profile', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const profileData = { ...req.body, userId };
      
      const existingProfile = await storage.getProfile(userId);
      let profile;
      
      if (existingProfile) {
        profile = await storage.updateProfile(userId, req.body);
      } else {
        profile = await storage.createProfile(profileData);
      }
      
      res.json(profile);
    } catch (error) {
      console.error("Error saving profile:", error);
      res.status(500).json({ message: "Failed to save profile" });
    }
  });

  // Collective routes
  app.get('/api/collectives', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const collectives = await storage.getUserCollectives(userId);
      res.json(collectives);
    } catch (error) {
      console.error("Error fetching collectives:", error);
      res.status(500).json({ message: "Failed to fetch collectives" });
    }
  });

  app.post('/api/collectives', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const collectiveData = { ...req.body, createdBy: userId };
      
      const collective = await storage.createCollective(collectiveData);
      
      // Auto-add creator as owner
      await storage.createMembership({
        userId,
        collectiveId: collective.id,
        role: "owner",
        status: "active"
      });
      
      res.json(collective);
    } catch (error) {
      console.error("Error creating collective:", error);
      res.status(500).json({ message: "Failed to create collective" });
    }
  });

  app.get('/api/collectives/:id', isAuthenticated, async (req: any, res) => {
    try {
      const collective = await storage.getCollective(req.params.id);
      if (!collective) {
        return res.status(404).json({ message: "Collective not found" });
      }
      res.json(collective);
    } catch (error) {
      console.error("Error fetching collective:", error);
      res.status(500).json({ message: "Failed to fetch collective" });
    }
  });

  // Join request routes
  app.post('/api/collectives/:id/join-requests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const collectiveId = req.params.id;
      
      // Check if user is already a member
      const membership = await storage.getMembership(userId, collectiveId);
      if (membership) {
        return res.status(400).json({ message: "Already a member" });
      }
      
      // Check for existing join request
      const existingRequest = await storage.getJoinRequest(userId, collectiveId);
      if (existingRequest) {
        return res.status(400).json({ message: "Join request already exists" });
      }
      
      const joinRequest = await storage.createJoinRequest({
        userId,
        collectiveId,
        message: req.body.message || null
      });
      
      res.json(joinRequest);
    } catch (error) {
      console.error("Error creating join request:", error);
      res.status(500).json({ message: "Failed to create join request" });
    }
  });

  app.get('/api/collectives/:id/join-requests', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const collectiveId = req.params.id;
      
      // Check if user has permission to view join requests (owner/admin)
      const membership = await storage.getMembership(userId, collectiveId);
      if (!membership || (membership.role !== "owner" && membership.role !== "admin")) {
        return res.status(403).json({ message: "Permission denied" });
      }
      
      const joinRequests = await storage.getCollectiveJoinRequests(collectiveId);
      res.json(joinRequests);
    } catch (error) {
      console.error("Error fetching join requests:", error);
      res.status(500).json({ message: "Failed to fetch join requests" });
    }
  });

  app.patch('/api/join-requests/:id', isAuthenticated, async (req: any, res) => {
    try {
      const userId = req.user.claims.sub;
      const { status } = req.body;
      
      const joinRequest = await storage.getJoinRequestById(req.params.id);
      if (!joinRequest) {
        return res.status(404).json({ message: "Join request not found" });
      }
      
      // Check if user has permission to review
      const membership = await storage.getMembership(userId, joinRequest.collectiveId);
      if (!membership || (membership.role !== "owner" && membership.role !== "admin")) {
        return res.status(403).json({ message: "Permission denied" });
      }
      
      const updatedRequest = await storage.updateJoinRequest(req.params.id, {
        status,
        reviewedBy: userId,
        reviewedAt: new Date()
      });
      
      // If approved, create membership
      if (status === "approved") {
        await storage.createMembership({
          userId: joinRequest.userId,
          collectiveId: joinRequest.collectiveId,
          role: "member",
          status: "active"
        });
      }
      
      res.json(updatedRequest);
    } catch (error) {
      console.error("Error updating join request:", error);
      res.status(500).json({ message: "Failed to update join request" });
    }
  });

  // Health check
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
  });

  const httpServer = createServer(app);
  return httpServer;
}