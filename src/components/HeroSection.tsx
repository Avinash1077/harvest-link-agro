import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import heroImage from "@/assets/hero-farm.jpg";
import cloudImg from "@/assets/clouds.png";

const floatAnimation = (i: number) => ({
  y: [0, -6, 0, 4, 0],
  x: [0, 3, -2, 1, 0],
  rotate: [0, 1.5, -1, 0.5, 0],
  transition: {
    duration: 4 + i * 0.5,
    ease: "easeInOut" as const,
    repeat: Infinity,
    delay: i * 0.3,
  },
});

const wordVariants = {
  hidden: { opacity: 0, y: 40, x: -20, filter: "blur(8px)" },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    x: 0,
    filter: "blur(0px)",
    transition: {
      delay: 0.3 + i * 0.12,
      duration: 0.8,
      type: "spring" as const,
      stiffness: 80,
      damping: 14,
    },
  }),
};

const HeroSection = () => {
  const { t } = useLanguage();

  const titleWords = t.hero.title.split(" ");

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Wind-swaying background */}
      <motion.img
        src={heroImage}
        alt="Paddy fields swaying in wind"
        animate={{
          scale: [1.05, 1.08, 1.05, 1.07, 1.05],
          x: [0, -8, 4, -6, 0],
          y: [0, 2, -2, 1, 0],
          rotate: [0, 0.3, -0.2, 0.15, 0],
        }}
        transition={{ duration: 8, ease: "easeInOut", repeat: Infinity }}
        className="absolute inset-0 w-full h-full object-cover"
      />
      {/* Floating clouds */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        {[
          { top: "4%", size: 140, opacity: 0.9, duration: 38, delay: 0 },
          { top: "10%", size: 110, opacity: 0.85, duration: 52, delay: -12 },
          { top: "6%", size: 170, opacity: 0.8, duration: 44, delay: -22 },
          { top: "16%", size: 100, opacity: 0.75, duration: 58, delay: -32 },
          { top: "2%", size: 130, opacity: 0.85, duration: 48, delay: -8 },
        ].map((cloud, i) => (
          <motion.div
            key={i}
            initial={{ x: "-20%" }}
            animate={{ x: "120vw" }}
            transition={{
              duration: cloud.duration,
              ease: "linear",
              repeat: Infinity,
              delay: cloud.delay,
            }}
            style={{ top: cloud.top, position: "absolute" }}
          >
            <Cloud
              size={cloud.size}
              className="drop-shadow-[0_4px_12px_rgba(255,255,255,0.6)]"
              style={{ opacity: cloud.opacity, color: "white" }}
              fill="white"
              strokeWidth={1.5}
              stroke="rgba(255,255,255,0.9)"
            />
          </motion.div>
        ))}
      </div>
      <div className="hero-overlay absolute inset-0 z-[2]" />

      <div className="relative z-10 text-center px-4 max-w-3xl" style={{ perspective: 600 }}>
        {/* Animated word-by-word title */}
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold text-primary-foreground leading-tight mb-6 flex flex-wrap justify-center gap-x-3 md:gap-x-4">
          {titleWords.map((word, i) => (
            <motion.span
              key={i}
              custom={i}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
              className="inline-block"
            >
              <motion.span
                className="inline-block"
                animate={floatAnimation(i)}
              >
                {word}
              </motion.span>
            </motion.span>
          ))}
        </h1>

        {/* Subtitle with fade-up */}
        <motion.p
          initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 1 }}
          className="text-lg md:text-xl text-primary-foreground/80 mb-8 max-w-xl mx-auto"
        >
          {t.hero.subtitle}
        </motion.p>

        {/* Bouncy CTA button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.4, type: "spring", stiffness: 200, damping: 10 }}
          whileHover={{ scale: 1.08, boxShadow: "0 20px 40px -10px hsl(var(--primary) / 0.4)" }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById("marketplace")?.scrollIntoView({ behavior: "smooth" })}
          className="px-8 py-4 rounded-full bg-primary text-primary-foreground font-semibold text-lg transition-colors shadow-lg"
        >
          {t.hero.cta}
        </motion.button>
      </div>
    </section>
  );
};

export default HeroSection;
