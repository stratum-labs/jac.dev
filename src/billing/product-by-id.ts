import { pricing, type Product } from "@/billing/pricing";

/** The hosted tool billed under `id` (search, fetch, or watch). */
export function productById(id: string): Product {
  const product = pricing.products.find((each) => each.id === id);
  if (!product) throw new Error(`No hosted tool is billed as ${id}`);
  return product;
}
