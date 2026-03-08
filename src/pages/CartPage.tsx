import { useCart } from "@/contexts/CartContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Trash2, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const CartPage = () => {
  const { items, removeItem, totalPrice } = useCart();
  const { t } = useLanguage();

  return (
    <>
      <Navbar />
      <main className="min-h-screen pt-24 pb-16">
        <div className="container mx-auto px-4 max-w-3xl">
          <h1 className="text-3xl font-bold mb-8">{t.cart.title}</h1>

          {items.length === 0 ? (
            <div className="text-center py-20">
              <ShoppingCart className="h-16 w-16 mx-auto text-muted-foreground/30 mb-4" />
              <p className="text-muted-foreground mb-6">{t.cart.empty}</p>
              <Link to="/" className="px-6 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors">
                ← {t.nav.marketplace}
              </Link>
            </div>
          ) : (
            <>
              <div className="space-y-4 mb-8">
                {items.map((item) => (
                  <div key={item.id} className="flex items-center justify-between bg-card border rounded-lg p-4">
                    <div>
                      <h3 className="font-semibold">{item.name}</h3>
                      <p className="text-sm text-muted-foreground">{t.market.grade}: {item.grade} · x{item.quantity} {t.cart.quintal}</p>
                    </div>
                    <div className="flex items-center gap-4">
                      <span className="font-bold text-primary">₹{item.price * item.quantity}</span>
                      <button onClick={() => removeItem(item.id)} className="text-destructive hover:text-destructive/80 transition-colors">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex items-center justify-between bg-card border rounded-lg p-6">
                <span className="text-lg font-semibold">{t.cart.total}</span>
                <span className="text-2xl font-bold text-primary">₹{totalPrice}</span>
              </div>
              <button className="w-full mt-4 py-4 rounded-lg bg-primary text-primary-foreground font-semibold text-lg hover:bg-primary/90 transition-colors">
                {t.cart.checkout}
              </button>
            </>
          )}
        </div>
      </main>
      <Footer />
    </>
  );
};

export default CartPage;
