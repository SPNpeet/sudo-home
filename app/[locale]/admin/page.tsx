import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { getAdminStats } from "@/actions/orders";
import { formatPrice, formatDate } from "@/lib/utils";
import { DollarSign, ShoppingCart, Package, Users } from "lucide-react";

export default async function AdminDashboard({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("admin");
  const stats = await getAdminStats();

  const cards = [
    {
      label: t("totalRevenue"),
      value: `${formatPrice(stats.totalRevenue)} THB`,
      icon: DollarSign,
    },
    {
      label: t("totalOrders"),
      value: stats.totalOrders.toString(),
      icon: ShoppingCart,
    },
    {
      label: t("totalProducts"),
      value: stats.totalProducts.toString(),
      icon: Package,
    },
    {
      label: t("totalCustomers"),
      value: stats.totalCustomers.toString(),
      icon: Users,
    },
  ];

  return (
    <div>
      <h1 className="text-2xl font-extralight tracking-wide mb-8">
        {t("dashboard")}
      </h1>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {cards.map((card) => (
          <div key={card.label} className="border border-border p-6">
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs uppercase tracking-wider text-muted-foreground">
                {card.label}
              </p>
              <card.icon className="h-4 w-4 text-muted-foreground" />
            </div>
            <p className="text-2xl font-light">{card.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Orders */}
      <div>
        <h2 className="text-sm font-medium uppercase tracking-wider mb-4">
          {t("recentOrders")}
        </h2>
        {stats.recentOrders.length === 0 ? (
          <p className="text-sm text-muted-foreground">{t("noOrders")}</p>
        ) : (
          <div className="border border-border">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border bg-secondary/30">
                  <th className="text-left p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                    Order
                  </th>
                  <th className="text-left p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                    {t("customerName")}
                  </th>
                  <th className="text-left p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                    {t("orderDate")}
                  </th>
                  <th className="text-left p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                    {t("orderStatus")}
                  </th>
                  <th className="text-right p-3 text-xs uppercase tracking-wider font-medium text-muted-foreground">
                    {t("orderTotal")}
                  </th>
                </tr>
              </thead>
              <tbody>
                {stats.recentOrders.map((order) => (
                  <tr key={order.id} className="border-b border-border last:border-0">
                    <td className="p-3 font-mono text-xs">
                      #{order.id.slice(-8).toUpperCase()}
                    </td>
                    <td className="p-3">
                      {order.user.name || order.user.email}
                    </td>
                    <td className="p-3 text-muted-foreground">
                      {formatDate(order.createdAt, locale)}
                    </td>
                    <td className="p-3">
                      <span className="text-xs px-2 py-0.5 bg-secondary rounded-full">
                        {order.status}
                      </span>
                    </td>
                    <td className="p-3 text-right">
                      {formatPrice(order.total)} THB
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
