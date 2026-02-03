import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { setupAuth } from "./replit_integrations/auth";
import { registerAuthRoutes } from "./replit_integrations/auth";
import { api } from "@shared/routes";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  // Setup Auth first
  await setupAuth(app);
  registerAuthRoutes(app);

  // Helper to handle async route errors
  const asyncHandler = (fn: any) => (req: any, res: any, next: any) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };

  // Banners
  app.get(api.banners.list.path, asyncHandler(async (req, res) => {
    const banners = await storage.getBanners();
    res.json(banners);
  }));
  app.post(api.banners.create.path, asyncHandler(async (req, res) => {
    const input = api.banners.create.input.parse(req.body);
    const banner = await storage.createBanner(input);
    res.status(201).json(banner);
  }));
  app.delete(api.banners.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteBanner(Number(req.params.id));
    res.sendStatus(204);
  }));

  // News
  app.get(api.news.list.path, asyncHandler(async (req, res) => {
    const items = await storage.getNews();
    res.json(items);
  }));
  app.post(api.news.create.path, asyncHandler(async (req, res) => {
    const input = api.news.create.input.parse(req.body);
    const item = await storage.createNews(input);
    res.status(201).json(item);
  }));
  app.delete(api.news.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteNews(Number(req.params.id));
    res.sendStatus(204);
  }));

  // Partners
  app.get(api.partners.list.path, asyncHandler(async (req, res) => {
    const items = await storage.getPartners();
    res.json(items);
  }));
  app.post(api.partners.create.path, asyncHandler(async (req, res) => {
    const input = api.partners.create.input.parse(req.body);
    const item = await storage.createPartner(input);
    res.status(201).json(item);
  }));
  app.delete(api.partners.delete.path, asyncHandler(async (req, res) => {
    await storage.deletePartner(Number(req.params.id));
    res.sendStatus(204);
  }));

  // Mentors
  app.get(api.mentors.list.path, asyncHandler(async (req, res) => {
    const items = await storage.getMentors();
    res.json(items);
  }));
  app.post(api.mentors.create.path, asyncHandler(async (req, res) => {
    const input = api.mentors.create.input.parse(req.body);
    const item = await storage.createMentor(input);
    res.status(201).json(item);
  }));
  app.post(api.mentors.rate.path, asyncHandler(async (req, res) => {
    const { rating } = api.mentors.rate.input.parse(req.body);
    const updated = await storage.rateMentor(Number(req.params.id), rating);
    res.json(updated);
  }));
  app.delete(api.mentors.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteMentor(Number(req.params.id));
    res.sendStatus(204);
  }));

  // Branches
  app.get(api.branches.list.path, asyncHandler(async (req, res) => {
    const items = await storage.getBranches();
    res.json(items);
  }));
  app.post(api.branches.create.path, asyncHandler(async (req, res) => {
    const input = api.branches.create.input.extend({
      latitude: z.any().transform(String), // Ensure string for decimal
      longitude: z.any().transform(String),
    }).parse(req.body);
    const item = await storage.createBranch(input);
    res.status(201).json(item);
  }));
  app.delete(api.branches.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteBranch(Number(req.params.id));
    res.sendStatus(204);
  }));

  // Socials
  app.get(api.socials.list.path, asyncHandler(async (req, res) => {
    const items = await storage.getSocials();
    res.json(items);
  }));
  app.post(api.socials.create.path, asyncHandler(async (req, res) => {
    const input = api.socials.create.input.parse(req.body);
    const item = await storage.createSocial(input);
    res.status(201).json(item);
  }));
  app.delete(api.socials.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteSocial(Number(req.params.id));
    res.sendStatus(204);
  }));

  // Content
  app.get(api.content.get.path, asyncHandler(async (req, res) => {
    const item = await storage.getContent(req.params.key);
    res.json(item || { content: "" });
  }));
  app.post(api.content.update.path, asyncHandler(async (req, res) => {
    const input = api.content.update.input.parse(req.body);
    const item = await storage.updateContent(input);
    res.json(item);
  }));

  // Enrollments
  app.post(api.enrollments.create.path, asyncHandler(async (req, res) => {
    const input = api.enrollments.create.input.parse(req.body);
    const item = await storage.createEnrollment(input);
    res.status(201).json(item);
  }));
  app.get(api.enrollments.list.path, asyncHandler(async (req, res) => {
    // Should be admin protected in real app
    const items = await storage.getEnrollments();
    res.json(items);
  }));
  app.delete(api.enrollments.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteEnrollment(Number(req.params.id));
    res.sendStatus(204);
  }));

  // Students
  app.get(api.students.list.path, asyncHandler(async (req, res) => {
    const items = await storage.getStudents();
    res.json(items);
  }));
  app.post(api.students.create.path, asyncHandler(async (req, res) => {
    const input = api.students.create.input.parse(req.body);
    const item = await storage.createStudent(input);
    res.status(201).json(item);
  }));
  app.delete(api.students.delete.path, asyncHandler(async (req, res) => {
    await storage.deleteStudent(Number(req.params.id));
    res.sendStatus(204);
  }));
  app.get(api.students.stats.path, asyncHandler(async (req, res) => {
    const stats = await storage.getStudentStats();
    res.json(stats);
  }));

  // Seed Data
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingNews = await storage.getNews();
  if (existingNews.length === 0) {
    await storage.createNews({
      title: "New Course Launch: Full Stack Development",
      content: "Join our comprehensive bootcamp starting next month. Learn React, Node.js, and more.",
      imageUrl: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97",
    });
    await storage.createNews({
      title: "Hackathon Winners Announced",
      content: "Congratulations to Team Alpha for winning the 2024 Winter Hackathon!",
      imageUrl: "https://images.unsplash.com/photo-1504384308090-c54be3855833",
    });
  }

  const existingBanners = await storage.getBanners();
  if (existingBanners.length === 0) {
    await storage.createBanner({ imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f", order: 1 });
    await storage.createBanner({ imageUrl: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655", order: 2 });
  }

  const existingMentors = await storage.getMentors();
  if (existingMentors.length === 0) {
    await storage.createMentor({
      name: "Alex Johnson",
      bio: "Senior Software Engineer with 10 years of experience.",
      photoUrl: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e",
    });
    await storage.createMentor({
      name: "Sarah Lee",
      bio: "Product Designer & UX Expert.",
      photoUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330",
    });
  }
}
