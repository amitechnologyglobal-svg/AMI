import { Link } from "wouter";
import { motion, useScroll, useTransform } from "framer-motion";
import { useQuery } from "@tanstack/react-query";
import { ArrowRight, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ProductCard } from "@/components/product-card";
import type { Product } from "@shared/schema";
import { useRef } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.25, 0.46, 0.45, 0.94] },
  }),
};

export default function Home() {
  const { data: allProducts } = useQuery<Product[]>({
    queryKey: ["/api/products"],
  });

  const womenProducts = allProducts?.filter((p) => p.gender === "women") || [];
  const menProducts = allProducts?.filter((p) => p.gender === "men") || [];

  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <div className="overflow-hidden">
      <section ref={heroRef} className="relative h-screen flex items-center justify-center" data-testid="hero-section">
        <motion.div style={{ scale: heroScale }} className="absolute inset-0">
          <img
            src="/images/hero-bg.png"
            alt="LIORZA Luxury Fragrances"
            className="w-full h-full object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-gradient-to-b from-white/20 via-white/10 to-white/40" />

        <motion.div
          style={{ opacity: heroOpacity }}
          className="relative z-10 text-center px-6 max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="flex items-center justify-center gap-6 mb-10"
          >
            <div className="h-px w-16 bg-black/20" />
            <span className="text-black/50 text-[10px] tracking-[0.4em] uppercase">Maison de Parfum</span>
            <div className="h-px w-16 bg-black/20" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="font-display text-7xl md:text-8xl lg:text-[10rem] text-black/85 tracking-luxe font-normal leading-[0.85] mb-8"
            style={{ textShadow: "0 2px 40px rgba(255,255,255,0.5)" }}
          >
            LIORZA
          </motion.h1>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-black/50 text-sm md:text-base font-light max-w-lg mx-auto mb-14 leading-relaxed tracking-wide"
          >
            Where artistry meets essence. Fragrances sculpted for the extraordinary.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/collection?gender=women">
              <Button
                variant="outline"
                className="border-black/20 text-black/80 bg-white/40 backdrop-blur-sm text-xs tracking-[0.2em] uppercase px-10 py-6 rounded-none hover:bg-black hover:text-white hover:border-black transition-all duration-500 min-w-[200px]"
                data-testid="button-shop-women"
              >
                Shop Women
              </Button>
            </Link>
            <Link href="/collection?gender=men">
              <Button
                variant="outline"
                className="border-black/20 text-black/80 bg-white/40 backdrop-blur-sm text-xs tracking-[0.2em] uppercase px-10 py-6 rounded-none hover:bg-black hover:text-white hover:border-black transition-all duration-500 min-w-[200px]"
                data-testid="button-shop-men"
              >
                Shop Men
              </Button>
            </Link>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-black/25 text-[10px] tracking-[0.3em] uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-px h-8 bg-gradient-to-b from-black/30 to-transparent"
          />
        </motion.div>
      </section>

      <section className="py-32 lg:py-40 bg-[#faf9f7]" data-testid="women-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center mb-20"
          >
            <motion.div custom={0} variants={fadeUp}>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-[#c9a96e]/40" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Pour Elle</span>
              </div>
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mb-8 leading-[1.05]">
                The Women's
                <br />
                <span className="italic">Collection</span>
              </h2>
              <p className="text-muted-foreground font-light leading-relaxed max-w-md mb-10">
                Sculptural glass artistry meets the soul of femininity. Each bottle is a unique
                objet d'art — flowing forms, embedded florals, and hand-finished details
                that transform fragrance into wearable sculpture.
              </p>
              <Link href="/collection?gender=women">
                <span className="inline-flex items-center gap-3 text-sm tracking-wider group cursor-pointer" data-testid="link-women-collection">
                  <span className="border-b border-foreground/30 pb-1 group-hover:border-foreground transition-colors">Explore Women's</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>

            <motion.div custom={1} variants={fadeUp} className="relative">
              <div className="grid grid-cols-2 gap-6">
                {womenProducts.slice(0, 2).map((product, i) => (
                  <Link key={product.id} href={`/product/${product.slug}`}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.4 }}
                      className={`cursor-pointer ${i === 1 ? "mt-12" : ""}`}
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-white mb-4 shadow-sm">
                        <img
                          src={`/images/${product.slug}.png`}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <p className="font-display text-sm" data-testid={`text-women-product-${product.id}`}>{product.name}</p>
                      <p className="text-xs text-muted-foreground mt-1">${parseFloat(product.price).toFixed(0)}</p>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="relative py-32 lg:py-40 bg-[#1c1c1c] text-white" data-testid="men-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
          >
            <motion.div custom={0} variants={fadeUp} className="order-2 lg:order-1 relative">
              <div className="grid grid-cols-2 gap-6">
                {menProducts.slice(0, 2).map((product, i) => (
                  <Link key={product.id} href={`/product/${product.slug}`}>
                    <motion.div
                      whileHover={{ y: -8 }}
                      transition={{ duration: 0.4 }}
                      className={`cursor-pointer ${i === 1 ? "mt-12" : ""}`}
                    >
                      <div className="aspect-[3/4] overflow-hidden bg-white/5 mb-4">
                        <img
                          src={`/images/${product.slug}.png`}
                          alt={product.name}
                          className="w-full h-full object-cover transition-transform duration-700 hover:scale-105"
                          loading="lazy"
                        />
                      </div>
                      <p className="font-display text-sm text-white" data-testid={`text-men-product-${product.id}`}>{product.name}</p>
                      <p className="text-xs text-white/50 mt-1">${parseFloat(product.price).toFixed(0)}</p>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div custom={1} variants={fadeUp} className="order-1 lg:order-2">
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-[#c9a96e]/40" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Pour Lui</span>
              </div>
              <h2 className="font-display text-5xl md:text-6xl lg:text-7xl mb-8 leading-[1.05]">
                The Men's
                <br />
                <span className="italic">Collection</span>
              </h2>
              <p className="text-white/50 font-light leading-relaxed max-w-md mb-10">
                Bold. Unapologetic. Crafted from the rarest woods, smoky incense, and
                raw leather. These are fragrances that leave a mark — designed for men
                who write their own rules.
              </p>
              <Link href="/collection?gender=men">
                <span className="inline-flex items-center gap-3 text-sm tracking-wider group cursor-pointer text-white" data-testid="link-men-collection">
                  <span className="border-b border-white/30 pb-1 group-hover:border-white transition-colors">Explore Men's</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 lg:py-40 bg-white" data-testid="categories-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div custom={0} variants={fadeUp}>
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">By Concentration</span>
            </motion.div>
            <motion.h2 custom={1} variants={fadeUp} className="font-display text-4xl md:text-6xl mt-4">
              Find Your <span className="italic">Intensity</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-[#e8e4de]">
            {[
              { name: "Eau de Parfum", desc: "Intense, long-lasting luxury. 15-20% concentration for a scent that stays with you from dawn to dusk.", intensity: "15-20%" },
              { name: "Parfum", desc: "The purest expression. 20-30% concentration — the ultimate in luxury and longevity.", intensity: "20-30%" },
              { name: "Eau de Toilette", desc: "Light, refreshing elegance. 5-15% concentration — perfect for everyday sophistication.", intensity: "5-15%" },
            ].map((cat, i) => (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
              >
                <Link href={`/collection?category=${encodeURIComponent(cat.name)}`}>
                  <div className="group cursor-pointer bg-white p-10 md:p-14 text-center transition-all duration-500 hover:bg-[#1c1c1c] hover:text-white" data-testid={`card-category-${i}`}>
                    <span className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase">{cat.intensity}</span>
                    <h3 className="font-display text-2xl md:text-3xl mt-4 mb-6">{cat.name}</h3>
                    <p className="text-sm text-muted-foreground font-light leading-relaxed group-hover:text-white/60 transition-colors max-w-xs mx-auto">{cat.desc}</p>
                    <div className="mt-8 flex items-center justify-center gap-2 text-xs tracking-wider opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <span>Discover</span>
                      <ArrowRight className="w-3 h-3" />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="relative py-32 lg:py-40 bg-[#faf9f7]" data-testid="philosophy-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center"
          >
            <motion.div custom={0} variants={fadeUp} className="relative aspect-[4/5] overflow-hidden shadow-lg">
              <img
                src="/images/fleur-eternelle.png"
                alt="LIORZA Craftsmanship"
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div custom={1} variants={fadeUp}>
              <div className="flex items-center gap-4 mb-6">
                <div className="h-px w-12 bg-[#c9a96e]/40" />
                <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Our Philosophy</span>
              </div>
              <h2 className="font-display text-4xl md:text-5xl lg:text-6xl mb-8 leading-[1.1]">
                The Pursuit of
                <br />
                <span className="italic">Perfection</span>
              </h2>
              <div className="space-y-6 text-muted-foreground font-light leading-relaxed">
                <p>
                  Each LIORZA fragrance is a masterwork of olfactory art, blending the rarest ingredients
                  sourced from the world's most prestigious gardens and distilleries.
                </p>
                <p>
                  Our master perfumers spend years refining each composition, ensuring that every note
                  unfolds with precision, beauty, and an unmistakable sense of luxury.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-8 mt-12 pt-12 border-t border-[#e8e4de]">
                <div>
                  <p className="font-display text-3xl">50+</p>
                  <p className="text-xs text-muted-foreground mt-2 tracking-wider uppercase">Rare Ingredients</p>
                </div>
                <div>
                  <p className="font-display text-3xl">3</p>
                  <p className="text-xs text-muted-foreground mt-2 tracking-wider uppercase">Ateliers</p>
                </div>
                <div>
                  <p className="font-display text-3xl">12</p>
                  <p className="text-xs text-muted-foreground mt-2 tracking-wider uppercase">Master Noses</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="py-32 lg:py-40 bg-white" data-testid="ateliers-section">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <motion.div custom={0} variants={fadeUp}>
              <span className="text-[10px] tracking-[0.4em] uppercase text-[#c9a96e]">Our Ateliers</span>
            </motion.div>
            <motion.h2 custom={1} variants={fadeUp} className="font-display text-4xl md:text-6xl mt-4">
              Three Cities, One <span className="italic">Vision</span>
            </motion.h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-8">
            {[
              {
                city: "Paris",
                country: "France",
                role: "Creative Atelier",
                desc: "The heart of our creation. Where our master perfumers compose each fragrance in the grand tradition of French haute parfumerie.",
              },
              {
                city: "Beirut",
                country: "Lebanon",
                role: "Heritage & Inspiration",
                desc: "Where ancient aromatic traditions of the Levant — cedar, frankincense, and rose — infuse our compositions with depth and soul.",
              },
              {
                city: "Muscat",
                country: "Oman",
                role: "Rare Ingredients",
                desc: "Source of the world's finest oud and frankincense. Our direct partnerships with Omani artisans ensure unparalleled ingredient quality.",
              },
            ].map((atelier, i) => (
              <motion.div
                key={atelier.city}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.2, duration: 0.6 }}
                className="group"
                data-testid={`card-atelier-${i}`}
              >
                <div className="border-t border-[#e8e4de] pt-8 group-hover:border-[#c9a96e] transition-colors duration-500">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin className="w-3 h-3 text-[#c9a96e]" />
                    <span className="text-[10px] tracking-[0.3em] text-[#c9a96e] uppercase">{atelier.country}</span>
                  </div>
                  <h3 className="font-display text-3xl md:text-4xl mb-2">{atelier.city}</h3>
                  <p className="text-xs tracking-[0.2em] text-muted-foreground uppercase mb-6">{atelier.role}</p>
                  <p className="text-sm text-muted-foreground font-light leading-relaxed">{atelier.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 lg:py-32 bg-[#faf9f7]" data-testid="cta-section">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.h2 custom={0} variants={fadeUp} className="font-display text-4xl md:text-5xl lg:text-6xl mb-6">
              Begin Your <span className="italic">Journey</span>
            </motion.h2>
            <motion.p custom={1} variants={fadeUp} className="text-muted-foreground font-light max-w-md mx-auto mb-12">
              Discover the full LIORZA collection and find the fragrance that speaks to your soul.
            </motion.p>
            <motion.div custom={2} variants={fadeUp}>
              <Link href="/collection">
                <Button
                  className="rounded-none text-xs tracking-[0.2em] uppercase px-14 py-7 bg-[#1c1c1c] text-white hover:bg-[#333]"
                  data-testid="button-view-collection"
                >
                  View Full Collection
                  <ArrowRight className="w-4 h-4 ml-3" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
