// create a server action
"use server";

// import our generated Prisma Client
import { prisma } from "@/lib/prisma";
import { updateTag } from "next/cache";

interface CreateReviewInput {
  name: string;
  content: string;
  rating: number;
  productId: number;
}

export async function createReview(input: CreateReviewInput) {
  try {
    // create a new Review in the database
    const newReview = await prisma.review.create({
      data: {
        name: input.name,
        content: input.content,
        rating: input.rating,
        product: {
          connect: { id: input.productId },
        },
      },
    });

        updateTag(`product-${input.productId}`);
    return newReview;
  } catch (error) {
    console.error("Error creating review:", error);
    return null;
  }
}
