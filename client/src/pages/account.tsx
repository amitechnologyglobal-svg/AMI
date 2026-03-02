import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { useLocation, Link } from "wouter";
import { Package, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import type { Order } from "@shared/schema";
import { useI18n } from "@/lib/i18n";

const statusColors: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200",
  paid: "bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200",
  preparing: "bg-purple-100 text-purple-800 dark:bg-purple-900 dark:text-purple-200",
  shipped: "bg-indigo-100 text-indigo-800 dark:bg-indigo-900 dark:text-indigo-200",
  delivered: "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200",
  cancelled: "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200",
};

export default function Account() {
  const { t, lang } = useI18n();
  const { user, loading } = useAuth();
  const [, navigate] = useLocation();

  const { data: orders } = useQuery<Order[]>({
    queryKey: ["/api/orders"],
    enabled: !!user,
  });

  if (loading) return <div className="min-h-screen" />;

  if (!user) {
    navigate("/login");
    return null;
  }

  const dateLocale = lang === "fr" ? "fr-FR" : lang === "ar" ? "ar-SA" : "en-US";

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-16">
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">{t("account", "title")}</p>
          <h1 className="font-display text-5xl" data-testid="text-account-title">
            {user.fullName.split(" ")[0]}
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <User className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-display text-lg">{t("account", "profile")}</h3>
            </div>
            <div className="space-y-3 text-sm">
              <div>
                <p className="text-muted-foreground font-light text-xs uppercase tracking-wider">{t("account", "name")}</p>
                <p data-testid="text-profile-name">{user.fullName}</p>
              </div>
              <div>
                <p className="text-muted-foreground font-light text-xs uppercase tracking-wider">{t("account", "email")}</p>
                <p data-testid="text-profile-email">{user.email}</p>
              </div>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <Package className="w-5 h-5 text-muted-foreground" />
              <h3 className="font-display text-lg">{t("account", "orderHistory")}</h3>
            </div>

            {!orders || orders.length === 0 ? (
              <div className="text-center py-12 bg-muted/20">
                <Package className="w-10 h-10 mx-auto text-muted-foreground/30 mb-4" />
                <p className="text-muted-foreground font-light">{t("account", "noOrders")}</p>
                <Link href="/collection">
                  <span className="text-sm underline underline-offset-4 cursor-pointer mt-2 inline-block" data-testid="link-start-shopping">
                    {t("cart", "startShopping")}
                  </span>
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div
                    key={order.id}
                    className="border border-border p-6 flex flex-wrap items-center justify-between gap-4"
                    data-testid={`order-${order.id}`}
                  >
                    <div>
                      <p className="text-sm font-medium">{t("account", "order")} #{order.id}</p>
                      <p className="text-xs text-muted-foreground font-light mt-1">
                        {new Date(order.createdAt!).toLocaleDateString(dateLocale, {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className={`text-xs px-3 py-1 ${statusColors[order.status] || "bg-muted"}`}>
                        {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                      </span>
                      <span className="text-sm">${parseFloat(order.totalAmount).toFixed(2)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
