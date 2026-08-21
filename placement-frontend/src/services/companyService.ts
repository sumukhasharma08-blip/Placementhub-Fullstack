import api from "./api";
import type { Company, CompanyInput } from "../types";

export const companyService = {
  getAll: async () => (await api.get<Company[]>("/placement/companies")).data,
  create: async (company: CompanyInput) =>
    (await api.post<Company>("/placement/companies", company)).data,
};
