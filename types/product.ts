import type { Prisma } from "@/generated/prisma/client";

export type TProduct = Prisma.ProductGetPayload<{
  include: {
    reviews: true;
    images: true;
  };
}> & {
    rating?: number;
    image?: string;
};