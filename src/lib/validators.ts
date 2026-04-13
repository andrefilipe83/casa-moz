import { z } from "zod";

export const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(8, "Password deve ter pelo menos 8 caracteres"),
});

export const registerSchema = z.object({
  name: z.string().min(2, "Nome deve ter pelo menos 2 caracteres"),
  email: z.string().email("Email inválido"),
  password: z.string().min(8, "Password deve ter pelo menos 8 caracteres"),
  phone: z.string().optional(),
  role: z.enum(["BUYER", "SELLER", "OWNER", "AGENT", "AGENCY"]),
});

export const contactFormSchema = z.object({
  name: z.string().min(2, "Nome é obrigatório"),
  email: z.string().email("Email inválido"),
  phone: z.string().optional(),
  message: z.string().min(10, "Mensagem deve ter pelo menos 10 caracteres"),
  propertyId: z.string().optional(),
});

export const propertySchema = z.object({
  title: z.string().min(5, "Título deve ter pelo menos 5 caracteres"),
  description: z.string().optional(),
  status: z.enum(["RENT", "SALE"]),
  type: z.enum([
    "APARTMENT",
    "HOUSE",
    "VILLA",
    "TOWNHOUSE",
    "LAND",
    "FARM",
    "OFFICE",
    "SHOP",
    "WAREHOUSE",
    "BUILDING",
    "COMMERCIAL",
    "OTHER",
  ]),
  price: z.number().positive("Preço deve ser positivo"),
  currency: z.enum(["MZN", "USD", "EUR"]).default("MZN"),
  bedrooms: z.number().int().min(0).optional(),
  bathrooms: z.number().int().min(0).optional(),
  area: z.number().positive().optional(),
  yearBuilt: z.number().int().min(1900).max(2030).optional(),
  address: z.string().optional(),
  cityId: z.string().min(1, "Cidade é obrigatória"),
  neighborhoodId: z.string().optional(),
  latitude: z.number().min(-90).max(90).optional(),
  longitude: z.number().min(-180).max(180).optional(),
  features: z.array(z.string()).optional(),
});

export type LoginInput = z.infer<typeof loginSchema>;
export type RegisterInput = z.infer<typeof registerSchema>;
export type ContactFormInput = z.infer<typeof contactFormSchema>;
export type PropertyInput = z.infer<typeof propertySchema>;
