import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { ShoppingCart, Zap, X } from "lucide-react";
import { toast } from "sonner";
import basmatiImg from "@/assets/basmati-paddy.jpg";
import ir64Img from "@/assets/ir64-paddy.jpg";
import sonaImg from "@/assets/sona-masuri-paddy.jpg";
import blackImg from "@/assets/black-paddy.jpg";
import brownImg from "@/assets/brown-paddy.jpg";
import upiQrImg from "@/assets/upi-qr.jpeg";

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
  const [showQr, setShowQr] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<typeof products[0] | null>(null);

  const handleAdd = (p: typeof products[0]) => {
    addItem({ id: p.id, name: lang === "ta" ? p.nameTa : p.name, price: p.price, grade: p.grade });
    toast.success(lang === "ta" ? "கூடையில் சேர்க்கப்பட்டது!" : "Added to cart!");
  };

  const handleBuyNow = (p: typeof products[0]) => {
    setSelectedProduct(p);
    setShowQr(true);
  };

  return (
    <>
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

      {/* UPI QR Code Modal */}
      <AnimatePresence>
        {showQr && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
            onClick={() => setShowQr(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200, damping: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative bg-card rounded-2xl shadow-2xl overflow-hidden max-w-sm w-full"
            >
              <button
                onClick={() => setShowQr(false)}
                className="absolute top-3 right-3 z-10 p-2 rounded-full bg-background/80 hover:bg-background transition-colors"
              >
                <X className="h-5 w-5" />
              </button>

              {selectedProduct && (
                <div className="p-4 border-b bg-muted/50 text-center">
                  <p className="font-semibold text-lg">
                    {lang === "ta" ? selectedProduct.nameTa : selectedProduct.name}
                  </p>
                  <p className="text-primary font-bold text-xl">₹{selectedProduct.price} / {lang === "ta" ? "குவிண்டால்" : "Quintal"}</p>
                </div>
              )}

              <div className="p-4">
                <img
                  src={upiQrImg}
                  alt="UPI QR Code - Scan to pay"
                  className="w-full rounded-lg"
                />
              </div>

              <div className="p-4 pt-0 text-center">
                <p className="text-sm text-muted-foreground">
                  {lang === "ta" ? "QR குறியீட்டை ஸ்கேன் செய்து பணம் செலுத்தவும்" : "Scan QR code to complete payment"}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MarketplaceSection;
