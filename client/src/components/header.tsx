import { Link, useLocation } from "wouter";
import { ShoppingBag, User, Menu, X, LogOut, LayoutDashboard, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useI18n, type Lang } from "@/lib/i18n";

const langLabels: Record<Lang, string> = { en: "EN", fr: "FR", ar: "عر" };

export function Header() {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);
  const { t, lang, setLang } = useI18n();

  const { data: cartItems } = useQuery<any[]>({
    queryKey: ["/api/cart"],
    enabled: !!user,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!langMenuOpen) return;
    const handleClickOutside = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) {
        setLangMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [langMenuOpen]);

  const cartCount = cartItems?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0;

  const navLinks = [
    { href: "/collection?gender=women", label: t("nav", "women") },
    { href: "/collection?gender=men", label: t("nav", "men") },
    { href: "/collection", label: t("nav", "collection") },
    { href: "/about", label: t("nav", "about") },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border/50"
          : "bg-white/70 backdrop-blur-sm"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="relative flex items-center justify-between h-20">
          <nav className="hidden md:flex items-center gap-10" data-testid="nav-desktop">
            {navLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-sm tracking-wide font-light transition-colors cursor-pointer ${
                    location === link.href || (link.href !== "/" && location.startsWith(link.href))
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  data-testid={`link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <Link href="/" data-testid="link-home" className="absolute left-1/2 -translate-x-1/2">
            <span
              className="font-display text-2xl tracking-luxe font-medium transition-colors text-foreground"
            >
              LIORZA
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="relative" ref={langRef}>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setLangMenuOpen(!langMenuOpen)}
                className="gap-1 px-2 text-xs"
                data-testid="button-language"
                aria-label="Change language"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{langLabels[lang]}</span>
              </Button>
              <AnimatePresence>
                {langMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    className="absolute top-full end-0 mt-1 bg-background border border-border shadow-lg min-w-[100px] z-50"
                  >
                    {(["en", "fr", "ar"] as Lang[]).map((l) => (
                      <button
                        key={l}
                        onClick={() => { setLang(l); setLangMenuOpen(false); }}
                        className={`block w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          lang === l ? "bg-muted font-medium" : "hover:bg-muted/50"
                        }`}
                        data-testid={`button-lang-${l}`}
                      >
                        {l === "en" ? "English" : l === "fr" ? "Français" : "العربية"}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {user && (
              <Link href="/cart">
                <Button
                  variant="ghost"
                  size="icon"
                  className="relative"
                  data-testid="button-cart"
                >
                  <ShoppingBag className="w-5 h-5" />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-foreground text-background text-xs rounded-full flex items-center justify-center" data-testid="text-cart-count">
                      {cartCount}
                    </span>
                  )}
                </Button>
              </Link>
            )}

            {user ? (
              <div className="hidden md:flex items-center gap-2">
                {user.role === "admin" && (
                  <Link href="/admin">
                    <Button
                      variant="ghost"
                      size="icon"
                      data-testid="button-admin"
                    >
                      <LayoutDashboard className="w-5 h-5" />
                    </Button>
                  </Link>
                )}
                <Link href="/account">
                  <Button
                    variant="ghost"
                    size="icon"
                    data-testid="button-account"
                  >
                    <User className="w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => logout()}
                  data-testid="button-logout"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button
                  variant="ghost"
                  className="text-sm font-light tracking-wide"
                  data-testid="button-login"
                >
                  {t("nav", "signIn")}
                </Button>
              </Link>
            )}

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setMenuOpen(!menuOpen)}
              data-testid="button-menu-toggle"
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="md:hidden bg-background border-t border-border"
          >
            <div className="px-6 py-6 space-y-4">
              {navLinks.map((link) => (
                <Link key={link.href} href={link.href}>
                  <span
                    className="block text-lg font-light tracking-wide cursor-pointer"
                    onClick={() => setMenuOpen(false)}
                    data-testid={`mobile-link-${link.label.toLowerCase()}`}
                  >
                    {link.label}
                  </span>
                </Link>
              ))}
              {user ? (
                <>
                  <Link href="/account">
                    <span className="block text-lg font-light tracking-wide cursor-pointer" onClick={() => setMenuOpen(false)}>
                      {t("nav", "account")}
                    </span>
                  </Link>
                  {user.role === "admin" && (
                    <Link href="/admin">
                      <span className="block text-lg font-light tracking-wide cursor-pointer" onClick={() => setMenuOpen(false)}>
                        {t("nav", "dashboard")}
                      </span>
                    </Link>
                  )}
                  <button
                    className="block text-lg font-light tracking-wide text-muted-foreground"
                    onClick={() => { logout(); setMenuOpen(false); }}
                    data-testid="mobile-button-logout"
                  >
                    {t("nav", "signOut")}
                  </button>
                </>
              ) : (
                <Link href="/login">
                  <span className="block text-lg font-light tracking-wide cursor-pointer" onClick={() => setMenuOpen(false)}>
                    {t("nav", "signIn")}
                  </span>
                </Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
