import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import whyAcres from "@/assets/why-acres.jpg";
import whyIrrigation from "@/assets/why-irrigation.jpg";
import whySoil from "@/assets/why-soil.jpg";
import whyBulk from "@/assets/why-bulk.jpg";

const images = [whyAcres, whyIrrigation, whySoil, whyBulk];

const WhyChooseSection = () => {
  const { t } = useLanguage();

  return (
    <section className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-3xl md:text-4xl font-bold text-center mb-14">
          {t.why.title}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {t.why.cards.map((card, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border rounded-lg overflow-hidden hover:shadow-lg transition-shadow hover:-translate-y-1 duration-200"
            >
              <div className="h-36 overflow-hidden">
                <img src={images[i]} alt={card.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 text-center">
                <span className="text-4xl mb-4 block">{card.icon}</span>
                <h3 className="font-bold text-lg mb-2">{card.title}</h3>
                <p className="text-sm text-muted-foreground">{card.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseSection;
