import companiesData from "@/config/companies.json";
import { CompanyConfig } from "./types";

const companies = companiesData.companies as unknown as CompanyConfig[];

export function getCompanyConfig(companyId: string): CompanyConfig {
  const config = companies.find((c) => c.id === companyId);
  if (!config) throw new Error(`Unknown company: ${companyId}`);
  return config;
}

export function getAllCompanies(): CompanyConfig[] {
  return companies;
}
