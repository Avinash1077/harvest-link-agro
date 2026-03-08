import { useState, useEffect, useRef } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/contexts/AuthContext";
import { useLanguage } from "@/contexts/LanguageContext";
import { ArrowLeft, User, Save, Loader2, Camera, Phone, MapPin, Building } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";

const ProfilePage = () => {
  const { user, loading: authLoading } = useAuth();
  const { lang } = useLanguage();
  const navigate = useNavigate();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [fullName, setFullName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [phoneError, setPhoneError] = useState("");
  const [address, setAddress] = useState("");
  const [districtState, setDistrictState] = useState("");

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
        .select("full_name, avatar_url, phone_number, address, district_state")
        .eq("user_id", user.id)
        .single();
      if (data) {
        setFullName(data.full_name ?? "");
        setAvatarUrl(data.avatar_url ?? "");
        setPhoneNumber((data as any).phone_number ?? "");
        setAddress((data as any).address ?? "");
        setDistrictState((data as any).district_state ?? "");
      }
      if (error && error.code !== "PGRST116") {
        toast.error(error.message);
      }
      setLoading(false);
    };
    fetchProfile();
  }, [user]);

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !user) return;

    if (!file.type.startsWith("image/")) {
      toast.error(lang === "ta" ? "படம் மட்டுமே அனுமதிக்கப்படும்" : "Only image files are allowed");
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error(lang === "ta" ? "படம் 2MB க்கு குறைவாக இருக்க வேண்டும்" : "Image must be less than 2MB");
      return;
    }

    setUploading(true);
    const fileExt = file.name.split(".").pop();
    const filePath = `${user.id}/avatar.${fileExt}`;

    const { error: uploadError } = await supabase.storage
      .from("avatars")
      .upload(filePath, file, { upsert: true });

    if (uploadError) {
      toast.error(uploadError.message);
      setUploading(false);
      return;
    }

    const { data: { publicUrl } } = supabase.storage
      .from("avatars")
      .getPublicUrl(filePath);

    setAvatarUrl(publicUrl + "?t=" + Date.now());
    setUploading(false);
    toast.success(lang === "ta" ? "படம் பதிவேற்றப்பட்டது!" : "Photo uploaded!");
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    const trimmedPhone = phoneNumber.trim();
    if (trimmedPhone && !/^[6-9]\d{9}$/.test(trimmedPhone)) {
      setPhoneError(lang === "ta" ? "சரியான 10 இலக்க இந்திய தொலைபேசி எண்ணை உள்ளிடவும்" : "Enter a valid 10-digit Indian phone number");
      return;
    }
    setPhoneError("");

    setSaving(true);
    const { error } = await supabase
      .from("profiles")
      .update({
        full_name: fullName.trim(),
        avatar_url: avatarUrl.split("?")[0],
        phone_number: phoneNumber.trim(),
        address: address.trim(),
        district_state: districtState.trim(),
      } as any)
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
    <>
    <Navbar />
    <div className="min-h-screen bg-background pt-20 pb-10 px-4">
      <div className="max-w-lg mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-6 transition-colors">
          <ArrowLeft className="h-4 w-4" />
          {lang === "ta" ? "முகப்புக்கு திரும்பு" : "Back to Home"}
        </Link>

        <div className="bg-card border rounded-2xl p-6 md:p-8 shadow-lg">
          <h1 className="text-xl font-bold text-center mb-1">
            {lang === "ta" ? "தனிப்பட்ட தகவல்" : "Personal Information"}
          </h1>
          <p className="text-sm text-muted-foreground text-center mb-8">
            {lang === "ta" ? "உங்கள் விவரங்களை பார்க்கவும் மற்றும் மாற்றவும்" : "View and update your details"}
          </p>

          {/* Profile Photo */}
          <div className="flex flex-col items-center mb-8">
            <div
              className="relative h-24 w-24 rounded-full bg-muted flex items-center justify-center overflow-hidden border-2 border-primary/20 cursor-pointer group"
              onClick={() => fileInputRef.current?.click()}
            >
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="h-full w-full object-cover" />
              ) : (
                <User className="h-12 w-12 text-muted-foreground" />
              )}
              <div className="absolute inset-0 bg-foreground/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                {uploading ? (
                  <Loader2 className="h-6 w-6 text-background animate-spin" />
                ) : (
                  <Camera className="h-6 w-6 text-background" />
                )}
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handlePhotoUpload}
            />
            <p className="text-xs text-muted-foreground mt-2">
              {lang === "ta" ? "படத்தை மாற்ற கிளிக் செய்யவும்" : "Click to change photo"}
            </p>
          </div>

          <form onSubmit={handleSave} className="space-y-5">
            {/* User Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="flex items-center gap-2">
                <User className="h-4 w-4 text-primary" />
                {lang === "ta" ? "பயனர் பெயர்" : "User Name"}
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder={lang === "ta" ? "உங்கள் பெயர்" : "Enter your full name"}
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                maxLength={100}
              />
            </div>

            {/* Phone Number */}
            <div className="space-y-2">
              <Label htmlFor="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4 text-primary" />
                {lang === "ta" ? "தொலைபேசி எண்" : "Phone Number"}
              </Label>
              <Input
                id="phone"
                type="tel"
                placeholder={lang === "ta" ? "எ.கா. 9876543210" : "e.g. 9876543210"}
                value={phoneNumber}
                onChange={(e) => {
                  const val = e.target.value.replace(/\D/g, "");
                  setPhoneNumber(val);
                  if (phoneError) setPhoneError("");
                }}
                maxLength={10}
              />
              {phoneError && (
                <p className="text-xs text-destructive">{phoneError}</p>
              )}
            </div>

            {/* Email (read-only) */}
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-primary" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
                {lang === "ta" ? "மின்னஞ்சல் முகவரி" : "Email Address"}
              </Label>
              <div className="flex h-10 w-full rounded-md border border-input bg-muted/50 px-3 py-2 text-sm text-muted-foreground">
                {user?.email}
              </div>
            </div>

            {/* Address */}
            <div className="space-y-2">
              <Label htmlFor="address" className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-primary" />
                {lang === "ta" ? "முகவரி / கிராமம்" : "Address / Village"}
              </Label>
              <Textarea
                id="address"
                placeholder={lang === "ta" ? "உங்கள் முகவரி அல்லது கிராமம்" : "Enter your address or village"}
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                maxLength={300}
                rows={3}
              />
            </div>

            {/* District / State */}
            <div className="space-y-2">
              <Label htmlFor="district" className="flex items-center gap-2">
                <Building className="h-4 w-4 text-primary" />
                {lang === "ta" ? "மாவட்டம் / மாநிலம்" : "District / State"}
              </Label>
              <Input
                id="district"
                type="text"
                placeholder={lang === "ta" ? "உங்கள் மாவட்டம் / மாநிலம்" : "Enter your district / state"}
                value={districtState}
                onChange={(e) => setDistrictState(e.target.value)}
                maxLength={100}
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
    </>
  );
};

export default ProfilePage;
