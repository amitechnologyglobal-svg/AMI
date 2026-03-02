import { useQuery, useMutation } from "@tanstack/react-query";
import { useRoute } from "wouter";
import { motion } from "framer-motion";
import { ShoppingBag, Minus, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { apiRequest, queryClient } from "@/lib/queryClient";
import { useState } from "react";
import type { Product } from "@shared/schema";
import { useLocation } from "wouter";
import { useI18n } from "@/lib/i18n";

const imageMap: Record<string, string> = {
  "noir-absolu": "/images/noir-absolu.png",
  "fleur-eternelle": "/images/fleur-eternelle.png",
  "bois-sacre": "/images/bois-sacre.png",
  "soleil-dor": "/images/soleil-dor.png",
  "velours-rouge": "/images/velours-rouge.png",
  "aether": "/images/aether.png",
};

export default function ProductDetail() {
  const { t } = useI18n();
  const [, params] = useRoute("/product/:slug");
  const { user } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [quantity, setQuantity] = useState(1);

  const { data: product, isLoading } = useQuery<Product>({
    queryKey: ["/api/products", params?.slug],
  });

  const addToCart = useMutation({
    mutationFn: async () => {
      await apiRequest("POST", "/api/cart", { productId: product!.id, quantity });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/cart"] });
      toast({ title: t("product", "addedToBag"), description: `${product!.name}` });
    },
    onError: (err: Error) => {
      if (err.message.includes("401")) {
        navigate("/login");
        return;
      }
      toast({ title: t("common", "error"), description: err.message, variant: "destructive" });
    },
  });

  if (isLoading) {
    return (
      <div className="min-h-screen pt-28 pb-20 max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <Skeleton className="aspect-[3/4]" />
          <div className="space-y-6 pt-8">
            <Skeleton className="h-4 w-32" />
            <Skeleton className="h-10 w-64" />
            <Skeleton className="h-6 w-24" />
            <Skeleton className="h-40 w-full" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen pt-28 flex items-center justify-center">
        <p className="font-display text-2xl text-muted-foreground">Fragrance not found</p>
      </div>
    );
  }

  const price = parseFloat(product.price);
  const discount = product.discountPercentage || 0;
  const finalPrice = price * (1 - discount / 100);

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 lg:gap-24">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="aspect-[3/4] bg-muted/20 sticky top-28 overflow-hidden">
              {(imageMap[product.slug] || product.mainImage) ? (
                <img
                  src={imageMap[product.slug] || product.mainImage || ""}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <span className="font-display text-9xl text-muted-foreground/10 italic">
                    {product.name.charAt(0)}
                  </span>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="pt-8"
          >
            <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4" data-testid="text-product-category">
              {product.category} {product.volume && `— ${product.volume}`}
            </p>

            <h1 className="font-display text-4xl md:text-5xl mb-6" data-testid="text-product-name">
              {product.name}
            </h1>

            <div className="flex items-baseline gap-4 mb-8" data-testid="text-product-price">
              {discount > 0 ? (
                <>
                  <span className="text-2xl font-light">${finalPrice.toFixed(2)}</span>
                  <span className="text-lg text-muted-foreground line-through font-light">${price.toFixed(2)}</span>
                  <span className="text-xs tracking-wider uppercase bg-foreground text-background px-2 py-1">
                    -{discount}%
                  </span>
                </>
              ) : (
                <span className="text-2xl font-light">${price.toFixed(2)}</span>
              )}
            </div>

            <p className="text-muted-foreground font-light leading-relaxed mb-10" data-testid="text-product-description">
              {product.description}
            </p>

            {(product.topNotes || product.heartNotes || product.baseNotes) && (
              <div className="mb-10 space-y-6" data-testid="fragrance-notes">
                <p className="text-xs tracking-luxe uppercase text-muted-foreground">{t("product", "fragrancePyramid")}</p>
                <div className="grid grid-cols-3 gap-6">
                  {product.topNotes && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{t("product", "topNotes")}</p>
                      <p className="text-sm font-light">{product.topNotes}</p>
                    </div>
                  )}
                  {product.heartNotes && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{t("product", "heartNotes")}</p>
                      <p className="text-sm font-light">{product.heartNotes}</p>
                    </div>
                  )}
                  {product.baseNotes && (
                    <div>
                      <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">{t("product", "baseNotes")}</p>
                      <p className="text-sm font-light">{product.baseNotes}</p>
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="border-t border-border pt-8">
              <div className="flex items-center gap-6 mb-8">
                <div className="flex items-center border border-border">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-3 transition-colors"
                    data-testid="button-decrease-qty"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-6 text-sm" data-testid="text-quantity">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-3 transition-colors"
                    data-testid="button-increase-qty"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-sm text-muted-foreground font-light" data-testid="text-stock">
                  {product.stockQuantity > 0
                    ? `${product.stockQuantity} ${t("product", "inStock").toLowerCase()}`
                    : t("product", "outOfStock")}
                </p>
              </div>

              <Button
                onClick={() => addToCart.mutate()}
                disabled={addToCart.isPending || product.stockQuantity === 0}
                className="w-full rounded-none py-6 text-sm tracking-wider uppercase"
                data-testid="button-add-to-cart"
              >
                <ShoppingBag className="w-4 h-4 mr-3" />
                {addToCart.isPending ? t("product", "adding") : t("product", "addToBag")}
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
