import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, Zap } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";
import basmatiImg from "@/assets/basmati-paddy.jpg";
import ir64Img from "@/assets/ir64-paddy.jpg";
import sonaImg from "@/assets/sona-masuri-paddy.jpg";
import blackImg from "@/assets/black-paddy.jpg";
import brownImg from "@/assets/brown-paddy.jpg";

const products = [
  { id: "basmati", name: "Basmati Paddy", nameTa: "பாஸ்மதி நெல்", grade: "A+", available: "50 Tons", availableTa: "50 டன்", price: 2500, image: basmatiImg },
  { id: "ir64", name: "IR-64 Paddy", nameTa: "IR-64 நெல்", grade: "A", available: "80 Tons", availableTa: "80 டன்", price: 1800, image: ir64Img },
  { id: "sona", name: "Sona Masuri Paddy", nameTa: "சோனா மசூரி நெல்", grade: "A+", available: "70 Tons", availableTa: "70 டன்", price: 2200, image: sonaImg },
  { id: "black", name: "Black Paddy", nameTa: "கருப்பு நெல்", grade: "A", available: "30 Tons", availableTa: "30 டன்", price: 3000, image: blackImg },
  { id: "brown", name: "Brown Paddy", nameTa: "பிரவுன் நெல்", grade: "A+", available: "40 Tons", availableTa: "40 டன்", price: 2800, image: brownImg },
];

const MarketplaceSection = () => {
  const { t, lang } = useLanguage();
  const { addItem } = useCart();
  const navigate = useNavigate();

  const handleAdd = (p: typeof products[0]) => {
    addItem({ id: p.id, name: lang === "ta" ? p.nameTa : p.name, price: p.price, grade: p.grade });
    toast.success(lang === "ta" ? "கூடையில் சேர்க்கப்பட்டது!" : "Added to cart!");
  };

  const handleBuyNow = (p: typeof products[0]) => {
    addItem({ id: p.id, name: lang === "ta" ? p.nameTa : p.name, price: p.price, grade: p.grade });
    navigate("/cart");
  };

  return (
    <section id="marketplace" className="py-20 md:py-28">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-14">
          <h2 className="text-3xl md:text-4xl font-bold mb-3">{t.market.title}</h2>
          <p className="text-muted-foreground">{t.market.subtitle}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {products.map((p, i) => (
            <motion.div
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -8, transition: { duration: 0.2 } }}
              className="bg-card border rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-shadow"
            >
              <div className="h-48 overflow-hidden">
                <img src={p.image} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg mb-3">{lang === "ta" ? p.nameTa : p.name}</h3>
                <div className="space-y-1 text-sm text-muted-foreground mb-4">
                  <p>{t.market.grade}: <span className="font-semibold text-foreground">{p.grade}</span></p>
                  <p>{t.market.available}: <span className="font-semibold text-foreground">{lang === "ta" ? p.availableTa : p.available}</span></p>
                </div>
                <p className="text-2xl font-bold text-primary mb-4">₹{p.price} <span className="text-sm font-normal text-muted-foreground">/ {lang === "ta" ? "குவிண்டால்" : "Quintal"}</span></p>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleAdd(p)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors"
                  >
                    <ShoppingCart className="h-4 w-4" />
                    {t.market.addToCart}
                  </button>
                  <button
                    onClick={() => handleBuyNow(p)}
                    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-accent text-accent-foreground font-semibold hover:bg-accent/80 transition-colors border border-border"
                  >
                    <Zap className="h-4 w-4" />
                    {t.market.buyNow}
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default MarketplaceSection;
