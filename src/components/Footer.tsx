import { Sprout } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

const Footer = () => {
  const { t } = useLanguage();

  return (
    <footer className="bg-foreground text-background py-14">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-10">
          <div>
            <div className="flex items-center gap-2 font-bold text-xl mb-3">
              <Sprout className="h-6 w-6" />
              Green Harvest
            </div>
            <p className="text-sm opacity-70 leading-relaxed">{t.footer.aboutText}</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t.footer.contact}</h4>
            <div className="text-sm opacity-70 space-y-1">
              <p>📧 info@greenharvest.com</p>
              <p>📞 +91 98765 43210</p>
              <p>📍 Tamil Nadu, India</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t.footer.support}</h4>
            <div className="text-sm opacity-70 space-y-1">
              <p>FAQs</p>
              <p>Shipping Policy</p>
              <p>Returns</p>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3">{t.footer.social}</h4>
            <div className="flex gap-3 text-sm opacity-70">
              <span className="cursor-pointer hover:opacity-100 transition-opacity">Facebook</span>
              <span className="cursor-pointer hover:opacity-100 transition-opacity">Instagram</span>
              <span className="cursor-pointer hover:opacity-100 transition-opacity">Twitter</span>
            </div>
          </div>
        </div>
        <div className="border-t border-background/20 pt-6 text-center text-sm opacity-50">
          {t.footer.copyright}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
