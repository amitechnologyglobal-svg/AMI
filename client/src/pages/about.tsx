import { motion } from "framer-motion";
import { useI18n } from "@/lib/i18n";

export default function About() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-4xl mx-auto px-6 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-20"
        >
          <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-4">{t("about", "ourStory")}</p>
          <h1 className="font-display text-5xl md:text-6xl" data-testid="text-about-title">{t("about", "title")}</h1>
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
              <h2 className="font-display text-2xl mb-6">{t("about", "heritage")}</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                {t("philosophy", "p1")}
              </p>
            </div>
            <div>
              <h2 className="font-display text-2xl mb-6">{t("about", "craftsmanship")}</h2>
              <p className="text-muted-foreground font-light leading-relaxed">
                {t("philosophy", "p2")}
              </p>
            </div>
          </div>

          <div className="border-t border-border pt-16 mt-16">
            <div className="grid grid-cols-3 gap-8 text-center">
              {[
                { num: "47", label: t("about", "compositions") },
                { num: "12", label: t("about", "perfumers") },
                { num: "30+", label: t("about", "countries") },
              ].map((stat, i) => (
                <motion.div
                  key={i}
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
            <h2 className="font-display text-2xl mb-6 text-center">{t("about", "promise")}</h2>
            <p className="text-muted-foreground font-light leading-relaxed text-center max-w-2xl mx-auto">
              {t("cta", "desc")}
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
