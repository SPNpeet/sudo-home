import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { getProducts, getCategories } from "@/actions/products";
import ProductCard from "@/components/ProductCard";
import ProductFilters from "./ProductFilters";

export default async function ProductsPage({
  params: { locale },
  searchParams,
}: {
  params: { locale: string };
  searchParams: { category?: string; sort?: string; search?: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();

  const [products, categories] = await Promise.all([
    getProducts({
      categoryId: searchParams.category,
      sort: searchParams.sort,
      search: searchParams.search,
    }),
    getCategories(),
  ]);

  return (
    <div className="container-wide py-16">
      <div className="mb-12">
        <h1 className="text-3xl font-extralight tracking-wide">
          {t("product.allProducts")}
        </h1>
        <p className="text-sm text-muted-foreground mt-1">
          {products.length} {products.length === 1 ? "item" : "items"}
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-[240px_1fr] gap-12">
        {/* Filters Sidebar */}
        <ProductFilters
          categories={categories}
          currentCategory={searchParams.category}
          currentSort={searchParams.sort}
          locale={locale}
        />

        {/* Product Grid */}
        <div>
          {products.length === 0 ? (
            <div className="text-center py-24">
              <p className="text-muted-foreground">{t("common.noResults")}</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-6 md:gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
