import type { User, Agency } from "@/generated/prisma/client";

export type UserWithAgency = User & {
  agency: Agency | null;
  ownedAgency: Agency | null;
};

export type UserProfile = Pick<
  User,
  "id" | "name" | "email" | "phone" | "image" | "role"
> & {
  agency: Pick<Agency, "id" | "name" | "slug" | "logo"> | null;
};
