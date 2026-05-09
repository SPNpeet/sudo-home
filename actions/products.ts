"use server";

import { prisma } from "@/lib/prisma";
import { auth } from "@/lib/auth";
import { z } from "zod";
import { revalidatePath } from "next/cache";

const productSchema = z.object({
  name: z.string().min(1),
  nameTh: z.string().default(""),
  description: z.string().min(1),
  descriptionTh: z.string().default(""),
  price: z.number().positive(),
  stock: z.number().int().min(0),
  imageUrl: z.string().default("/placeholder.jpg"),
  categoryId: z.string().min(1),
  featured: z.boolean().default(false),
});

async function requireAdmin() {
  const session = await auth();
  if (!session?.user || session.user.role !== "ADMIN") {
    throw new Error("Unauthorized");
  }
  return session;
}

export async function getProducts(params?: {
  categoryId?: string;
  featured?: boolean;
  sort?: string;
  search?: string;
}) {
  const where: Record<string, unknown> = {};

  if (params?.categoryId) where.categoryId = params.categoryId;
  if (params?.featured !== undefined) where.featured = params.featured;
  if (params?.search) {
    where.OR = [
      { name: { contains: params.search, mode: "insensitive" } },
      { nameTh: { contains: params.search, mode: "insensitive" } },
    ];
  }

  let orderBy: Record<string, string> = { createdAt: "desc" };
  if (params?.sort === "price_asc") orderBy = { price: "asc" };
  if (params?.sort === "price_desc") orderBy = { price: "desc" };
  if (params?.sort === "name") orderBy = { name: "asc" };

  return prisma.product.findMany({
    where,
    orderBy,
    include: { category: true },
  });
}

export async function getProduct(id: string) {
  return prisma.product.findUnique({
    where: { id },
    include: { category: true },
  });
}

export async function getFeaturedProducts() {
  return prisma.product.findMany({
    where: { featured: true },
    include: { category: true },
    take: 8,
    orderBy: { createdAt: "desc" },
  });
}

export async function getCategories() {
  return prisma.category.findMany({
    include: { _count: { select: { products: true } } },
    orderBy: { name: "asc" },
  });
}

export async function createProduct(data: z.infer<typeof productSchema>) {
  await requireAdmin();
  const parsed = productSchema.parse(data);

  const product = await prisma.product.create({
    data: parsed,
  });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  return product;
}

export async function updateProduct(
  id: string,
  data: z.infer<typeof productSchema>
) {
  await requireAdmin();
  const parsed = productSchema.parse(data);

  const product = await prisma.product.update({
    where: { id },
    data: parsed,
  });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath(`/product/${id}`);
  revalidatePath("/admin/products");

  return product;
}

export async function deleteProduct(id: string) {
  await requireAdmin();

  await prisma.product.delete({ where: { id } });

  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/admin/products");

  return { success: true };
}
