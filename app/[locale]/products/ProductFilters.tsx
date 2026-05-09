"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";
import { cn } from "@/lib/utils";

interface Category {
  id: string;
  name: string;
  nameTh: string;
  _count: { products: number };
}

interface ProductFiltersProps {
  categories: Category[];
  currentCategory?: string;
  currentSort?: string;
  locale: string;
}

export default function ProductFilters({
  categories,
  currentCategory,
  currentSort,
  locale,
}: ProductFiltersProps) {
  const t = useTranslations("product");
  const loc = useLocale();

  const sortOptions = [
    { value: "", label: t("sortNewest") },
    { value: "price_asc", label: t("sortPriceLow") },
    { value: "price_desc", label: t("sortPriceHigh") },
    { value: "name", label: t("sortName") },
  ];

  function buildUrl(params: Record<string, string | undefined>) {
    const sp = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v) sp.set(k, v);
    });
    const qs = sp.toString();
    return `/${locale}/products${qs ? `?${qs}` : ""}`;
  }

  return (
    <aside className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.15em] mb-4">
          {t("filterByCategory")}
        </h3>
        <div className="space-y-1.5">
          <Link
            href={buildUrl({ sort: currentSort })}
            className={cn(
              "block text-sm py-1 transition-colors",
              !currentCategory
                ? "text-foreground font-medium"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {t("allCategories")}
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={buildUrl({ category: cat.id, sort: currentSort })}
              className={cn(
                "block text-sm py-1 transition-colors",
                currentCategory === cat.id
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {loc === "th" && cat.nameTh ? cat.nameTh : cat.name}
              <span className="text-xs ml-1 text-muted-foreground">
                ({cat._count.products})
              </span>
            </Link>
          ))}
        </div>
      </div>

      {/* Sort */}
      <div>
        <h3 className="text-xs font-medium uppercase tracking-[0.15em] mb-4">
          {t("sortBy")}
        </h3>
        <div className="space-y-1.5">
          {sortOptions.map((opt) => (
            <Link
              key={opt.value}
              href={buildUrl({ category: currentCategory, sort: opt.value || undefined })}
              className={cn(
                "block text-sm py-1 transition-colors",
                (currentSort || "") === opt.value
                  ? "text-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              {opt.label}
            </Link>
          ))}
        </div>
      </div>
    </aside>
  );
}
