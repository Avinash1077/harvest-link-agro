import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = ["🚜", "🌾", "💧", "🌿"];

const TimelineSection = () => {
  const { t } = useLanguage();

  return (
    <section id="timeline" className="py-20 md:py-28 bg-muted">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 max-w-2xl mx-auto"
        >
          {t.timeline.title}
        </motion.h2>

        <div className="relative max-w-2xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />

          {t.timeline.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className={`relative flex items-start gap-4 mb-12 md:mb-16 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"} md:text-${i % 2 === 0 ? "right" : "left"}`}
            >
              <div className="flex-shrink-0 z-10 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold shadow-lg md:absolute md:left-1/2 md:-translate-x-1/2">
                {icons[i]}
              </div>
              <div className={`bg-card rounded-lg p-5 shadow-sm border flex-1 ${i % 2 === 0 ? "md:mr-auto md:pr-10" : "md:ml-auto md:pl-10"} md:w-[calc(50%-2rem)]`}>
                <h3 className="font-bold text-lg mb-2 text-primary">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
