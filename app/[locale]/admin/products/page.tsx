import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { getProducts, getCategories } from "@/actions/products";
import AdminProductsClient from "./AdminProductsClient";

export default async function AdminProductsPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("admin");
  const [products, categories] = await Promise.all([
    getProducts(),
    getCategories(),
  ]);

  return (
    <div>
      <AdminProductsClient
        initialProducts={JSON.parse(JSON.stringify(products))}
        categories={JSON.parse(JSON.stringify(categories))}
      />
    </div>
  );
}
