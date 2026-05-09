"use client";

import Link from "next/link";
import Image from "next/image";
import { useTranslations, useLocale } from "next-intl";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import { motion, AnimatePresence } from "framer-motion";

export default function CartPage() {
  const t = useTranslations();
  const locale = useLocale();
  const { items, removeItem, updateQuantity, getTotalPrice } = useCartStore();

  if (items.length === 0) {
    return (
      <div className="container-wide py-24 text-center">
        <ShoppingBag className="h-12 w-12 text-muted-foreground/30 mx-auto mb-6" />
        <h1 className="text-2xl font-extralight tracking-wide mb-2">
          {t("cart.empty")}
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {t("cart.emptyMessage")}
        </p>
        <Link href={`/${locale}/products`}>
          <Button variant="outline" className="tracking-wider uppercase text-xs">
            {t("cart.continueShopping")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="container-wide py-16">
      <h1 className="text-3xl font-extralight tracking-wide mb-12">
        {t("cart.title")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
        {/* Cart Items */}
        <div className="space-y-0 divide-y divide-border">
          <AnimatePresence>
            {items.map((item) => {
              const name =
                locale === "th" && item.nameTh ? item.nameTh : item.name;
              return (
                <motion.div
                  key={item.id}
                  layout
                  exit={{ opacity: 0, height: 0 }}
                  className="flex gap-6 py-6"
                >
                  <div className="w-24 h-32 relative bg-secondary flex-shrink-0">
                    <Image
                      src={item.imageUrl}
                      alt={name}
                      fill
                      className="object-cover"
                      sizes="96px"
                    />
                  </div>
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="text-sm font-light tracking-wide">
                        {name}
                      </h3>
                      <p className="text-sm text-muted-foreground mt-0.5">
                        {formatPrice(item.price)} {t("common.currency")}
                      </p>
                    </div>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center border border-border">
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity - 1)
                          }
                          className="p-1.5 hover:bg-secondary transition-colors"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="w-10 text-center text-sm">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.id, item.quantity + 1)
                          }
                          className="p-1.5 hover:bg-secondary transition-colors"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-muted-foreground hover:text-destructive transition-colors"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <div className="text-sm font-light text-right self-start">
                    {formatPrice(item.price * item.quantity)} {t("common.currency")}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="border border-border p-8">
            <h2 className="text-xs uppercase tracking-[0.15em] font-medium mb-6">
              {t("checkout.orderSummary")}
            </h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("cart.subtotal")}</span>
                <span>
                  {formatPrice(getTotalPrice())} {t("common.currency")}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">{t("cart.shipping")}</span>
                <span className="text-muted-foreground text-xs">
                  {t("cart.shippingNote")}
                </span>
              </div>
            </div>
            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between text-sm font-medium">
                <span>{t("cart.total")}</span>
                <span>
                  {formatPrice(getTotalPrice())} {t("common.currency")}
                </span>
              </div>
            </div>
            <Link href={`/${locale}/checkout`}>
              <Button
                className="w-full tracking-wider uppercase text-xs h-12"
                size="lg"
              >
                {t("cart.checkout")}
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
