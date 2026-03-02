import { Link, useLocation } from "wouter";
import { ShoppingBag, User, Menu, X, LogOut, LayoutDashboard } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/use-auth";
import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Header() {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { data: cartItems } = useQuery<any[]>({
    queryKey: ["/api/cart"],
    enabled: !!user,
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const cartCount = cartItems?.reduce((sum: number, item: any) => sum + item.quantity, 0) || 0;
  const isHome = location === "/";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border/50"
          : isHome
          ? "bg-transparent"
          : "bg-background border-b border-border/50"
      }`}
      data-testid="header"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="flex items-center justify-between h-20">
          <Link href="/" data-testid="link-home">
            <span
              className={`font-display text-2xl tracking-luxe font-medium transition-colors ${
                scrolled || !isHome ? "text-foreground" : "text-white"
              }`}
            >
              LIORZA
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-10" data-testid="nav-desktop">
            {[
              { href: "/", label: "Home" },
              { href: "/collection", label: "Collection" },
              { href: "/about", label: "About" },
            ].map((link) => (
              <Link key={link.href} href={link.href}>
                <span
                  className={`text-sm tracking-wide font-light transition-colors cursor-pointer ${
                    location === link.href
                      ? scrolled || !isHome ? "text-foreground" : "text-white"
                      : scrolled || !isHome ? "text-muted-foreground" : "text-white/70"
                  }`}
                  data-testid={`link-${link.label.toLowerCase()}`}
                >
                  {link.label}
                </span>
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            {user && (
              <Link href="/cart">
                <Button
                  variant="ghost"
                  size="icon"
                  className={`relative ${!scrolled && isHome ? "text-white" : ""}`}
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
                      className={!scrolled && isHome ? "text-white" : ""}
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
                    className={!scrolled && isHome ? "text-white" : ""}
                    data-testid="button-account"
                  >
                    <User className="w-5 h-5" />
                  </Button>
                </Link>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => logout()}
                  className={!scrolled && isHome ? "text-white" : ""}
                  data-testid="button-logout"
                >
                  <LogOut className="w-5 h-5" />
                </Button>
              </div>
            ) : (
              <Link href="/login">
                <Button
                  variant="ghost"
                  className={`text-sm font-light tracking-wide ${!scrolled && isHome ? "text-white" : ""}`}
                  data-testid="button-login"
                >
                  Sign In
                </Button>
              </Link>
            )}

            <Button
              variant="ghost"
              size="icon"
              className={`md:hidden ${!scrolled && isHome ? "text-white" : ""}`}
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
              {[
                { href: "/", label: "Home" },
                { href: "/collection", label: "Collection" },
                { href: "/about", label: "About" },
              ].map((link) => (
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
                      Account
                    </span>
                  </Link>
                  {user.role === "admin" && (
                    <Link href="/admin">
                      <span className="block text-lg font-light tracking-wide cursor-pointer" onClick={() => setMenuOpen(false)}>
                        Dashboard
                      </span>
                    </Link>
                  )}
                  <button
                    className="block text-lg font-light tracking-wide text-muted-foreground"
                    onClick={() => { logout(); setMenuOpen(false); }}
                    data-testid="mobile-button-logout"
                  >
                    Sign Out
                  </button>
                </>
              ) : (
                <Link href="/login">
                  <span className="block text-lg font-light tracking-wide cursor-pointer" onClick={() => setMenuOpen(false)}>
                    Sign In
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
