import { auth } from "@/lib/auth";
import { redirect } from "next/navigation";
import { getTranslations, unstable_setRequestLocale } from "next-intl/server";
import Link from "next/link";
import { LayoutDashboard, Package, ShoppingCart, ArrowLeft } from "lucide-react";

export default async function AdminLayout({
  children,
  params: { locale },
}: {
  children: React.ReactNode;
  params: { locale: string };
}) {
  unstable_setRequestLocale(locale);
  const session = await auth();

  if (!session?.user || session.user.role !== "ADMIN") {
    redirect(`/${locale}/login`);
  }

  const t = await getTranslations("admin");

  const navItems = [
    { href: `/${locale}/admin`, label: t("dashboard"), icon: LayoutDashboard },
    { href: `/${locale}/admin/products`, label: t("products"), icon: Package },
    { href: `/${locale}/admin/orders`, label: t("orders"), icon: ShoppingCart },
  ];

  return (
    <div className="min-h-[80vh] grid grid-cols-1 md:grid-cols-[220px_1fr]">
      {/* Sidebar */}
      <aside className="border-r border-border bg-secondary/20 p-6">
        <div className="mb-8">
          <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-1">
            SUDO HOME
          </p>
          <p className="text-xs font-medium uppercase tracking-wider">
            {t("dashboard")}
          </p>
        </div>
        <nav className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2.5 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-colors rounded-sm"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="mt-8 pt-6 border-t border-border">
          <Link
            href={`/${locale}`}
            className="flex items-center gap-2 text-xs text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Store
          </Link>
        </div>
      </aside>

      {/* Content */}
      <main className="p-8">{children}</main>
    </div>
  );
}
