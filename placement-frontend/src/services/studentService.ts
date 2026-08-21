import api from "./api";
import type { Student, StudentInput } from "../types";

export const studentService = {
  getAll: async () => (await api.get<Student[]>("/placement/students")).data,
  create: async (student: StudentInput) =>
    (await api.post<Student>("/placement/students", student)).data,
};
