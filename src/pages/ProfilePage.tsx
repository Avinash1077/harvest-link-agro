import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { Sprout, ArrowLeft, User, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { toast } from "sonner";

const ProfilePage = () => {
  const { user, loading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");

  useEffect(() => {
    if (!authLoading && !user) {
      navigate("/auth");
    }
  }, [user, authLoading, navigate]);

  useEffect(() => {
    if (!user) return;
    const fetchProfile = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("profiles")
        .select("full_name, avatar_url")
        .eq("user_id", user.id)
        .single();
      if (data) {
        setFullName(data.full_name ?? "");
        setAvatarUrl(data.avatar_url ?? "");
      }
      if (error && error.code !== "PGRST116") {
        toast.error(error.message);
      }
      setLoading(false);
    };
    fetchProfile();
  }, [user]);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({ full_name: fullName.trim(), avatar_url: avatarUrl.trim() })
      .eq("user_id", user.id);
    if (error) {
      toast.error(error.message);
    } else {
      toast.success(lang === "ta" ? "சுயவிவரம் புதுப்பிக்கப்பட்டது!" : "Profile updated!");
    }
    setSaving(false);
  };

  if (authLoading || loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center px-4">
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
            {lang === "ta" ? "சுயவிவரம்" : "My Profile"}
          </h1>
          <p className="text-sm text-muted-foreground text-center mb-6">
            {lang === "ta" ? "உங்கள் விவரங்களை பார்க்கவும் மற்றும் மாற்றவும்" : "View and update your details"}
          </p>

          <div className="flex justify-center mb-6">
            <div className="h-20 w-20 rounded-full bg-muted flex items-center justify-center overflow-hidden border-2 border-primary/20">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <User className="h-10 w-10 text-muted-foreground" />
              )}
            </div>
          </div>

          <div className="mb-4 p-3 rounded-lg bg-muted/50">
            <p className="text-xs text-muted-foreground">{lang === "ta" ? "மின்னஞ்சல்" : "Email"}</p>
            <p className="text-sm font-medium text-foreground">{user?.email}</p>
          </div>

          <form onSubmit={handleSave} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">{lang === "ta" ? "முழு பெயர்" : "Full Name"}</Label>
              <Input
                id="fullName"
                type="text"
                placeholder={lang === "ta" ? "உங்கள் பெயர்" : "Your name"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                maxLength={100}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="avatarUrl">{lang === "ta" ? "அவதார URL" : "Avatar URL"}</Label>
              <Input
                id="avatarUrl"
                type="url"
                placeholder="https://example.com/avatar.jpg"
                value={avatarUrl}
                onChange={(e) => setAvatarUrl(e.target.value)}
                maxLength={500}
              />
            </div>

            <Button type="submit" className="w-full" disabled={saving}>
              {saving ? (
                <><Loader2 className="h-4 w-4 animate-spin mr-2" /> {lang === "ta" ? "சேமிக்கிறது..." : "Saving..."}</>
              ) : (
                <><Save className="h-4 w-4 mr-2" /> {lang === "ta" ? "சேமி" : "Save Changes"}</>
              )}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
