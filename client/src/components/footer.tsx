import { Link } from "wouter";
import { useI18n } from "@/lib/i18n";

export function Footer() {
  const { t } = useI18n();

  const shopLinks = [
    { label: t("nav", "collection"), href: "/collection" },
    { label: t("footer", "newArrivals"), href: "/collection" },
    { label: t("footer", "bestSellers"), href: "/collection" },
    { label: t("footer", "giftSets"), href: "/collection" },
  ];

  const aboutLinks = [
    { label: t("footer", "ourStory"), href: "/about" },
    { label: t("footer", "craftsmanship"), href: "/about" },
    { label: t("footer", "sustainability"), href: "/about" },
    { label: t("footer", "press"), href: "/about" },
  ];

  return (
    <footer className="bg-foreground text-background" data-testid="footer">
      <div className="max-w-7xl mx-auto px-6 lg:px-12 py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8">
          <div className="md:col-span-1">
            <span className="font-display text-2xl tracking-luxe">LIORZA</span>
            <p className="mt-4 text-sm text-background/60 font-light leading-relaxed">
              {t("footer", "tagline")}
            </p>
          </div>

          <div>
            <h4 className="text-xs tracking-luxe uppercase mb-6">{t("footer", "shop")}</h4>
            <ul className="space-y-3">
              {shopLinks.map(item => (
                <li key={item.label}>
                  <Link href={item.href}>
                    <span className="text-sm text-background/60 font-light cursor-pointer transition-colors" data-testid={`footer-link-${item.label.toLowerCase().replace(' ', '-')}`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-luxe uppercase mb-6">{t("nav", "about")}</h4>
            <ul className="space-y-3">
              {aboutLinks.map(item => (
                <li key={item.label}>
                  <Link href={item.href}>
                    <span className="text-sm text-background/60 font-light cursor-pointer transition-colors" data-testid={`footer-link-${item.label.toLowerCase().replace(' ', '-')}`}>
                      {item.label}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs tracking-luxe uppercase mb-6">{t("footer", "contact")}</h4>
            <ul className="space-y-3">
              <li className="text-sm text-background/60 font-light">contact@liorza.com</li>
              <li className="text-sm text-background/60 font-light">+1 (800) LIORZA</li>
              <li className="text-sm text-background/60 font-light">Paris | Beirut | Muscat</li>
            </ul>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-background/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-background/40 font-light">
            &copy; {new Date().getFullYear()} LIORZA. All rights reserved.
          </p>
          <div className="flex gap-8">
            {[t("footer", "privacy"), t("footer", "terms"), t("footer", "shippingPolicy")].map(item => (
              <span key={item} className="text-xs text-background/40 font-light cursor-pointer">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
