import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";

const icons = ["🚜", "🌾", "💧", "🌿"];

const TimelineSection = () => {
  const { t } = useLanguage();

  return (
    <section id="timeline" className="py-20 md:py-28 bg-muted overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.h2
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-3xl md:text-4xl font-bold text-center mb-16 max-w-2xl mx-auto"
        >
          {t.timeline.title}
        </motion.h2>

        <div className="relative flex flex-col md:flex-row items-start md:items-start justify-between gap-10 md:gap-0 max-w-5xl mx-auto">
          {/* Animated connector line (desktop) */}
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeInOut", delay: 0.3 }}
            className="hidden md:block absolute top-6 left-[12.5%] right-[12.5%] h-0.5 bg-primary/20 origin-left"
          />

          {t.timeline.steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40, scale: 0.8 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.2 + i * 0.2,
                duration: 0.5,
                type: "spring",
                stiffness: 120,
                damping: 12,
              }}
              className="flex md:flex-col items-start md:items-center gap-4 md:gap-3 flex-1 text-left md:text-center relative group"
            >
              <motion.div
                whileHover={{ scale: 1.2, rotate: 10 }}
                whileTap={{ scale: 0.95 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="flex-shrink-0 z-10 w-14 h-14 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-2xl font-bold shadow-lg cursor-pointer"
              >
                {icons[i]}
              </motion.div>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.2, duration: 0.4 }}
                className="md:px-2"
              >
                <h3 className="font-bold text-lg mb-1 text-primary">{step.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed max-w-[200px]">{step.desc}</p>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
