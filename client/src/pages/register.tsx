import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";
import { useLocation, Link } from "wouter";
import { useState } from "react";
import { useI18n } from "@/lib/i18n";

export default function Register() {
  const { t } = useI18n();
  const { register } = useAuth();
  const { toast } = useToast();
  const [, navigate] = useLocation();
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({ fullName: "", email: "", password: "", phone: "" });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (form.password.length < 6) {
      toast({ title: t("common", "error"), description: t("common", "passwordMinLength"), variant: "destructive" });
      return;
    }
    setLoading(true);
    try {
      await register(form.fullName, form.email, form.password, form.phone || undefined);
      navigate("/");
    } catch (err: any) {
      toast({ title: t("auth", "registrationFailed"), description: err.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        <div className="text-center mb-12">
          <span className="font-display text-2xl tracking-luxe">LIORZA</span>
          <h1 className="font-display text-3xl mt-8 mb-2" data-testid="text-register-title">{t("auth", "createAccount")}</h1>
          <p className="text-sm text-muted-foreground font-light">{t("auth", "joinLuxury")}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("auth", "fullName")}</Label>
            <Input
              value={form.fullName}
              onChange={(e) => setForm({ ...form, fullName: e.target.value })}
              className="rounded-none mt-2"
              required
              data-testid="input-register-name"
            />
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("auth", "email")}</Label>
            <Input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="rounded-none mt-2"
              required
              data-testid="input-register-email"
            />
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("auth", "password")}</Label>
            <Input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              className="rounded-none mt-2"
              required
              minLength={6}
              data-testid="input-register-password"
            />
          </div>
          <div>
            <Label className="text-xs tracking-wider uppercase text-muted-foreground">{t("common", "phoneOptional")}</Label>
            <Input
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="rounded-none mt-2"
              data-testid="input-register-phone"
            />
          </div>
          <Button
            type="submit"
            disabled={loading}
            className="w-full rounded-none py-6 text-sm tracking-wider uppercase"
            data-testid="button-register"
          >
            {loading ? t("auth", "creatingAccount") : t("auth", "createAccount")}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground font-light mt-8">
          {t("auth", "haveAccount")}{" "}
          <Link href="/login">
            <span className="text-foreground cursor-pointer underline underline-offset-4" data-testid="link-login">
              {t("auth", "loginNow")}
            </span>
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
