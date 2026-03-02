import { motion } from "framer-motion";

export default function About() {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">Our Story</p>
          <h1 className="font-display text-5xl md:text-6xl" data-testid="text-about-title">The House of LIORZA</h1>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="space-y-12"
        >
          <div className="aspect-[2/1] relative overflow-hidden mb-16">
            <img
              src="/images/hero-bg.png"
              alt="The House of LIORZA"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="font-display text-6xl md:text-8xl text-white/90 tracking-luxe">LIORZA</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div>
              <h2 className="font-display text-2xl mb-6">Heritage</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Founded on the principle that fragrance is the most intimate form of self-expression,
                LIORZA represents the pinnacle of perfumery artistry. Our master perfumers draw
                from centuries of tradition while pushing the boundaries of olfactory innovation.
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl mb-6">Craftsmanship</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                Every LIORZA fragrance undergoes a meticulous creation process spanning months,
                sometimes years. We source only the finest natural ingredients from the world's
                most prestigious gardens, ensuring each composition is a masterwork of balance and beauty.
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-16 mt-16">
            <div className="grid grid-cols-3 gap-8 text-center">
              {[
                { num: "47", label: "Unique Compositions" },
                { num: "12", label: "Master Perfumers" },
                { num: "30+", label: "Countries Served" },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.15 }}
                >
                  <p className="font-display text-4xl md:text-5xl mb-2">{stat.num}</p>
                  <p className="text-xs tracking-wider text-muted-foreground uppercase">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="border-t border-border pt-16">
            <h2 className="font-display text-2xl mb-6 text-center">Our Promise</h2>
            <p className="text-muted-foreground font-light leading-relaxed text-center max-w-2xl mx-auto">
              We believe luxury should be an experience, not merely a purchase. From the moment
              you encounter a LIORZA fragrance to the last lingering note on your skin, every
              detail is crafted to inspire, captivate, and endure. This is not just perfume —
              this is the art of being unforgettable.
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
