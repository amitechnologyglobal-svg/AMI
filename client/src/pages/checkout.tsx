import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useLocation, Link } from "wouter";
import { useState } from "react";
import { CheckCircle } from "lucide-react";
import type { Product, CartItem } from "@shared/schema";
import { useI18n } from "@/lib/i18n";

type CartItemWithProduct = CartItem & { product: Product };

export default function Checkout() {
  const { t } = useI18n();
  const { user, loading } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [orderComplete, setOrderComplete] = useState(false);
  const [orderId, setOrderId] = useState<number | null>(null);
  const [discountCode, setDiscountCode] = useState("");
  const [discountPercent, setDiscountPercent] = useState(0);

  const [form, setForm] = useState({
    fullName: user?.fullName || "",
    email: user?.email || "",
    phone: "",
    address: "",
    city: "",
    country: "",
    zip: "",
  });

  const { data: items } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
    enabled: !!user,
  });

  const placeOrder = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/orders", {
        shippingAddress: {
          fullName: form.fullName,
          email: form.email,
          phone: form.phone,
          address: form.address,
          city: form.city,
          country: form.country,
          zip: form.zip,
        },
        paymentMethod: "cod",
        discountCode: discountCode || undefined,
      });
      return res.json();
    },
    onSuccess: (data: any) => {
      setOrderComplete(true);
      setOrderId(data.id);
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      queryClient.invalidateQueries({ queryKey: ["/api/orders"] });
    },
    onError: (err: Error) => {
      toast({ title: t("checkout", "orderFailed"), description: err.message, variant: "destructive" });
    },
  });

  if (loading) return <div className="min-h-screen" />;
  if (!user) {
    navigate("/login");
    return null;
  }

  const subtotal = items?.reduce((sum, item) => {
    const price = parseFloat(item.product.price);
    const d = item.product.discountPercentage || 0;
    return sum + price * (1 - d / 100) * item.quantity;
  }, 0) || 0;

  if (orderComplete) {
    return (
      <div className="min-h-screen pt-28 pb-20 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <CheckCircle className="w-16 h-16 mx-auto text-foreground mb-6" />
          <h1 className="font-display text-4xl mb-4" data-testid="text-order-success">{t("common", "orderConfirmed")}</h1>
          <p className="text-muted-foreground font-light mb-2">{t("common", "thankYou")}</p>
          <p className="text-lg font-display mb-4" data-testid="text-order-id">#{orderId}</p>
          <p className="text-sm text-muted-foreground font-light mb-8">{t("common", "processOrder")}</p>
          <Link href="/collection">
            <Button variant="outline" className="rounded-none tracking-wider" data-testid="button-continue-after-order">
              {t("common", "continueShopping")}
            </Button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-16">
          <h1 className="font-display text-5xl" data-testid="text-checkout-title">{t("checkout", "title")}</h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <h3 className="font-display text-xl mb-6">{t("checkout", "shippingDetails")}</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("checkout", "fullName")}</Label>
                  <Input
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-fullname"
                  />
                </div>
                <div>
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("checkout", "email")}</Label>
                  <Input
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-email"
                  />
                </div>
                <div>
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("common", "phone")}</Label>
                  <Input
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-phone"
                  />
                </div>
                <div>
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("checkout", "country")}</Label>
                  <Input
                    value={form.country}
                    onChange={(e) => setForm({ ...form, country: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-country"
                  />
                </div>
                <div className="md:col-span-2">
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("checkout", "address")}</Label>
                  <Input
                    value={form.address}
                    onChange={(e) => setForm({ ...form, address: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-address"
                  />
                </div>
                <div>
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("checkout", "city")}</Label>
                  <Input
                    value={form.city}
                    onChange={(e) => setForm({ ...form, city: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-city"
                  />
                </div>
                <div>
                  <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("common", "zip")}</Label>
                  <Input
                    value={form.zip}
                    onChange={(e) => setForm({ ...form, zip: e.target.value })}
                    className="rounded-none mt-2"
                    data-testid="input-zip"
                  />
                </div>
              </div>
            </div>

            <div>
              <h3 className="font-display text-xl mb-6">{t("checkout", "paymentMethod")}</h3>
              <div className="border border-border p-6">
                <div className="flex items-center gap-3">
                  <div className="w-4 h-4 rounded-full border-2 border-foreground flex items-center justify-center">
                    <div className="w-2 h-2 rounded-full bg-foreground" />
                  </div>
                  <span className="text-sm">{t("checkout", "cashOnDelivery")}</span>
                </div>
                <p className="text-xs text-muted-foreground font-light mt-2 ms-7">
                  {t("common", "payOnDelivery")}
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-28 space-y-6">
              <h3 className="font-display text-xl">{t("cart", "orderSummary")}</h3>
              <div className="space-y-4">
                {items?.map((item) => {
                  const price = parseFloat(item.product.price);
                  const d = item.product.discountPercentage || 0;
                  const fp = price * (1 - d / 100);
                  return (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="font-light">{item.product.name} x{item.quantity}</span>
                      <span>${(fp * item.quantity).toFixed(2)}</span>
                    </div>
                  );
                })}
              </div>
              <div className="flex gap-2">
                <Input
                  placeholder={t("cart", "discountCode")}
                  value={discountCode}
                  onChange={(e) => setDiscountCode(e.target.value)}
                  className="rounded-none text-sm"
                  data-testid="input-checkout-discount"
                />
                <Button
                  variant="outline"
                  className="rounded-none text-sm shrink-0"
                  onClick={async () => {
                    try {
                      const res = await apiRequest("POST", "/api/discount/validate", { code: discountCode });
                      const data = await res.json();
                      setDiscountPercent(data.percentage);
                      toast({ title: t("cart", "discountApplied"), description: `${data.percentage}%` });
                    } catch {
                      toast({ title: t("cart", "invalidCode"), variant: "destructive" });
                    }
                  }}
                  disabled={!discountCode}
                  data-testid="button-apply-checkout-discount"
                >
                  {t("cart", "apply")}
                </Button>
              </div>

              <div className="border-t border-border pt-4 space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-light">{t("cart", "subtotal")}</span>
                  <span>${subtotal.toFixed(2)}</span>
                </div>
                {discountPercent > 0 && (
                  <div className="flex justify-between text-green-600">
                    <span className="font-light">{t("cart", "discount")} ({discountPercent}%)</span>
                    <span>-${(subtotal * discountPercent / 100).toFixed(2)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground font-light">{t("cart", "shipping")}</span>
                  <span>{t("cart", "complimentary")}</span>
                </div>
                <div className="border-t border-border pt-4 flex justify-between text-lg">
                  <span className="font-display">{t("cart", "total")}</span>
                  <span data-testid="text-checkout-total">${(subtotal * (1 - discountPercent / 100)).toFixed(2)}</span>
                </div>
              </div>

              <Button
                onClick={() => placeOrder.mutate()}
                disabled={placeOrder.isPending || !form.fullName || !form.address || !form.city}
                className="w-full rounded-none py-6 text-sm tracking-wider uppercase"
                data-testid="button-place-order"
              >
                {placeOrder.isPending ? t("checkout", "placingOrder") : t("checkout", "placeOrder")}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
