"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useSession } from "next-auth/react";
import { useCartStore } from "@/store/cartStore";
import { createOrder } from "@/actions/orders";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { formatPrice } from "@/lib/utils";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Check, LogIn } from "lucide-react";

const checkoutFormSchema = z.object({
  shippingName: z.string().min(1, "Required"),
  shippingAddress: z.string().min(1, "Required"),
  shippingPhone: z.string().min(1, "Required"),
  note: z.string().optional(),
});

type CheckoutForm = z.infer<typeof checkoutFormSchema>;

export default function CheckoutPage() {
  const t = useTranslations();
  const locale = useLocale();
  const router = useRouter();
  const { data: session } = useSession();
  const { items, getTotalPrice, clearCart } = useCartStore();
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<CheckoutForm>({
    resolver: zodResolver(checkoutFormSchema),
  });

  // Not logged in
  if (!session?.user) {
    return (
      <div className="container-wide py-24 text-center max-w-md mx-auto">
        <LogIn className="h-10 w-10 text-muted-foreground/30 mx-auto mb-6" />
        <h1 className="text-2xl font-extralight tracking-wide mb-2">
          {t("checkout.loginRequired")}
        </h1>
        <Link href={`/${locale}/login`}>
          <Button className="mt-6 tracking-wider uppercase text-xs">
            {t("checkout.loginToContinue")}
          </Button>
        </Link>
      </div>
    );
  }

  // Success
  if (success) {
    return (
      <div className="container-wide py-24 text-center max-w-md mx-auto">
        <div className="w-16 h-16 rounded-full bg-foreground flex items-center justify-center mx-auto mb-6">
          <Check className="h-8 w-8 text-background" />
        </div>
        <h1 className="text-2xl font-extralight tracking-wide mb-2">
          {t("checkout.success")}
        </h1>
        <p className="text-sm text-muted-foreground mb-8">
          {t("checkout.successMessage")}
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link href={`/${locale}/orders`}>
            <Button variant="outline" className="tracking-wider uppercase text-xs">
              {t("checkout.viewOrders")}
            </Button>
          </Link>
          <Link href={`/${locale}`}>
            <Button className="tracking-wider uppercase text-xs">
              {t("checkout.backToHome")}
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  // Empty cart
  if (items.length === 0) {
    return (
      <div className="container-wide py-24 text-center">
        <p className="text-muted-foreground">{t("cart.empty")}</p>
        <Link href={`/${locale}/products`}>
          <Button variant="outline" className="mt-4 tracking-wider uppercase text-xs">
            {t("cart.continueShopping")}
          </Button>
        </Link>
      </div>
    );
  }

  const onSubmit = async (data: CheckoutForm) => {
    setLoading(true);
    try {
      await createOrder({
        ...data,
        items: items.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
      });
      clearCart();
      setSuccess(true);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container-wide py-16">
      <h1 className="text-3xl font-extralight tracking-wide mb-12">
        {t("checkout.title")}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-[1fr_380px] gap-12">
        {/* Shipping Form */}
        <form onSubmit={handleSubmit(onSubmit)} id="checkout-form" className="space-y-6">
          <h2 className="text-xs uppercase tracking-[0.15em] font-medium mb-4">
            {t("checkout.shipping")}
          </h2>

          <div className="space-y-2">
            <Label htmlFor="shippingName" className="text-xs uppercase tracking-wider">
              {t("checkout.fullName")}
            </Label>
            <Input id="shippingName" {...register("shippingName")} />
            {errors.shippingName && (
              <p className="text-xs text-destructive">{errors.shippingName.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="shippingAddress" className="text-xs uppercase tracking-wider">
              {t("checkout.address")}
            </Label>
            <textarea
              id="shippingAddress"
              {...register("shippingAddress")}
              rows={3}
              className="flex w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
            {errors.shippingAddress && (
              <p className="text-xs text-destructive">{errors.shippingAddress.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="shippingPhone" className="text-xs uppercase tracking-wider">
              {t("checkout.phone")}
            </Label>
            <Input id="shippingPhone" {...register("shippingPhone")} />
            {errors.shippingPhone && (
              <p className="text-xs text-destructive">{errors.shippingPhone.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="note" className="text-xs uppercase tracking-wider">
              {t("checkout.note")}
            </Label>
            <textarea
              id="note"
              {...register("note")}
              rows={2}
              placeholder={t("checkout.notePlaceholder")}
              className="flex w-full border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
            />
          </div>
        </form>

        {/* Order Summary */}
        <div className="lg:sticky lg:top-24 h-fit">
          <div className="border border-border p-8">
            <h2 className="text-xs uppercase tracking-[0.15em] font-medium mb-6">
              {t("checkout.orderSummary")}
            </h2>
            <div className="space-y-3 mb-6">
              {items.map((item) => {
                const name = locale === "th" && item.nameTh ? item.nameTh : item.name;
                return (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-muted-foreground">
                      {name} x{item.quantity}
                    </span>
                    <span>{formatPrice(item.price * item.quantity)}</span>
                  </div>
                );
              })}
            </div>
            <div className="border-t border-border pt-4 mb-6">
              <div className="flex justify-between text-sm font-medium">
                <span>{t("cart.total")}</span>
                <span>
                  {formatPrice(getTotalPrice())} {t("common.currency")}
                </span>
              </div>
            </div>
            <Button
              type="submit"
              form="checkout-form"
              className="w-full tracking-wider uppercase text-xs h-12"
              size="lg"
              disabled={loading}
            >
              {loading ? t("checkout.processing") : t("checkout.placeOrder")}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
