import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getUserOrders } from "@/actions/orders";
import { formatPrice, formatDate } from "@/lib/utils";

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

export default async function OrdersPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const session = await auth();
  if (!session?.user) redirect(`/${locale}/login`);

  const t = await getTranslations();
  const orders = await getUserOrders();

  const statusLabel = (status: string) => {
    const key = `orders.status${status.charAt(0) + status.slice(1).toLowerCase()}` as any;
    return t(key);
  };

  return (
    <div className="container-wide py-16">
      <h1 className="text-3xl font-extralight tracking-wide mb-12">
        {t("orders.title")}
      </h1>

      {orders.length === 0 ? (
        <p className="text-muted-foreground text-center py-16">{t("orders.empty")}</p>
      ) : (
        <div className="space-y-6">
          {orders.map((order) => (
            <div key={order.id} className="border border-border p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <div>
                  <p className="text-sm font-medium">
                    {t("orders.orderNumber", { id: order.id.slice(-8).toUpperCase() })}
                  </p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {formatDate(order.createdAt, locale)}
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <span
                    className={`inline-block px-3 py-1 text-xs font-medium rounded-full ${
                      statusColors[order.status] || "bg-gray-100 text-gray-800"
                    }`}
                  >
                    {statusLabel(order.status)}
                  </span>
                  <span className="text-sm font-medium">
                    {formatPrice(order.total)} {t("common.currency")}
                  </span>
                </div>
              </div>
              <div className="border-t border-border pt-4 space-y-2">
                {order.items.map((item) => {
                  const name =
                    locale === "th" && item.product.nameTh
                      ? item.product.nameTh
                      : item.product.name;
                  return (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-muted-foreground">
                        {name} x{item.quantity}
                      </span>
                      <span>
                        {formatPrice(item.price * item.quantity)} {t("common.currency")}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
