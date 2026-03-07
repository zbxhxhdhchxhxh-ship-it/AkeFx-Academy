export * from "./models/auth";
import { pgTable, text, serial, integer, boolean, timestamp, varchar, jsonb, decimal } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Banners (Header)
export const banners = pgTable("banners", {
  id: serial("id").primaryKey(),
  imageUrl: text("image_url").notNull(),
  order: integer("order").default(0),
  active: boolean("active").default(true),
  createdAt: timestamp("created_at").defaultNow(),
});

// News
export const news = pgTable("news", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  imageUrl: text("image_url"), // Optional
  videoUrl: text("video_url"), // Optional
  createdAt: timestamp("created_at").defaultNow(),
});

// Partners (Logos)
export const partners = pgTable("partners", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  logoUrl: text("logo_url").notNull(),
  order: integer("order").default(0),
});

// Mentors
export const mentors = pgTable("mentors", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  bio: text("bio").notNull(),
  photoUrl: text("photo_url").notNull(),
  ratingAvg: decimal("rating_avg", { precision: 3, scale: 2 }).default("0"),
  ratingCount: integer("rating_count").default(0),
});

// Mentor Ratings
export const mentorRatings = pgTable("mentor_ratings", {
  id: serial("id").primaryKey(),
  mentorId: integer("mentor_id").notNull(),
  userId: text("user_id"), // Optional if anonymous rating allowed, but safer with auth
  rating: integer("rating").notNull(), // 1-5
});

// Branches
export const branches = pgTable("branches", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  address: text("address").notNull(),
  latitude: decimal("latitude", { precision: 10, scale: 7 }).notNull(),
  longitude: decimal("longitude", { precision: 10, scale: 7 }).notNull(),
  adminInfo: text("admin_info").notNull(),
  photoUrl: text("photo_url"),
});

// Social Links
export const socials = pgTable("socials", {
  id: serial("id").primaryKey(),
  platform: text("platform").notNull(),
  url: text("url").notNull(),
  icon: text("icon"), // Lucide icon name
});

// About Us content
export const contentBlocks = pgTable("content_blocks", {
  id: serial("id").primaryKey(),
  key: text("key").unique().notNull(), // e.g., 'about_us', 'site_name', 'site_logo'
  content: text("content").notNull(),
});

// Course Enrollments
export const enrollments = pgTable("enrollments", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  phoneNumber: text("phone_number").notNull(),
  location: text("location").notNull(),
  experienceYears: integer("experience_years").notNull(),
  status: text("status").default("new"), // new, contacted, enrolled
  createdAt: timestamp("created_at").defaultNow(),
});

// Students (for payment tracking)
export const students = pgTable("students", {
  id: serial("id").primaryKey(),
  firstName: text("first_name").notNull(),
  lastName: text("last_name").notNull(),
  patronymic: text("patronymic").notNull(),
  birthDate: text("birth_date").notNull(), // Format: YYYY-MM-DD
  amountPaid: integer("amount_paid").notNull(), // in dollars
  monthsPaid: integer("months_paid").notNull(), // number of months
  registeredAt: timestamp("registered_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

// Schemas
export const insertBannerSchema = createInsertSchema(banners).omit({ id: true, createdAt: true });
export const insertNewsSchema = createInsertSchema(news).omit({ id: true, createdAt: true });
export const insertPartnerSchema = createInsertSchema(partners).omit({ id: true });
export const insertMentorSchema = createInsertSchema(mentors).omit({ id: true, ratingAvg: true, ratingCount: true });
export const insertBranchSchema = createInsertSchema(branches).omit({ id: true });
export const insertSocialSchema = createInsertSchema(socials).omit({ id: true });
export const insertContentBlockSchema = createInsertSchema(contentBlocks).omit({ id: true });
export const insertEnrollmentSchema = createInsertSchema(enrollments).omit({ id: true, createdAt: true, status: true });
export const insertStudentSchema = createInsertSchema(students).omit({ id: true, registeredAt: true, updatedAt: true });
export const rateMentorSchema = z.object({ rating: z.number().min(1).max(5) });

// Types
export type Banner = typeof banners.$inferSelect;
export type News = typeof news.$inferSelect;
export type Partner = typeof partners.$inferSelect;
export type Mentor = typeof mentors.$inferSelect;
export type Branch = typeof branches.$inferSelect;
export type Social = typeof socials.$inferSelect;
export type ContentBlock = typeof contentBlocks.$inferSelect;
export type Enrollment = typeof enrollments.$inferSelect;
export type Student = typeof students.$inferSelect;
