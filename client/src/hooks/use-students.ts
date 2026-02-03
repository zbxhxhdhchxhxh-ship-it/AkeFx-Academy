import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { api, buildUrl } from "@shared/routes";
import type { Student, insertStudentSchema } from "@shared/schema";
import { z } from "zod";

type StudentInput = z.infer<typeof insertStudentSchema>;

export function useStudents() {
  return useQuery({
    queryKey: ["students"],
    queryFn: async () => {
      const res = await fetch(api.students.list.path);
      if (!res.ok) throw new Error("Failed to fetch students");
      return res.json() as Promise<Student[]>;
    },
  });
}

export function useStudentStats() {
  return useQuery({
    queryKey: ["student-stats"],
    queryFn: async () => {
      const res = await fetch(api.students.stats.path);
      if (!res.ok) throw new Error("Failed to fetch stats");
      return res.json() as Promise<{ totalAmount: number; totalMonths: number; studentCount: number }>;
    },
  });
}

export function useAddStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (student: StudentInput) => {
      const res = await fetch(api.students.create.path, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(student),
      });
      if (!res.ok) {
        const error = await res.text();
        throw new Error(error || "Failed to add student");
      }
      return res.json() as Promise<Student>;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.invalidateQueries({ queryKey: ["student-stats"] });
    },
  });
}

export function useDeleteStudent() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (id: number) => {
      const res = await fetch(buildUrl(api.students.delete.path, { id }), {
        method: "DELETE",
      });
      if (!res.ok) throw new Error("Failed to delete student");
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["students"] });
      queryClient.invalidateQueries({ queryKey: ["student-stats"] });
    },
  });
}
