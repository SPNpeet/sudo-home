import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { getFeaturedProducts, getCategories } from "@/actions/products";
import ProductCard from "@/components/ProductCard";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function HomePage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const [featured, categories] = await Promise.all([
    getFeaturedProducts(),
    getCategories(),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="relative flex items-center justify-center min-h-[80vh] bg-secondary/30">
        <div className="container-wide text-center max-w-3xl mx-auto py-24">
          <p className="text-[11px] uppercase tracking-[0.4em] text-muted-foreground mb-6">
            {t("common.brand")}
          </p>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extralight tracking-tight leading-[1.1] mb-6">
            {t("hero.title")}
          </h1>
          <p className="text-base sm:text-lg font-light text-muted-foreground leading-relaxed max-w-xl mx-auto mb-10">
            {t("hero.subtitle")}
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link href={`/${locale}/products`}>
              <Button size="lg" className="tracking-wider uppercase text-xs h-12 px-10">
                {t("hero.cta")}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      {featured.length > 0 && (
        <section className="container-wide py-24">
          <div className="flex items-end justify-between mb-12">
            <div>
              <h2 className="text-2xl font-extralight tracking-wide">
                {t("home.featured")}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {t("home.featuredSubtitle")}
              </p>
            </div>
            <Link
              href={`/${locale}/products`}
              className="hidden sm:flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              {t("common.viewAll")}
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Categories */}
      {categories.length > 0 && (
        <section className="bg-secondary/30 py-24">
          <div className="container-wide">
            <div className="text-center mb-12">
              <h2 className="text-2xl font-extralight tracking-wide">
                {t("home.categories")}
              </h2>
              <p className="text-sm text-muted-foreground mt-1">
                {t("home.categoriesSubtitle")}
              </p>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {categories.map((category) => (
                <Link
                  key={category.id}
                  href={`/${locale}/products?category=${category.id}`}
                  className="group block p-8 border border-border bg-background hover:border-foreground/20 transition-colors text-center"
                >
                  <h3 className="text-sm font-light tracking-wider uppercase">
                    {locale === "th" && category.nameTh
                      ? category.nameTh
                      : category.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">
                    {category._count.products}{" "}
                    {category._count.products === 1 ? "item" : "items"}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
