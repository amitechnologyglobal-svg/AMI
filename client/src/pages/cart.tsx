import { useQuery, useMutation } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { Minus, Plus, X, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { Link, useLocation } from "wouter";
import { useState } from "react";
import type { Product, CartItem } from "@shared/schema";
import { useI18n } from "@/lib/i18n";

type CartItemWithProduct = CartItem & { product: Product };

const imageMap: Record<string, string> = {
  "noir-absolu": "/images/noir-absolu.png",
  "fleur-eternelle": "/images/fleur-eternelle.png",
  "bois-sacre": "/images/bois-sacre.png",
  "soleil-dor": "/images/soleil-dor.png",
  "velours-rouge": "/images/velours-rouge.png",
  "aether": "/images/aether.png",
};

export default function Cart() {
  const { t } = useI18n();
  const { user } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [discountCode, setDiscountCode] = useState("");
  const [discount, setDiscount] = useState(0);

  const { data: items, isLoading } = useQuery<CartItemWithProduct[]>({
    queryKey: ["/api/cart"],
    enabled: !!user,
  });

  const updateQty = useMutation({
    mutationFn: async ({ id, quantity }: { id: number; quantity: number }) => {
      await apiRequest("PATCH", `/api/cart/${id}`, { quantity });
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/cart"] }),
  });

  const removeItem = useMutation({
    mutationFn: async (id: number) => {
      await apiRequest("DELETE", `/api/cart/${id}`);
    },
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["/api/cart"] }),
  });

  const applyDiscount = useMutation({
    mutationFn: async () => {
      const res = await apiRequest("POST", "/api/discount/validate", { code: discountCode });
      return res.json();
    },
    onSuccess: (data: any) => {
      setDiscount(data.percentage);
      toast({ title: t("cart", "discountApplied"), description: `${data.percentage}%` });
    },
    onError: () => {
      toast({ title: t("cart", "invalidCode"), variant: "destructive" });
    },
  });

  if (!user) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
          <h1 className="font-display text-3xl mb-4">{t("cart", "title")}</h1>
          <p className="text-muted-foreground font-light mb-8">{t("product", "signInToAdd")}</p>
          <Link href="/login">
            <Button className="rounded-none tracking-wider" data-testid="button-signin-from-cart">{t("nav", "signIn")}</Button>
          </Link>
        </div>
      </div>
    );
  }

  const subtotal = items?.reduce((sum, item) => {
    const price = parseFloat(item.product.price);
    const d = item.product.discountPercentage || 0;
    return sum + price * (1 - d / 100) * item.quantity;
  }, 0) || 0;

  const discountAmount = subtotal * (discount / 100);
  const total = subtotal - discountAmount;

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-5xl mx-auto px-6 lg:px-12">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center mb-16">
          <h1 className="font-display text-5xl" data-testid="text-cart-title">{t("cart", "title")}</h1>
        </motion.div>

        {isLoading ? (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-light">Loading...</p>
          </div>
        ) : !items || items.length === 0 ? (
          <div className="text-center py-20">
            <ShoppingBag className="w-16 h-16 mx-auto text-muted-foreground/30 mb-6" />
            <p className="font-display text-2xl text-muted-foreground mb-4">{t("cart", "empty")}</p>
            <Link href="/collection">
              <Button variant="outline" className="rounded-none tracking-wider" data-testid="button-continue-shopping">
                {t("cart", "startShopping")}
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
            <div className="lg:col-span-2 space-y-0">
              {items.map((item, i) => {
                const price = parseFloat(item.product.price);
                const d = item.product.discountPercentage || 0;
                const finalPrice = price * (1 - d / 100);
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="flex gap-6 py-8 border-b border-border"
                    data-testid={`cart-item-${item.id}`}
                  >
                    <div className="w-24 h-32 bg-muted/20 flex-shrink-0 overflow-hidden">
                      {(imageMap[item.product.slug] || item.product.mainImage) ? (
                        <img
                          src={imageMap[item.product.slug] || item.product.mainImage || ""}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center">
                          <span className="font-display text-3xl text-muted-foreground/10 italic">
                            {item.product.name.charAt(0)}
                          </span>
                        </div>
                      )}
                    </div>
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start gap-4">
                          <div>
                            <h3 className="font-display text-lg" data-testid={`text-item-name-${item.id}`}>{item.product.name}</h3>
                            <p className="text-xs text-muted-foreground mt-1">
                              {item.product.category} {item.product.volume && `— ${item.product.volume}`}
                            </p>
                          </div>
                          <button
                            onClick={() => removeItem.mutate(item.id)}
                            className="text-muted-foreground"
                            data-testid={`button-remove-${item.id}`}
                          >
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                      <div className="flex justify-between items-center mt-4">
                        <div className="flex items-center border border-border">
                          <button
                            onClick={() => updateQty.mutate({ id: item.id, quantity: Math.max(1, item.quantity - 1) })}
                            className="p-2"
                            data-testid={`button-qty-decrease-${item.id}`}
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-4 text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQty.mutate({ id: item.id, quantity: item.quantity + 1 })}
                            className="p-2"
                            data-testid={`button-qty-increase-${item.id}`}
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="text-sm font-light" data-testid={`text-item-price-${item.id}`}>
                          ${(finalPrice * item.quantity).toFixed(2)}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-28 space-y-8">
                <h3 className="font-display text-xl">{t("cart", "orderSummary")}</h3>

                <div className="flex gap-2">
                  <Input
                    placeholder={t("cart", "discountCode")}
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    className="rounded-none text-sm"
                    data-testid="input-discount-code"
                  />
                  <Button
                    variant="outline"
                    className="rounded-none text-sm shrink-0"
                    onClick={() => applyDiscount.mutate()}
                    disabled={!discountCode || applyDiscount.isPending}
                    data-testid="button-apply-discount"
                  >
                    {t("cart", "apply")}
                  </Button>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-light">{t("cart", "subtotal")}</span>
                    <span data-testid="text-subtotal">${subtotal.toFixed(2)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="font-light">{t("cart", "discount")} ({discount}%)</span>
                      <span data-testid="text-discount">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground font-light">{t("cart", "shipping")}</span>
                    <span>{t("cart", "complimentary")}</span>
                  </div>
                  <div className="border-t border-border pt-4 flex justify-between text-lg">
                    <span className="font-display">{t("cart", "total")}</span>
                    <span data-testid="text-total">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Button
                  onClick={() => navigate("/checkout")}
                  className="w-full rounded-none py-6 text-sm tracking-wider uppercase"
                  data-testid="button-checkout"
                >
                  {t("cart", "checkout")}
                </Button>

                <Link href="/collection">
                  <p className="text-center text-sm text-muted-foreground font-light cursor-pointer mt-4">
                    {t("cart", "startShopping")}
                  </p>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
