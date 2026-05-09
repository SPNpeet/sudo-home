"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useTranslations, useLocale } from "next-intl";
import { useSession, signOut } from "next-auth/react";
import { ShoppingBag, Menu, X, User, Globe, LogOut, LayoutDashboard } from "lucide-react";
import { useState, useEffect } from "react";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { data: session } = useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const totalItems = useCartStore((s) => s.getTotalItems());

  useEffect(() => {
    setMounted(true);
  }, []);

  const switchLocale = () => {
    const newLocale = locale === "en" ? "th" : "en";
    const segments = pathname.split("/");
    segments[1] = newLocale;
    router.push(segments.join("/"));
  };

  const navLinks = [
    { href: `/${locale}`, label: t("nav.home") },
    { href: `/${locale}/products`, label: t("nav.shop") },
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-md">
      <nav className="container-wide flex h-16 items-center justify-between">
        {/* Logo */}
        <Link href={`/${locale}`} className="flex items-center gap-2">
          <span className="text-xl font-light tracking-[0.3em] uppercase">
            SUDO
          </span>
          <span className="text-xl font-extralight tracking-[0.2em] text-muted-foreground">
            HOME
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-light tracking-wider uppercase text-muted-foreground hover:text-foreground transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          {/* Language Switcher */}
          <button
            onClick={switchLocale}
            className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors"
            aria-label="Switch language"
          >
            <Globe className="h-4 w-4" />
            <span className="hidden sm:inline text-xs uppercase tracking-wider">
              {locale === "en" ? "TH" : "EN"}
            </span>
          </button>

          {/* Cart */}
          <Link
            href={`/${locale}/cart`}
            className="relative p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ShoppingBag className="h-5 w-5" />
            {mounted && totalItems > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4 w-4 items-center justify-center bg-foreground text-background text-[10px] font-medium rounded-full">
                {totalItems}
              </span>
            )}
          </Link>

          {/* User Menu */}
          {session?.user ? (
            <div className="hidden md:flex items-center gap-2">
              {session.user.role === "ADMIN" && (
                <Link href={`/${locale}/admin`}>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    {t("common.admin")}
                  </Button>
                </Link>
              )}
              <Link href={`/${locale}/orders`}>
                <Button variant="ghost" size="sm" className="text-xs">
                  {t("common.myOrders")}
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => signOut()}
                className="gap-1.5 text-xs text-muted-foreground"
              >
                <LogOut className="h-3.5 w-3.5" />
                {t("common.logout")}
              </Button>
            </div>
          ) : (
            <Link href={`/${locale}/login`} className="hidden md:block">
              <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                <User className="h-3.5 w-3.5" />
                {t("common.login")}
              </Button>
            </Link>
          )}

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden p-2 text-muted-foreground"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden border-t border-border overflow-hidden bg-background"
          >
            <div className="container-wide py-4 space-y-3">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm tracking-wider uppercase text-muted-foreground py-2"
                >
                  {link.label}
                </Link>
              ))}
              {session?.user ? (
                <>
                  {session.user.role === "ADMIN" && (
                    <Link
                      href={`/${locale}/admin`}
                      onClick={() => setMobileOpen(false)}
                      className="block text-sm tracking-wider uppercase text-muted-foreground py-2"
                    >
                      {t("common.admin")}
                    </Link>
                  )}
                  <Link
                    href={`/${locale}/orders`}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm tracking-wider uppercase text-muted-foreground py-2"
                  >
                    {t("common.myOrders")}
                  </Link>
                  <button
                    onClick={() => {
                      signOut();
                      setMobileOpen(false);
                    }}
                    className="block text-sm tracking-wider uppercase text-muted-foreground py-2"
                  >
                    {t("common.logout")}
                  </button>
                </>
              ) : (
                <Link
                  href={`/${locale}/login`}
                  onClick={() => setMobileOpen(false)}
                  className="block text-sm tracking-wider uppercase text-muted-foreground py-2"
                >
                  {t("common.login")}
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
