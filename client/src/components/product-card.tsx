import { Link } from "wouter";
import { motion } from "framer-motion";
import type { Product } from "@shared/schema";

const imageMap: Record<string, string> = {
  "noir-absolu": "/images/noir-absolu.png",
  "fleur-eternelle": "/images/fleur-eternelle.png",
  "bois-sacre": "/images/bois-sacre.png",
  "soleil-dor": "/images/soleil-dor.png",
  "velours-rouge": "/images/velours-rouge.png",
  "aether": "/images/aether.png",
};

export function ProductCard({ product, index = 0 }: { product: Product; index?: number }) {
  const price = parseFloat(product.price);
  const discount = product.discountPercentage || 0;
  const finalPrice = price * (1 - discount / 100);
  const imgSrc = imageMap[product.slug] || product.mainImage;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      data-testid={`card-product-${product.id}`}
    >
      <Link href={`/product/${product.slug}`}>
        <div className="group cursor-pointer">
          <div className="aspect-[3/4] bg-muted/20 relative overflow-hidden mb-6">
            {imgSrc ? (
              <img
                src={imgSrc}
                alt={product.name}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                loading="lazy"
              />
            ) : (
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-display text-4xl text-muted-foreground/20 italic">
                  {product.name.charAt(0)}
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/10" />
            {discount > 0 && (
              <div className="absolute top-4 left-4">
                <span className="text-xs tracking-wider uppercase bg-foreground text-background px-3 py-1.5" data-testid={`badge-discount-${product.id}`}>
                  -{discount}%
                </span>
              </div>
            )}
            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-foreground transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </div>

          <div className="space-y-2">
            <p className="text-xs tracking-wider text-muted-foreground uppercase" data-testid={`text-category-${product.id}`}>
              {product.category} {product.volume && `— ${product.volume}`}
            </p>
            <h3 className="font-display text-lg" data-testid={`text-name-${product.id}`}>
              {product.name}
            </h3>
            <div className="flex items-center gap-3" data-testid={`text-price-${product.id}`}>
              {discount > 0 ? (
                <>
                  <span className="text-sm font-light">${finalPrice.toFixed(2)}</span>
                  <span className="text-sm text-muted-foreground line-through font-light">
                    ${price.toFixed(2)}
                  </span>
                </>
              ) : (
                <span className="text-sm font-light">${price.toFixed(2)}</span>
              )}
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
