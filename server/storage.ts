// Database storage implementation for Digital Workshop Collaboration Board
// Using Replit Auth integration and PostgreSQL database integration
import {
  users,
  profiles,
  collectives,
  memberships,
  joinRequests,
  invitations,
  type User,
  type UpsertUser,
  type Profile,
  type InsertProfile,
  type Collective,
  type InsertCollective,
  type Membership,
  type InsertMembership,
  type JoinRequest,
  type InsertJoinRequest,
  type Invitation,
  type InsertInvitation,
} from "@shared/schema";
import { db } from "./db";
import { eq, and, or, desc } from "drizzle-orm";

// Interface for storage operations
export interface IStorage {
  // User operations (Required for Replit Auth)
  getUser(id: string): Promise<User | undefined>;
  upsertUser(user: UpsertUser): Promise<User>;
  
  // Profile operations
  getProfile(userId: string): Promise<Profile | undefined>;
  createProfile(profile: InsertProfile): Promise<Profile>;
  updateProfile(userId: string, updates: Partial<InsertProfile>): Promise<Profile>;
  
  // Collective operations
  getCollective(id: string): Promise<Collective | undefined>;
  getUserCollectives(userId: string): Promise<Collective[]>;
  createCollective(collective: InsertCollective): Promise<Collective>;
  updateCollective(id: string, updates: Partial<InsertCollective>): Promise<Collective>;
  
  // Membership operations
  getMembership(userId: string, collectiveId: string): Promise<Membership | undefined>;
  getCollectiveMembers(collectiveId: string): Promise<(Membership & { user: User })[]>;
  createMembership(membership: InsertMembership): Promise<Membership>;
  updateMembership(id: string, updates: Partial<InsertMembership>): Promise<Membership>;
  
  // Join request operations
  getJoinRequest(userId: string, collectiveId: string): Promise<JoinRequest | undefined>;
  getJoinRequestById(id: string): Promise<JoinRequest | undefined>;
  getCollectiveJoinRequests(collectiveId: string): Promise<(JoinRequest & { user: User })[]>;
  getUserJoinRequests(userId: string): Promise<(JoinRequest & { collective: Collective })[]>;
  createJoinRequest(joinRequest: InsertJoinRequest): Promise<JoinRequest>;
  updateJoinRequest(id: string, updates: Partial<InsertJoinRequest>): Promise<JoinRequest>;
  
  // Invitation operations
  getInvitation(id: string): Promise<Invitation | undefined>;
  getUserInvitations(userId: string): Promise<(Invitation & { collective: Collective })[]>;
  getCollectiveInvitations(collectiveId: string): Promise<(Invitation & { invitedUser: User | null })[]>;
  createInvitation(invitation: InsertInvitation): Promise<Invitation>;
  updateInvitation(id: string, updates: Partial<InsertInvitation>): Promise<Invitation>;
}

