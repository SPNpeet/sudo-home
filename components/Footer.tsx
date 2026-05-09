"use client";

import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";

export default function Footer() {
  const t = useTranslations();
  const locale = useLocale();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border mt-24">
      <div className="container-wide py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-lg font-light tracking-[0.3em] uppercase">
                SUDO
              </span>
              <span className="text-lg font-extralight tracking-[0.2em] text-muted-foreground">
                HOME
              </span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-md">
              {t("footer.about")}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] mb-4">
              {t("footer.quickLinks")}
            </h4>
            <div className="space-y-2.5">
              <Link
                href={`/${locale}/products`}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t("nav.shop")}
              </Link>
              <Link
                href={`/${locale}`}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t("nav.about")}
              </Link>
              <Link
                href={`/${locale}`}
                className="block text-sm text-muted-foreground hover:text-foreground transition-colors"
              >
                {t("nav.contact")}
              </Link>
            </div>
          </div>

          {/* Support */}
          <div>
            <h4 className="text-xs font-medium uppercase tracking-[0.2em] mb-4">
              {t("footer.support")}
            </h4>
            <div className="space-y-2.5">
              <span className="block text-sm text-muted-foreground">
                {t("footer.faq")}
              </span>
              <span className="block text-sm text-muted-foreground">
                {t("footer.shippingPolicy")}
              </span>
              <span className="block text-sm text-muted-foreground">
                {t("footer.returns")}
              </span>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">
            &copy; {year} SUDO HOME. {t("footer.rights")}
          </p>
          <div className="flex gap-6">
            <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              {t("footer.privacy")}
            </span>
            <span className="text-xs text-muted-foreground hover:text-foreground cursor-pointer transition-colors">
              {t("footer.terms")}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
