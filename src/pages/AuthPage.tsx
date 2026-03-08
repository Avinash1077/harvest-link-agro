import { useState } from "react";
import Navbar from "@/components/Navbar";
import { useNavigate } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useLanguage } from "@/contexts/LanguageContext";
import { Sprout, Mail, Lock, User, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";
import { Link } from "react-router-dom";

const AuthPage = () => {
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(true);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        toast.success(lang === "ta" ? "வெற்றிகரமாக உள்நுழைந்தீர்கள்!" : "Logged in successfully!");
        navigate("/");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            data: { full_name: fullName },
            emailRedirectTo: window.location.origin,
          },
        });
        if (error) throw error;
        toast.success(
          lang === "ta"
            ? "கணக்கு உருவாக்கப்பட்டது! மின்னஞ்சலை சரிபார்க்கவும்."
            : "Account created! Please check your email to verify."
        );
      }
    } catch (error: any) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
    <Navbar />
    <div className="min-h-screen bg-background flex items-center justify-center px-4 pt-20">
      <div className="w-full max-w-md">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          {lang === "ta" ? "முகப்புக்கு திரும்பு" : "Back to Home"}
        </Link>

        <div className="bg-card border rounded-2xl p-8 shadow-lg">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Sprout className="h-8 w-8 text-primary" />
            <span className="text-2xl font-bold text-primary">Green Harvest</span>
          </div>

          <h1 className="text-xl font-bold text-center mb-1">
            {isLogin
              ? lang === "ta" ? "உள்நுழைவு" : "Welcome Back"
              : lang === "ta" ? "கணக்கு உருவாக்கு" : "Create Account"}
          </h1>
          <p className="text-sm text-muted-foreground text-center mb-6">
            {isLogin
              ? lang === "ta" ? "உங்கள் கணக்கில் உள்நுழையவும்" : "Sign in to your account"
              : lang === "ta" ? "புதிய கணக்கை உருவாக்கவும்" : "Sign up to get started"}
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            {!isLogin && (
              <div className="space-y-2">
                <Label htmlFor="fullName">{lang === "ta" ? "முழு பெயர்" : "Full Name"}</Label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    id="fullName"
                    type="text"
                    placeholder={lang === "ta" ? "உங்கள் பெயர்" : "Your name"}
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="pl-10"
                    required
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <Label htmlFor="email">{lang === "ta" ? "மின்னஞ்சல்" : "Email"}</Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder={lang === "ta" ? "உங்கள் மின்னஞ்சல்" : "you@example.com"}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="pl-10"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password">{lang === "ta" ? "கடவுச்சொல்" : "Password"}</Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="password"
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="pl-10"
                  minLength={6}
                  required
                />
              </div>
            </div>

            <Button type="submit" className="w-full" disabled={loading}>
              {loading
                ? (lang === "ta" ? "காத்திருக்கவும்..." : "Please wait...")
                : isLogin
                  ? (lang === "ta" ? "உள்நுழை" : "Sign In")
                  : (lang === "ta" ? "கணக்கு உருவாக்கு" : "Sign Up")}
            </Button>
          </form>

          <p className="text-sm text-center text-muted-foreground mt-6">
            {isLogin
              ? (lang === "ta" ? "கணக்கு இல்லையா?" : "Don't have an account?")
              : (lang === "ta" ? "ஏற்கனவே கணக்கு உள்ளதா?" : "Already have an account?")}
            {" "}
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-primary font-semibold hover:underline"
            >
              {isLogin
                ? (lang === "ta" ? "பதிவு செய்" : "Sign Up")
                : (lang === "ta" ? "உள்நுழை" : "Sign In")}
            </button>
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default AuthPage;
