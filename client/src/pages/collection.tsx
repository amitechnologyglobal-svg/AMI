import { useQuery } from "@tanstack/react-query";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { ProductCard } from "@/components/product-card";
import { Skeleton } from "@/components/ui/skeleton";
import type { Product } from "@shared/schema";

export default function Collection() {
  const [location] = useLocation();
  const params = new URLSearchParams(location.split("?")[1] || "");
  const category = params.get("category") || "";

  const { data: products, isLoading } = useQuery<Product[]>({
    queryKey: [category ? `/api/products?category=${encodeURIComponent(category)}` : "/api/products"],
  });

  const categories = ["All", "Eau de Parfum", "Parfum", "Eau de Toilette"];

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">Explore</p>
          <h1 className="font-display text-5xl md:text-6xl" data-testid="text-collection-title">
            {category || "The Collection"}
          </h1>
        </motion.div>

        <div className="flex justify-center gap-8 mb-16 flex-wrap" data-testid="filter-categories">
          {categories.map((cat) => {
            const isActive = cat === "All" ? !category : category === cat;
            const href = cat === "All" ? "/collection" : `/collection?category=${encodeURIComponent(cat)}`;
            return (
              <a
                key={cat}
                href={href}
                className={`text-sm tracking-wider transition-colors ${
                  isActive
                    ? "text-foreground border-b border-foreground pb-1"
                    : "text-muted-foreground"
                }`}
                data-testid={`filter-${cat.toLowerCase().replace(/ /g, '-')}`}
              >
                {cat}
              </a>
            );
          })}
        </div>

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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 gap-y-12">
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32">
            <p className="font-display text-2xl text-muted-foreground mb-2">No fragrances found</p>
            <p className="text-sm text-muted-foreground font-light">Try a different category</p>
          </div>
        )}
      </div>
    </div>
  );
}
