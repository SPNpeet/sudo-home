"use client";

import Link from "next/link";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { formatPrice } from "@/lib/utils";
import { motion } from "framer-motion";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    nameTh: string;
    price: number;
    imageUrl: string;
    category: { name: string; nameTh: string };
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  const locale = useLocale();
  const t = useTranslations();
  const name = locale === "th" && product.nameTh ? product.nameTh : product.name;
  const categoryName =
    locale === "th" && product.category.nameTh
      ? product.category.nameTh
      : product.category.name;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Link href={`/${locale}/product/${product.id}`} className="group block">
        <div className="aspect-[3/4] relative overflow-hidden bg-secondary mb-4">
          <Image
            src={product.imageUrl}
            alt={name}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, 25vw"
          />
        </div>
        <div className="space-y-1">
          <p className="text-[11px] uppercase tracking-[0.15em] text-muted-foreground">
            {categoryName}
          </p>
          <h3 className="text-sm font-light tracking-wide">{name}</h3>
          <p className="text-sm text-muted-foreground">
            {formatPrice(product.price)} {t("common.currency")}
          </p>
        </div>
      </Link>
    </motion.div>
  );
}
