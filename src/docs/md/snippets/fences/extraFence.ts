import { codeFence } from "@/docs/md/snippets/fences/codeFence";
import { product } from "@/site/product";

/** Python's install of JAC with the extras some hosted tools need: `pip install "jac-ai[search]"`. */
export function extraFence(...extras: readonly string[]): string {
  return codeFence("bash Python for=python", `pip install "${product.packages.distribution}[${extras.join(",")}]"`);
}
