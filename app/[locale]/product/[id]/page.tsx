import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { getProduct, getProducts } from "@/actions/products";
import { notFound } from "next/navigation";
import Image from "next/image";
import ProductCard from "@/components/ProductCard";
import AddToCartButton from "./AddToCartButton";
import { formatPrice } from "@/lib/utils";

export default async function ProductDetailPage({
  params: { locale, id },
}: {
  params: { locale: string; id: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations();
  const product = await getProduct(id);

  if (!product) notFound();

  const related = await getProducts({ categoryId: product.categoryId });
  const relatedFiltered = related.filter((p) => p.id !== product.id).slice(0, 4);

  const name = locale === "th" && product.nameTh ? product.nameTh : product.name;
  const description =
    locale === "th" && product.descriptionTh
      ? product.descriptionTh
      : product.description;
  const categoryName =
    locale === "th" && product.category.nameTh
      ? product.category.nameTh
      : product.category.name;

  return (
    <div className="container-wide py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Image */}
        <div className="aspect-[3/4] relative bg-secondary overflow-hidden">
          <Image
            src={product.imageUrl}
            alt={name}
            fill
            className="object-cover"
            sizes="(max-width: 1024px) 100vw, 50vw"
            priority
          />
        </div>

        {/* Details */}
        <div className="flex flex-col justify-center py-8">
          <p className="text-[11px] uppercase tracking-[0.2em] text-muted-foreground mb-4">
            {categoryName}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extralight tracking-wide mb-4">
            {name}
          </h1>
          <p className="text-2xl font-light mb-8">
            {formatPrice(product.price)}{" "}
            <span className="text-base text-muted-foreground">
              {t("common.currency")}
            </span>
          </p>

          <div className="mb-8">
            <p className="text-sm text-muted-foreground leading-relaxed">
              {description}
            </p>
          </div>

          <div className="mb-8">
            {product.stock > 0 ? (
              <p className="text-sm text-muted-foreground">
                {t("product.inStock")} &mdash;{" "}
                {t("product.stock", { count: product.stock })}
              </p>
            ) : (
              <p className="text-sm text-destructive">{t("product.outOfStock")}</p>
            )}
          </div>

          <AddToCartButton
            product={{
              id: product.id,
              name: product.name,
              nameTh: product.nameTh,
              price: product.price,
              imageUrl: product.imageUrl,
              stock: product.stock,
            }}
          />
        </div>
      </div>

      {/* Related Products */}
      {relatedFiltered.length > 0 && (
        <section className="mt-24">
          <h2 className="text-xl font-extralight tracking-wide mb-8">
            {t("product.related")}
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
            {relatedFiltered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
