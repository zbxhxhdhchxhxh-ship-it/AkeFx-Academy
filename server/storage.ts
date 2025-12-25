import { 
  banners, news, partners, mentors, branches, socials, contentBlocks, enrollments, mentorRatings,
  type InsertBanner, type InsertNews, type InsertPartner, type InsertMentor, 
  type InsertBranch, type InsertSocial, type InsertContentBlock, type InsertEnrollment, type Banner
} from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";

export interface IStorage {
  // Banners
  getBanners(): Promise<Banner[]>;
  createBanner(banner: InsertBanner): Promise<Banner>;
  deleteBanner(id: number): Promise<void>;

  // News
  getNews(): Promise<any[]>;
  createNews(item: InsertNews): Promise<any>;
  deleteNews(id: number): Promise<void>;

  // Partners
  getPartners(): Promise<any[]>;
  createPartner(partner: InsertPartner): Promise<any>;
  deletePartner(id: number): Promise<void>;

  // Mentors
  getMentors(): Promise<any[]>;
  createMentor(mentor: InsertMentor): Promise<any>;
  rateMentor(mentorId: number, rating: number): Promise<any>;
  deleteMentor(id: number): Promise<void>;

  // Branches
  getBranches(): Promise<any[]>;
  createBranch(branch: InsertBranch): Promise<any>;
  deleteBranch(id: number): Promise<void>;

  // Socials
  getSocials(): Promise<any[]>;
  createSocial(social: InsertSocial): Promise<any>;
  deleteSocial(id: number): Promise<void>;

  // Content
  getContent(key: string): Promise<any | undefined>;
  updateContent(block: InsertContentBlock): Promise<any>;

  // Enrollments
  createEnrollment(enrollment: InsertEnrollment): Promise<any>;
  getEnrollments(): Promise<any[]>;
}

export class DatabaseStorage implements IStorage {
  // Banners
  async getBanners() {
    return await db.select().from(banners).orderBy(banners.order);
  }
  async createBanner(banner: InsertBanner) {
    const [newItem] = await db.insert(banners).values(banner).returning();
    return newItem;
  }
  async deleteBanner(id: number) {
    await db.delete(banners).where(eq(banners.id, id));
  }

  // News
  async getNews() {
    return await db.select().from(news).orderBy(sql`${news.createdAt} DESC`);
  }
  async createNews(item: InsertNews) {
    const [newItem] = await db.insert(news).values(item).returning();
    return newItem;
  }
  async deleteNews(id: number) {
    await db.delete(news).where(eq(news.id, id));
  }

  // Partners
  async getPartners() {
    return await db.select().from(partners);
  }
  async createPartner(item: InsertPartner) {
    const [newItem] = await db.insert(partners).values(item).returning();
    return newItem;
  }
  async deletePartner(id: number) {
    await db.delete(partners).where(eq(partners.id, id));
  }

  // Mentors
  async getMentors() {
    return await db.select().from(mentors);
  }
  async createMentor(item: InsertMentor) {
    const [newItem] = await db.insert(mentors).values(item).returning();
    return newItem;
  }
  async rateMentor(mentorId: number, rating: number) {
    // Insert rating
    await db.insert(mentorRatings).values({
      mentorId,
      rating,
    });
    
    // Recalculate average
    const ratings = await db.select({ rating: mentorRatings.rating }).from(mentorRatings).where(eq(mentorRatings.mentorId, mentorId));
    const count = ratings.length;
    const sum = ratings.reduce((acc, r) => acc + r.rating, 0);
    const avg = count > 0 ? (sum / count).toFixed(2) : "0";

    const [updated] = await db.update(mentors)
      .set({ ratingAvg: avg, ratingCount: count })
      .where(eq(mentors.id, mentorId))
      .returning();
    return updated;
  }
  async deleteMentor(id: number) {
    await db.delete(mentors).where(eq(mentors.id, id));
  }

  // Branches
  async getBranches() {
    return await db.select().from(branches);
  }
  async createBranch(item: InsertBranch) {
    const [newItem] = await db.insert(branches).values(item).returning();
    return newItem;
  }
  async deleteBranch(id: number) {
    await db.delete(branches).where(eq(branches.id, id));
  }

  // Socials
  async getSocials() {
    return await db.select().from(socials);
  }
  async createSocial(item: InsertSocial) {
    const [newItem] = await db.insert(socials).values(item).returning();
    return newItem;
  }
  async deleteSocial(id: number) {
    await db.delete(socials).where(eq(socials.id, id));
  }

  // Content
  async getContent(key: string) {
    const [item] = await db.select().from(contentBlocks).where(eq(contentBlocks.key, key));
    return item;
  }
  async updateContent(block: InsertContentBlock) {
    const [item] = await db.insert(contentBlocks)
      .values(block)
      .onConflictDoUpdate({ target: contentBlocks.key, set: { content: block.content } })
      .returning();
    return item;
  }

  // Enrollments
  async createEnrollment(enrollment: InsertEnrollment) {
    const [newItem] = await db.insert(enrollments).values(enrollment).returning();
    return newItem;
  }
  async getEnrollments() {
    return await db.select().from(enrollments).orderBy(sql`${enrollments.createdAt} DESC`);
  }
}

export const storage = new DatabaseStorage();
