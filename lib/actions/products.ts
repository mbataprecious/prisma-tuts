// create a server action
"use server";

// import our generated Prisma Client
import { prisma } from "@/lib/prisma";
import { cacheLife, cacheTag, updateTag } from "next/cache";

interface CreateProductInput {
  name: string;
  description: string;
  price: number;
  category: string;
  // update our type to accept an array of image URLs
  images?: string[];
}
export async function createProduct(input: CreateProductInput) {
  // TODO: create a new Product in the database
  return await prisma.product.create({
    data: {
      name: input.name,
      description: input.description,
      price: input.price,
      category: input.category,
      images: {
        // create an array of Image objects
        create: input.images?.map((image) => ({
          url: image,
        })),
      },
    },
  });
}

export async function getProductById(id: number) {
  "use cache";
  // Per-item tag so mutating one product doesn't invalidate every product's cache.
  cacheTag(`product-${id}`);
  // Regenerate this entry at most once every 60s (stale/expire inherit from `default`).
  cacheLife({ revalidate: 60 });
  const product = await prisma.product.findUnique({
    where: { id },
    include: {
      reviews: true,
      images: true,
    },
  });
  return product;
}

export async function updateProduct(id: number, product: CreateProductInput) {
  try {
    const updatedProduct = await prisma.product.update({
      // where statement, just like reading a record
      where: { id },
      // data object is the exact same as 'create'.
      data: {
        name: product.name,
        description: product.description,
        price: product.price,
        category: product.category,
        images: {
          // delete previous images and create new ones
          deleteMany: {},
          create: product.images?.map((url) => ({ url })),
        },
      },
    });
    // Read-your-own-writes: immediately expire just this product's cache entry.
    updateTag(`product-${id}`);
    return updatedProduct;
  } catch (error) {
    return null;
  }
}

export async function deleteProduct(id: number) {
  try {
    // todo: delete the product
    await prisma.product.delete({
      where: { id },
    });
    // Immediately expire this product's cache so the deleted item is never served stale.
    updateTag(`product-${id}`);
    return true;
  } catch (error) {
    return false;
  }
}

export async function getProducts({
  page = 1,
  name,
  minPrice,
  category,
}: {
  page?: number;
  name?: string;
  minPrice?: string;
  category?: string;
} = {}) {
  const resultsPerPage = 5;
  const skip = (page - 1) * resultsPerPage;
  const where: Record<string, unknown> = {};

  if (name) {
    where.name = {
      contains: name,
      mode: "insensitive",
    };
  }
  if (category && category !== "all") {
    where.category = {
      equals: category,
    };
  }

  if (minPrice) {
    where.price = {
      gte: parseFloat(minPrice),
    };
  }
  try {
    const allProducts = await prisma.product.findMany({
      where,
      include: {
        images: true,
        reviews: true,
      },
      skip,
      take: resultsPerPage,
    });

    const products = allProducts.map((product) => ({
      ...product,
      rating:
        Math.floor(
          product.reviews.reduce((acc, review) => acc + review.rating, 0) /
            product.reviews.length,
        ) || 0,
      image: product.images[0]?.url,
    }));

    return products;
  } catch (error) {
    return [];
  }
}