export class DatabaseStorage implements IStorage {
  // User operations (Required for Replit Auth)
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user;
  }

  async upsertUser(userData: UpsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(userData)
      .onConflictDoUpdate({
        target: users.id,
        set: {
          ...userData,
          updatedAt: new Date(),
        },
      })
      .returning();
    return user;
  }

  // Profile operations
  async getProfile(userId: string): Promise<Profile | undefined> {
    const [profile] = await db.select().from(profiles).where(eq(profiles.userId, userId));
    return profile;
  }

  async createProfile(profile: InsertProfile): Promise<Profile> {
    const [newProfile] = await db.insert(profiles).values(profile).returning();
    return newProfile;
  }

  async updateProfile(userId: string, updates: Partial<InsertProfile>): Promise<Profile> {
    const [profile] = await db
      .update(profiles)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(profiles.userId, userId))
      .returning();
    return profile;
  }

  // Collective operations
  async getCollective(id: string): Promise<Collective | undefined> {
    const [collective] = await db.select().from(collectives).where(eq(collectives.id, id));
    return collective;
  }

  async getUserCollectives(userId: string): Promise<Collective[]> {
    const result = await db
      .select({ collective: collectives })
      .from(memberships)
      .innerJoin(collectives, eq(memberships.collectiveId, collectives.id))
      .where(and(
        eq(memberships.userId, userId),
        eq(memberships.status, "active")
      ))
      .orderBy(desc(collectives.createdAt));
    
    return result.map(r => r.collective);
  }

  async createCollective(collective: InsertCollective): Promise<Collective> {
    const [newCollective] = await db.insert(collectives).values(collective).returning();
    return newCollective;
  }

  async updateCollective(id: string, updates: Partial<InsertCollective>): Promise<Collective> {
    const [collective] = await db
      .update(collectives)
      .set({ ...updates, updatedAt: new Date() })
      .where(eq(collectives.id, id))
      .returning();
    return collective;
  }

  // Membership operations
  async getMembership(userId: string, collectiveId: string): Promise<Membership | undefined> {
    const [membership] = await db
      .select()
      .from(memberships)
      .where(and(
        eq(memberships.userId, userId),
        eq(memberships.collectiveId, collectiveId)
      ));
    return membership;
  }

  async getCollectiveMembers(collectiveId: string): Promise<(Membership & { user: User })[]> {
    const result = await db
      .select()
      .from(memberships)
      .innerJoin(users, eq(memberships.userId, users.id))
      .where(and(
        eq(memberships.collectiveId, collectiveId),
        eq(memberships.status, "active")
      ))
      .orderBy(desc(memberships.joinedAt));
    
    return result.map(r => ({ ...r.memberships, user: r.users }));
  }

  async createMembership(membership: InsertMembership): Promise<Membership> {
    const [newMembership] = await db.insert(memberships).values(membership).returning();
    return newMembership;
  }

  async updateMembership(id: string, updates: Partial<InsertMembership>): Promise<Membership> {
    const [membership] = await db
      .update(memberships)
      .set(updates)
      .where(eq(memberships.id, id))
      .returning();
    return membership;
  }

  // Join request operations
  async getJoinRequest(userId: string, collectiveId: string): Promise<JoinRequest | undefined> {
    const [joinRequest] = await db
      .select()
      .from(joinRequests)
      .where(and(
        eq(joinRequests.userId, userId),
        eq(joinRequests.collectiveId, collectiveId)
      ));
    return joinRequest;
  }

  async getJoinRequestById(id: string): Promise<JoinRequest | undefined> {
    const [joinRequest] = await db.select().from(joinRequests).where(eq(joinRequests.id, id));
    return joinRequest;
  }

  async getCollectiveJoinRequests(collectiveId: string): Promise<(JoinRequest & { user: User })[]> {
    const result = await db
      .select()
      .from(joinRequests)
      .innerJoin(users, eq(joinRequests.userId, users.id))
      .where(eq(joinRequests.collectiveId, collectiveId))
      .orderBy(desc(joinRequests.createdAt));
    
    return result.map(r => ({ ...r.join_requests, user: r.users }));
  }

  async getUserJoinRequests(userId: string): Promise<(JoinRequest & { collective: Collective })[]> {
    const result = await db
      .select()
      .from(joinRequests)
      .innerJoin(collectives, eq(joinRequests.collectiveId, collectives.id))
      .where(eq(joinRequests.userId, userId))
      .orderBy(desc(joinRequests.createdAt));
    
    return result.map(r => ({ ...r.join_requests, collective: r.collectives }));
  }

  async createJoinRequest(joinRequest: InsertJoinRequest): Promise<JoinRequest> {
    const [newJoinRequest] = await db.insert(joinRequests).values(joinRequest).returning();
    return newJoinRequest;
  }

  async updateJoinRequest(id: string, updates: Partial<InsertJoinRequest>): Promise<JoinRequest> {
    const [joinRequest] = await db
      .update(joinRequests)
      .set(updates)
      .where(eq(joinRequests.id, id))
      .returning();
    return joinRequest;
  }

  // Invitation operations
  async getInvitation(id: string): Promise<Invitation | undefined> {
    const [invitation] = await db.select().from(invitations).where(eq(invitations.id, id));
    return invitation;
  }

  async getUserInvitations(userId: string): Promise<(Invitation & { collective: Collective })[]> {
    const result = await db
      .select()
      .from(invitations)
      .innerJoin(collectives, eq(invitations.collectiveId, collectives.id))
      .where(or(
        eq(invitations.invitedUserId, userId),
        and(
          eq(invitations.invitedUserId, null),
          eq(invitations.invitedEmail, userId) // Assuming email-based invitations
        )
      ))
      .orderBy(desc(invitations.createdAt));
    
    return result.map(r => ({ ...r.invitations, collective: r.collectives }));
  }

  async getCollectiveInvitations(collectiveId: string): Promise<(Invitation & { invitedUser: User | null })[]> {
    const result = await db
      .select()
      .from(invitations)
      .leftJoin(users, eq(invitations.invitedUserId, users.id))
      .where(eq(invitations.collectiveId, collectiveId))
      .orderBy(desc(invitations.createdAt));
    
    return result.map(r => ({ ...r.invitations, invitedUser: r.users }));
  }

  async createInvitation(invitation: InsertInvitation): Promise<Invitation> {
    const [newInvitation] = await db.insert(invitations).values(invitation).returning();
    return newInvitation;
  }

  async updateInvitation(id: string, updates: Partial<InsertInvitation>): Promise<Invitation> {
    const [invitation] = await db
      .update(invitations)
      .set(updates)
      .where(eq(invitations.id, id))
      .returning();
    return invitation;
  }
}

export const storage = new DatabaseStorage();