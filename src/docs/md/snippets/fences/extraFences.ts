import { codeFence } from "@/docs/md/snippets/fences/codeFence";
import { product } from "@/site/product";
import { type SdkLanguage, sdkLanguages } from "@/site/sdkLanguages";

/** The install of the extras some hosted tools need, a command per language: `pip install "jac-ai[search]"`, `bunx jac-ai add search`. */
export function extraFences(...extras: readonly string[]): string {
  const { distribution } = product.packages;
  const commands: Record<SdkLanguage, string> = {
    python: `pip install "${distribution}[${extras.join(",")}]"`,
    typescript: `bunx ${distribution} add ${extras.join(" ")}`,
  };
  return sdkLanguages.map(({ id, label }) => codeFence(`bash ${label} for=${id}`, commands[id])).join("\n");
}
