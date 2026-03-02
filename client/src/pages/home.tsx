import { Link } from "wouter";
import { motion } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@shared/schema";

export default function Home() {
  const { data: featured } = useQuery<Product[]>({
    queryKey: ["/api/products?featured=true"],
  });

  return (
    <div>
      <section className="relative h-screen flex items-center justify-center overflow-hidden" data-testid="hero-section">
        <img
          src="/images/hero-bg.png"
          alt="LIORZA Luxury Fragrances"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          className="relative z-10 text-center px-6"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3, duration: 1 }}
            className="text-white/50 text-xs tracking-luxe uppercase mb-8"
          >
            The Art of Fragrance
          </motion.p>

          <h1 className="font-display text-6xl md:text-8xl lg:text-9xl text-white tracking-luxe font-normal mb-8">
            LIORZA
          </h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 1 }}
            className="text-white/60 text-base md:text-lg font-light max-w-md mx-auto mb-12 leading-relaxed"
          >
            Exquisite fragrances crafted for those who seek the extraordinary
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.9, duration: 0.8 }}
          >
            <Link href="/collection">
              <Button
                variant="outline"
                className="border-white/30 text-white bg-transparent text-sm tracking-wider px-10 py-6 rounded-none"
                data-testid="button-explore"
              >
                Explore Collection
                <ArrowRight className="w-4 h-4 ml-3" />
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.08 }}
          transition={{ delay: 1.2, duration: 2 }}
          className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white to-transparent"
        />
      </section>

      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto" data-testid="featured-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">Curated Selection</p>
          <h2 className="font-display text-4xl md:text-5xl">Featured Fragrances</h2>
        </motion.div>

        {featured && featured.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 gap-y-12">
            {featured.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <p className="text-muted-foreground font-light">Loading fragrances...</p>
          </div>
        )}

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-20"
        >
          <Link href="/collection">
            <Button variant="outline" className="rounded-none text-sm tracking-wider px-10 py-6" data-testid="button-view-all">
              View All Fragrances
              <ArrowRight className="w-4 h-4 ml-3" />
            </Button>
          </Link>
        </motion.div>
      </section>

      <section className="py-32 bg-muted/30" data-testid="philosophy-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">Our Philosophy</p>
              <h2 className="font-display text-4xl md:text-5xl mb-8">The Pursuit of Perfection</h2>
              <p className="text-muted-foreground font-light leading-relaxed mb-6">
                Each LIORZA fragrance is a masterwork of olfactory art, blending the rarest ingredients
                sourced from the world's most prestigious gardens and distilleries.
              </p>
              <p className="text-muted-foreground font-light leading-relaxed">
                Our master perfumers spend years refining each composition, ensuring that every note
                unfolds with precision, beauty, and an unmistakable sense of luxury.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="aspect-square overflow-hidden"
            >
              <img
                src="/images/noir-absolu.png"
                alt="LIORZA Craftsmanship"
                className="w-full h-full object-cover"
              />
            </motion.div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6 lg:px-12 max-w-7xl mx-auto" data-testid="categories-section">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">Discover</p>
          <h2 className="font-display text-4xl md:text-5xl">Our Collections</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            { name: "Eau de Parfum", desc: "Intense, long-lasting luxury" },
            { name: "Parfum", desc: "The purest expression of scent" },
            { name: "Eau de Toilette", desc: "Light, everyday elegance" },
          ].map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
            >
              <Link href={`/collection?category=${encodeURIComponent(cat.name)}`}>
                <div className="group cursor-pointer bg-muted/20 p-12 text-center transition-colors" data-testid={`card-category-${i}`}>
                  <h3 className="font-display text-xl mb-3">{cat.name}</h3>
                  <p className="text-sm text-muted-foreground font-light">{cat.desc}</p>
                  <div className="mt-6 h-px w-12 bg-foreground/20 mx-auto group-hover:w-24 transition-all duration-500" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
