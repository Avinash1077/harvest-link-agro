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

        {/* Horizontal stepper */}
        <div className="relative flex flex-col md:flex-row items-start md:items-center justify-between gap-8 md:gap-0 max-w-5xl mx-auto">
          {/* Connector line (desktop) */}
          <div className="hidden md:block absolute top-6 left-[calc(12.5%)] right-[calc(12.5%)] h-0.5 bg-primary/20" />

          {t.timeline.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="flex md:flex-col items-start md:items-center gap-4 md:gap-3 flex-1 text-left md:text-center relative"
            >
              <div className="flex-shrink-0 z-10 w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xl font-bold shadow-lg">
                {icons[i]}
              </div>
              <div className="md:px-2">
                <h3 className="font-bold text-lg mb-1 text-primary">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
