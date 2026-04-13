import type {
  Property,
  PropertyImage,
  PropertyFeature,
  City,
  Neighborhood,
  Agency,
  User,
} from "@/generated/prisma/client";

export type PropertyWithRelations = Property & {
  images: PropertyImage[];
  features: PropertyFeature[];
  city: City;
  neighborhood: Neighborhood | null;
  agency: (Agency & { owner: User | null }) | null;
  user: User;
};

export type PropertyCardData = Pick<
  Property,
  | "id"
  | "title"
  | "slug"
  | "status"
  | "type"
  | "tier"
  | "price"
  | "currency"
  | "bedrooms"
  | "bathrooms"
  | "area"
  | "featuredImage"
  | "isFeatured"
  | "createdAt"
> & {
  city: Pick<City, "name" | "slug">;
  neighborhood: Pick<Neighborhood, "name" | "slug"> | null;
  agency: Pick<Agency, "name" | "slug" | "logo"> | null;
};

export interface MeilisearchProperty {
  id: string;
  title: string;
  slug: string;
  description: string;
  status: string;
  type: string;
  price: number;
  currency: string;
  bedrooms: number | null;
  bathrooms: number | null;
  area: number | null;
  address: string;
  cityName: string;
  citySlug: string;
  neighborhoodName: string;
  neighborhoodSlug: string;
  agencyName: string;
  agencySlug: string;
  featuredImage: string;
  features: string[];
  isFeatured: boolean;
  isPublished: boolean;
  tier: string;
  createdAt: number;
  viewCount: number;
}

export interface PropertyFilters {
  status?: "RENT" | "SALE";
  type?: string;
  citySlug?: string;
  neighborhoodSlug?: string;
  bedroomsMin?: number;
  bedroomsMax?: number;
  priceMin?: number;
  priceMax?: number;
  currency?: "MZN" | "USD" | "EUR";
  features?: string[];
  sort?: "price_asc" | "price_desc" | "newest" | "featured";
  page?: number;
  perPage?: number;
}
