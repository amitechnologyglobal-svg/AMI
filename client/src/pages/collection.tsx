import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@shared/schema";
import { useState, useEffect, useCallback } from "react";
import { useI18n } from "@/lib/i18n";

export default function Collection() {
  const { t } = useI18n();
  const [category, setCategory] = useState("");
  const [gender, setGender] = useState("");

  const categories = [
    { value: "", label: t("collection", "all") },
    { value: "Eau de Parfum", label: t("categories", "edp") },
    { value: "Parfum", label: t("categories", "parfum") },
    { value: "Eau de Toilette", label: t("categories", "edt") },
  ];

  const genders = [
    { value: "", label: t("collection", "all") },
    { value: "women", label: t("collection", "women") },
    { value: "men", label: t("collection", "menFilter") },
    { value: "unisex", label: t("collection", "unisex") },
  ];

  useEffect(() => {
    function readParams() {
      const params = new URLSearchParams(window.location.search);
      setCategory(params.get("category") || "");
      setGender(params.get("gender") || "");
    }
    readParams();
    window.addEventListener("popstate", readParams);
    return () => window.removeEventListener("popstate", readParams);
  }, []);

  const navigate = useCallback((newCategory: string, newGender: string) => {
    const p = new URLSearchParams();
    if (newCategory) p.set("category", newCategory);
    if (newGender) p.set("gender", newGender);
    const qs = p.toString();
    const url = qs ? `/collection?${qs}` : "/collection";
    window.history.pushState({}, "", url);
    setCategory(newCategory);
    setGender(newGender);
  }, []);

  const queryParts: string[] = [];
  if (category) queryParts.push(`category=${encodeURIComponent(category)}`);
  if (gender) queryParts.push(`gender=${encodeURIComponent(gender)}`);
  const queryString = queryParts.length > 0 ? `?${queryParts.join("&")}` : "";

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: [`/api/products${queryString}`],
  });

  const categoryLabel = category === "Eau de Parfum"
    ? t("categories", "edp")
    : category === "Parfum"
    ? t("categories", "parfum")
    : category === "Eau de Toilette"
    ? t("categories", "edt")
    : "";

  const title = gender
    ? gender === "women"
      ? t("collection", "womensCollection")
      : gender === "men"
      ? t("collection", "mensCollection")
      : t("collection", "unisexCollection")
    : categoryLabel || t("collection", "theCollection");

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className="h-px w-12 bg-foreground/20" />
            <span className="text-[10px] tracking-[0.4em] uppercase text-muted-foreground">{t("collection", "explore")}</span>
            <div className="h-px w-12 bg-foreground/20" />
          </div>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl" data-testid="text-collection-title">
            {title}
          </h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          className="mb-16 space-y-8"
        >
          <div className="flex flex-col items-center gap-6">
            <div className="flex justify-center gap-8 flex-wrap" data-testid="filter-gender">
              {genders.map((g) => {
                const isActive = gender === g.value;
                return (
                  <button
                    key={g.value}
                    onClick={() => navigate(category, g.value)}
                    className={`text-sm tracking-wider transition-all duration-300 pb-1 ${
                      isActive
                        ? "text-foreground border-b border-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`filter-gender-${g.value || "all"}`}
                  >
                    {g.label}
                  </button>
                );
              })}
            </div>

            <div className="h-px w-full max-w-xs bg-border" />

            <div className="flex justify-center gap-8 flex-wrap" data-testid="filter-categories">
              {categories.map((cat) => {
                const isActive = category === cat.value;
                return (
                  <button
                    key={cat.value}
                    onClick={() => navigate(cat.value, gender)}
                    className={`text-sm tracking-wider transition-all duration-300 pb-1 ${
                      isActive
                        ? "text-foreground border-b border-foreground"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid={`filter-${cat.value.toLowerCase().replace(/ /g, '-') || "all"}`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>
        </motion.div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[3/4] w-full" />
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-5 w-40" />
                <Skeleton className="h-4 w-20" />
              </div>
            ))}
          </div>
        ) : products && products.length > 0 ? (
          <motion.div
            key={`${category}-${gender}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12"
          >
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32"
          >
            <p className="font-display text-2xl text-muted-foreground mb-2">{t("collection", "noResults")}</p>
            <p className="text-sm text-muted-foreground font-light">{t("collection", "tryFilters")}</p>
          </motion.div>
        )}

        {products && products.length > 0 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center text-xs text-muted-foreground tracking-wider mt-16"
          >
            {t("collection", "showing")} {products.length} {products.length !== 1 ? t("collection", "fragrances") : t("collection", "fragrance")}
          </motion.p>
        )}
      </div>
    </div>
  );
}
