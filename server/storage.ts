import { 
  banners, news, partners, mentors, branches, socials, contentBlocks, enrollments, mentorRatings, students,
  type Banner, type News, type Partner, type Mentor, 
  type Branch, type Social, type ContentBlock, type Enrollment, type Student
} from "@shared/schema";
import { db } from "./db";
import { eq, sql } from "drizzle-orm";
import { sendTelegramMessage, formatEnrollmentNotification } from "./telegram";

export interface IStorage {
  // Banners
  getBanners(): Promise<Banner[]>;
  createBanner(banner: any): Promise<Banner>;
  deleteBanner(id: number): Promise<void>;

  // News
  getNews(): Promise<News[]>;
  createNews(item: any): Promise<News>;
  deleteNews(id: number): Promise<void>;

  // Partners
  getPartners(): Promise<Partner[]>;
  createPartner(partner: any): Promise<Partner>;
  deletePartner(id: number): Promise<void>;

  // Mentors
  getMentors(): Promise<Mentor[]>;
  createMentor(mentor: any): Promise<Mentor>;
  rateMentor(mentorId: number, rating: number): Promise<Mentor>;
  deleteMentor(id: number): Promise<void>;

  // Branches
  getBranches(): Promise<Branch[]>;
  createBranch(branch: any): Promise<Branch>;
  deleteBranch(id: number): Promise<void>;

  // Socials
  getSocials(): Promise<Social[]>;
  createSocial(social: any): Promise<Social>;
  deleteSocial(id: number): Promise<void>;

  // Content
  getContent(key: string): Promise<ContentBlock | undefined>;
  updateContent(block: any): Promise<ContentBlock>;

  // Enrollments
  createEnrollment(enrollment: any): Promise<Enrollment>;
  getEnrollments(): Promise<Enrollment[]>;
  deleteEnrollment(id: number): Promise<void>;

  // Students
  getStudents(): Promise<Student[]>;
  createStudent(student: any): Promise<Student>;
  deleteStudent(id: number): Promise<void>;
  getStudentStats(): Promise<{ totalAmount: number; totalMonths: number; studentCount: number }>;
}

export class DatabaseStorage implements IStorage {
  // Banners
  async getBanners() {
    return await db.select().from(banners).orderBy(banners.order);
  }
  async createBanner(banner: any) {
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
  async createNews(item: any) {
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
  async createPartner(item: any) {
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
  async createMentor(item: any) {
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
  async createBranch(item: any) {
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
  async createSocial(item: any) {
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
  async updateContent(block: any) {
    const [item] = await db.insert(contentBlocks)
      .values(block)
      .onConflictDoUpdate({ target: contentBlocks.key, set: { content: block.content } })
      .returning();
    return item;
  }

  // Enrollments
  async createEnrollment(enrollment: any) {
    const [newItem] = await db.insert(enrollments).values(enrollment).returning();
    
    // Send Telegram notification
    try {
      const message = formatEnrollmentNotification(
        newItem.name,
        newItem.phoneNumber,
        newItem.courseTitle
      );
      await sendTelegramMessage(message);
    } catch (error) {
      console.error("Failed to send Telegram notification:", error);
      // Don't throw error - let the enrollment still be created
    }
    
    return newItem;
  }
  async getEnrollments() {
    return await db.select().from(enrollments).orderBy(sql`${enrollments.createdAt} DESC`);
  }
  async deleteEnrollment(id: number) {
    await db.delete(enrollments).where(eq(enrollments.id, id));
  }

  // Students
  async getStudents() {
    return await db.select().from(students).orderBy(sql`${students.registeredAt} DESC`);
  }
  async createStudent(student: any) {
    const [newItem] = await db.insert(students).values(student).returning();
    return newItem;
  }
  async deleteStudent(id: number) {
    await db.delete(students).where(eq(students.id, id));
  }
  async getStudentStats() {
    const result = await db.select({
      totalAmount: sql`SUM(${students.amountPaid})`.as('totalAmount'),
      totalMonths: sql`SUM(${students.monthsPaid})`.as('totalMonths'),
      studentCount: sql`COUNT(*)`.as('studentCount'),
    }).from(students);
    
    return {
      totalAmount: Number(result[0]?.totalAmount || 0),
      totalMonths: Number(result[0]?.totalMonths || 0),
      studentCount: Number(result[0]?.studentCount || 0),
    };
  }
}

export const storage = new DatabaseStorage();
