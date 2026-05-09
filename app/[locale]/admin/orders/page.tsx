import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import { getAllOrders } from "@/actions/orders";
import AdminOrdersClient from "./AdminOrdersClient";

export default async function AdminOrdersPage({
  params: { locale },
}: {
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const t = await getTranslations("admin");
  const orders = await getAllOrders();

  return (
    <div>
      <h1 className="text-2xl font-extralight tracking-wide mb-8">
        {t("orders")}
      </h1>
      <AdminOrdersClient
        initialOrders={JSON.parse(JSON.stringify(orders))}
        locale={locale}
      />
    </div>
  );
}
