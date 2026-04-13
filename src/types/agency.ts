import type { Agency, User, Property } from "@/generated/prisma/client";

export type AgencyWithOwner = Agency & {
  owner: User | null;
  _count: {
    properties: number;
  };
};

export type AgencyWithProperties = Agency & {
  owner: User | null;
  members: User[];
  properties: Property[];
};
