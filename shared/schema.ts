// Database schema for Digital Workshop Collaboration Board
// Using Replit Auth integration and PostgreSQL database integration
import { sql } from 'drizzle-orm';
import {
  index,
  jsonb,
  pgTable,
  timestamp,
  varchar,
  text,
  boolean,
  pgEnum,
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Session storage table (Required for Replit Auth)
export const sessions = pgTable(
  "sessions",
  {
    sid: varchar("sid").primaryKey(),
    sess: jsonb("sess").notNull(),
    expire: timestamp("expire").notNull(),
  },
  (table) => [index("IDX_session_expire").on(table.expire)],
);

// User storage table (Required for Replit Auth)
export const users = pgTable("users", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  email: varchar("email").unique(),
  firstName: varchar("first_name"),
  lastName: varchar("last_name"),
  profileImageUrl: varchar("profile_image_url"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// User profiles for the workshop platform
export const profiles = pgTable("profiles", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  // Personal info
  personalBackground: text("personal_background"),
  interests: text("interests"),
  goals: text("goals"),
  // Professional info
  currentRole: varchar("current_role"),
  experience: varchar("experience"),
  skills: text("skills"),
  industry: varchar("industry"),
  // Contact preferences
  contactMethods: text("contact_methods"),
  availabilityHours: varchar("availability_hours"),
  timezone: varchar("timezone"),
  // Privacy settings
  profileVisibility: varchar("profile_visibility").default("public"),
  contactable: boolean("contactable").default(true),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Collective types
export const collectiveStatusEnum = pgEnum("collective_status", ["active", "inactive", "archived"]);

// Collectives table
export const collectives = pgTable("collectives", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  purpose: text("purpose"),
  targetAudience: text("target_audience"),
  skills: text("skills"),
  status: collectiveStatusEnum("status").default("active"),
  createdBy: varchar("created_by").notNull().references(() => users.id),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Membership types
export const membershipRoleEnum = pgEnum("membership_role", ["owner", "admin", "member"]);
export const membershipStatusEnum = pgEnum("membership_status", ["active", "inactive"]);

// Collective memberships
export const memberships = pgTable("memberships", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  collectiveId: varchar("collective_id").notNull().references(() => collectives.id, { onDelete: "cascade" }),
  role: membershipRoleEnum("role").default("member"),
  status: membershipStatusEnum("status").default("active"),
  joinedAt: timestamp("joined_at").defaultNow(),
});

// Join request statuses
export const joinRequestStatusEnum = pgEnum("join_request_status", ["pending", "approved", "rejected"]);

// Join requests for collectives
export const joinRequests = pgTable("join_requests", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  userId: varchar("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  collectiveId: varchar("collective_id").notNull().references(() => collectives.id, { onDelete: "cascade" }),
  message: text("message"),
  status: joinRequestStatusEnum("status").default("pending"),
  reviewedBy: varchar("reviewed_by").references(() => users.id),
  reviewedAt: timestamp("reviewed_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Invitations to collectives
export const invitations = pgTable("invitations", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  collectiveId: varchar("collective_id").notNull().references(() => collectives.id, { onDelete: "cascade" }),
  invitedBy: varchar("invited_by").notNull().references(() => users.id),
  invitedUserId: varchar("invited_user_id").references(() => users.id, { onDelete: "cascade" }),
  invitedEmail: varchar("invited_email"),
  message: text("message"),
  status: joinRequestStatusEnum("status").default("pending"),
  expiresAt: timestamp("expires_at"),
  createdAt: timestamp("created_at").defaultNow(),
});

// Relations
export const usersRelations = relations(users, ({ one, many }) => ({
  profile: one(profiles, {
    fields: [users.id],
    references: [profiles.userId],
  }),
  memberships: many(memberships),
  createdCollectives: many(collectives),
  joinRequests: many(joinRequests),
  sentInvitations: many(invitations, { relationName: "sentInvitations" }),
  receivedInvitations: many(invitations, { relationName: "receivedInvitations" }),
}));

export const profilesRelations = relations(profiles, ({ one }) => ({
  user: one(users, {
    fields: [profiles.userId],
    references: [users.id],
  }),
}));

export const collectivesRelations = relations(collectives, ({ one, many }) => ({
  creator: one(users, {
    fields: [collectives.createdBy],
    references: [users.id],
  }),
  memberships: many(memberships),
  joinRequests: many(joinRequests),
  invitations: many(invitations),
}));

export const membershipsRelations = relations(memberships, ({ one }) => ({
  user: one(users, {
    fields: [memberships.userId],
    references: [users.id],
  }),
  collective: one(collectives, {
    fields: [memberships.collectiveId],
    references: [collectives.id],
  }),
}));

export const joinRequestsRelations = relations(joinRequests, ({ one }) => ({
  user: one(users, {
    fields: [joinRequests.userId],
    references: [users.id],
  }),
  collective: one(collectives, {
    fields: [joinRequests.collectiveId],
    references: [collectives.id],
  }),
  reviewer: one(users, {
    fields: [joinRequests.reviewedBy],
    references: [users.id],
  }),
}));

export const invitationsRelations = relations(invitations, ({ one }) => ({
  collective: one(collectives, {
    fields: [invitations.collectiveId],
    references: [collectives.id],
  }),
  inviter: one(users, {
    fields: [invitations.invitedBy],
    references: [users.id],
    relationName: "sentInvitations",
  }),
  invitedUser: one(users, {
    fields: [invitations.invitedUserId],
    references: [users.id],
    relationName: "receivedInvitations",
  }),
}));

// Type exports
export type UpsertUser = typeof users.$inferInsert;
export type User = typeof users.$inferSelect;
export type Profile = typeof profiles.$inferSelect;
export type InsertProfile = typeof profiles.$inferInsert;
export type Collective = typeof collectives.$inferSelect;
export type InsertCollective = typeof collectives.$inferInsert;
export type Membership = typeof memberships.$inferSelect;
export type InsertMembership = typeof memberships.$inferInsert;
export type JoinRequest = typeof joinRequests.$inferSelect;
export type InsertJoinRequest = typeof joinRequests.$inferInsert;
export type Invitation = typeof invitations.$inferSelect;
export type InsertInvitation = typeof invitations.$inferInsert;