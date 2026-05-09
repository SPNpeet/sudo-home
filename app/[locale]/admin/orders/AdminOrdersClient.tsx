"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { updateOrderStatus } from "@/actions/orders";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { formatPrice, formatDate } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

const ORDER_STATUSES = [
  "PENDING",
  "CONFIRMED",
  "PROCESSING",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
] as const;

const statusColors: Record<string, string> = {
  PENDING: "bg-yellow-100 text-yellow-800",
  CONFIRMED: "bg-blue-100 text-blue-800",
  PROCESSING: "bg-purple-100 text-purple-800",
  SHIPPED: "bg-indigo-100 text-indigo-800",
  DELIVERED: "bg-green-100 text-green-800",
  CANCELLED: "bg-red-100 text-red-800",
};

interface OrderItem {
  id: string;
  quantity: number;
  price: number;
  product: { name: string; nameTh: string };
}

interface Order {
  id: string;
  total: number;
  status: string;
  shippingName: string;
  shippingAddress: string;
  shippingPhone: string;
  note: string | null;
  createdAt: string;
  user: { id: string; name: string | null; email: string };
  items: OrderItem[];
}

interface Props {
  initialOrders: Order[];
  locale: string;
}

export default function AdminOrdersClient({ initialOrders, locale }: Props) {
  const t = useTranslations("admin");
  const tOrders = useTranslations("orders");
  const router = useRouter();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const handleStatusChange = async (orderId: string, status: string) => {
    await updateOrderStatus(
      orderId,
      status as (typeof ORDER_STATUSES)[number]
    );
    router.refresh();
  };

  if (initialOrders.length === 0) {
    return (
      <p className="text-muted-foreground text-center py-16">{t("noOrders")}</p>
    );
  }

  return (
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
            <th className="p-3 w-10" />
          </tr>
        </thead>
        <tbody>
          {initialOrders.map((order) => (
            <>
              <tr
                key={order.id}
                className="border-b border-border last:border-0 hover:bg-secondary/10 cursor-pointer"
                onClick={() =>
                  setExpandedId(expandedId === order.id ? null : order.id)
                }
              >
                <td className="p-3 font-mono text-xs">
                  #{order.id.slice(-8).toUpperCase()}
                </td>
                <td className="p-3">
                  <div>
                    <p>{order.user.name || "—"}</p>
                    <p className="text-xs text-muted-foreground">
                      {order.user.email}
                    </p>
                  </div>
                </td>
                <td className="p-3 text-muted-foreground">
                  {formatDate(order.createdAt, locale)}
                </td>
                <td className="p-3">
                  <Select
                    value={order.status}
                    onValueChange={(val) => handleStatusChange(order.id, val)}
                  >
                    <SelectTrigger
                      className="w-[140px] h-8 text-xs"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {ORDER_STATUSES.map((s) => (
                        <SelectItem key={s} value={s}>
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[10px] ${
                              statusColors[s]
                            }`}
                          >
                            {s}
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </td>
                <td className="p-3 text-right font-medium">
                  {formatPrice(order.total)} THB
                </td>
                <td className="p-3">
                  {expandedId === order.id ? (
                    <ChevronUp className="h-4 w-4 text-muted-foreground" />
                  ) : (
                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
                  )}
                </td>
              </tr>
              {expandedId === order.id && (
                <tr key={`${order.id}-detail`} className="border-b border-border">
                  <td colSpan={6} className="p-6 bg-secondary/5">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      {/* Shipping Info */}
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                          Shipping
                        </p>
                        <p className="text-sm font-medium">
                          {order.shippingName}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.shippingAddress}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {order.shippingPhone}
                        </p>
                        {order.note && (
                          <p className="text-sm text-muted-foreground mt-2 italic">
                            Note: {order.note}
                          </p>
                        )}
                      </div>
                      {/* Items */}
                      <div>
                        <p className="text-xs uppercase tracking-wider text-muted-foreground mb-2">
                          {t("orderItems")}
                        </p>
                        <div className="space-y-1.5">
                          {order.items.map((item) => {
                            const name =
                              locale === "th" && item.product.nameTh
                                ? item.product.nameTh
                                : item.product.name;
                            return (
                              <div
                                key={item.id}
                                className="flex justify-between text-sm"
                              >
                                <span>
                                  {name} x{item.quantity}
                                </span>
                                <span className="text-muted-foreground">
                                  {formatPrice(item.price * item.quantity)} THB
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </td>
                </tr>
              )}
            </>
          ))}
        </tbody>
      </table>
    </div>
  );
}
