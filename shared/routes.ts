import { z } from 'zod';
import { 
  insertBannerSchema, insertNewsSchema, insertPartnerSchema, 
  insertMentorSchema, insertBranchSchema, insertSocialSchema, 
  insertContentBlockSchema, insertEnrollmentSchema, insertStudentSchema, rateMentorSchema,
  banners, news, partners, mentors, branches, socials, contentBlocks, enrollments, students
} from './schema';

export const errorSchemas = {
  validation: z.object({
    message: z.string(),
    field: z.string().optional(),
  }),
  notFound: z.object({
    message: z.string(),
  }),
  internal: z.object({
    message: z.string(),
  }),
};

export const api = {
  banners: {
    list: {
      method: 'GET' as const,
      path: '/api/banners',
      responses: { 200: z.array(z.custom<typeof banners.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/banners',
      input: insertBannerSchema,
      responses: { 201: z.custom<typeof banners.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/banners/:id',
      responses: { 204: z.void() },
    }
  },
  news: {
    list: {
      method: 'GET' as const,
      path: '/api/news',
      responses: { 200: z.array(z.custom<typeof news.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/news',
      input: insertNewsSchema,
      responses: { 201: z.custom<typeof news.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/news/:id',
      responses: { 204: z.void() },
    }
  },
  partners: {
    list: {
      method: 'GET' as const,
      path: '/api/partners',
      responses: { 200: z.array(z.custom<typeof partners.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/partners',
      input: insertPartnerSchema,
      responses: { 201: z.custom<typeof partners.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/partners/:id',
      responses: { 204: z.void() },
    }
  },
  mentors: {
    list: {
      method: 'GET' as const,
      path: '/api/mentors',
      responses: { 200: z.array(z.custom<typeof mentors.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/mentors',
      input: insertMentorSchema,
      responses: { 201: z.custom<typeof mentors.$inferSelect>() },
    },
    rate: {
      method: 'POST' as const,
      path: '/api/mentors/:id/rate',
      input: rateMentorSchema,
      responses: { 200: z.custom<typeof mentors.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/mentors/:id',
      responses: { 204: z.void() },
    }
  },
  branches: {
    list: {
      method: 'GET' as const,
      path: '/api/branches',
      responses: { 200: z.array(z.custom<typeof branches.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/branches',
      input: insertBranchSchema,
      responses: { 201: z.custom<typeof branches.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/branches/:id',
      responses: { 204: z.void() },
    }
  },
  socials: {
    list: {
      method: 'GET' as const,
      path: '/api/socials',
      responses: { 200: z.array(z.custom<typeof socials.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/socials',
      input: insertSocialSchema,
      responses: { 201: z.custom<typeof socials.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/socials/:id',
      responses: { 204: z.void() },
    }
  },
  content: {
    get: {
      method: 'GET' as const,
      path: '/api/content/:key',
      responses: { 200: z.custom<typeof contentBlocks.$inferSelect>() },
    },
    update: {
      method: 'POST' as const,
      path: '/api/content',
      input: insertContentBlockSchema,
      responses: { 200: z.custom<typeof contentBlocks.$inferSelect>() },
    }
  },
  enrollments: {
    create: {
      method: 'POST' as const,
      path: '/api/enrollments',
      input: insertEnrollmentSchema,
      responses: { 201: z.custom<typeof enrollments.$inferSelect>() },
    },
    list: {
      method: 'GET' as const,
      path: '/api/enrollments',
      responses: { 200: z.array(z.custom<typeof enrollments.$inferSelect>()) },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/enrollments/:id',
      responses: { 204: z.void() },
    }
  },
  students: {
    list: {
      method: 'GET' as const,
      path: '/api/students',
      responses: { 200: z.array(z.custom<typeof students.$inferSelect>()) },
    },
    create: {
      method: 'POST' as const,
      path: '/api/students',
      input: insertStudentSchema,
      responses: { 201: z.custom<typeof students.$inferSelect>() },
    },
    delete: {
      method: 'DELETE' as const,
      path: '/api/students/:id',
      responses: { 204: z.void() },
    },
    stats: {
      method: 'GET' as const,
      path: '/api/students/stats',
      responses: { 200: z.object({ totalAmount: z.number(), totalMonths: z.number(), studentCount: z.number() }) },
    }
  }
};

export function buildUrl(path: string, params?: Record<string, string | number>): string {
  let url = path;
  if (params) {
    Object.entries(params).forEach(([key, value]) => {
      if (url.includes(`:${key}`)) {
        url = url.replace(`:${key}`, String(value));
      }
    });
  }
  return url;
}
