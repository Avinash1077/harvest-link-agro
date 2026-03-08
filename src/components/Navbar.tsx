import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { ShoppingCart, Menu, X, Sprout, LogIn, LogOut, UserCircle } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCart } from "@/contexts/CartContext";
import { useAuth } from "@/contexts/AuthContext";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const Navbar = () => {
  const { lang, setLang, t } = useLanguage();
  const { totalItems } = useCart();
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  const handleSignOut = async () => {
    await signOut();
    toast.success(lang === "ta" ? "வெற்றிகரமாக வெளியேறினீர்கள்!" : "Logged out successfully!");
    navigate("/");
  };

  const scrollTo = (id: string) => {
    setMobileOpen(false);
    if (location.pathname !== "/") {
      window.location.href = `/#${id}`;
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-md border-b">
      <div className="container mx-auto flex items-center justify-between h-16 px-4">
        <Link to="/" className="flex items-center gap-2 font-bold text-xl text-primary">
          <Sprout className="h-7 w-7" />
          Green Harvest
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <button onClick={() => scrollTo("hero")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.home}</button>
          <button onClick={() => scrollTo("timeline")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.story}</button>
          <button onClick={() => scrollTo("marketplace")} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">{t.nav.marketplace}</button>
          <Link to="/cart" className="relative text-sm font-medium text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
            <ShoppingCart className="h-4 w-4" />
            {t.nav.cart}
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-3 bg-primary text-primary-foreground text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">{totalItems}</span>
            )}
          </Link>
          <div className="flex items-center border rounded-full overflow-hidden">
            <button onClick={() => setLang("en")} className={`px-3 py-1 text-xs font-semibold transition-colors ${lang === "en" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>EN</button>
            <button onClick={() => setLang("ta")} className={`px-3 py-1 text-xs font-semibold transition-colors ${lang === "ta" ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"}`}>தமிழ்</button>
          </div>
          {user ? (
            <>
              <Link to="/profile" className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <UserCircle className="h-4 w-4" />
                {lang === "ta" ? "சுயவிவரம்" : "Profile"}
              </Link>
              <button onClick={handleSignOut} className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                <LogOut className="h-4 w-4" />
                {lang === "ta" ? "வெளியேறு" : "Logout"}
              </button>
            </>
          ) : (
            <Link to="/auth" className="flex items-center gap-1 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <LogIn className="h-4 w-4" />
              {t.nav.login}
            </Link>
          )}
        </div>

        {/* Mobile toggle */}
        <button className="md:hidden" onClick={() => setMobileOpen(!mobileOpen)}>
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-card border-b p-4 flex flex-col gap-3">
          <button onClick={() => scrollTo("hero")} className="text-left py-2 font-medium">{t.nav.home}</button>
          <button onClick={() => scrollTo("timeline")} className="text-left py-2 font-medium">{t.nav.story}</button>
          <button onClick={() => scrollTo("marketplace")} className="text-left py-2 font-medium">{t.nav.marketplace}</button>
          <Link to="/cart" onClick={() => setMobileOpen(false)} className="py-2 font-medium flex items-center gap-2">
            <ShoppingCart className="h-4 w-4" /> {t.nav.cart} {totalItems > 0 && `(${totalItems})`}
          </Link>
          <div className="flex items-center gap-2 pt-2">
            <button onClick={() => setLang("en")} className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${lang === "en" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>EN</button>
            <button onClick={() => setLang("ta")} className={`px-3 py-1 text-xs font-semibold rounded-full transition-colors ${lang === "ta" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>தமிழ்</button>
          </div>
          {user ? (
            <>
              <Link to="/profile" onClick={() => setMobileOpen(false)} className="py-2 font-medium flex items-center gap-2">
                <UserCircle className="h-4 w-4" /> {lang === "ta" ? "சுயவிவரம்" : "Profile"}
              </Link>
              <button onClick={() => { setMobileOpen(false); handleSignOut(); }} className="py-2 font-medium flex items-center gap-2 text-destructive">
                <LogOut className="h-4 w-4" /> {lang === "ta" ? "வெளியேறு" : "Logout"}
              </button>
            </>
          ) : (
            <Link to="/auth" onClick={() => setMobileOpen(false)} className="py-2 font-medium flex items-center gap-2">
              <LogIn className="h-4 w-4" /> {t.nav.login}
            </Link>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
