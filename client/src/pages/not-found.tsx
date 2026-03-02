import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { useI18n } from "@/lib/i18n";

export default function NotFound() {
  const { t } = useI18n();

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <div className="text-center">
        <p className="text-xs tracking-luxe text-muted-foreground uppercase mb-6">404</p>
        <h1 className="font-display text-5xl mb-4" data-testid="text-404">{t("notFound", "title")}</h1>
        <p className="text-muted-foreground font-light mb-8">{t("notFound", "desc")}</p>
        <Link href="/">
          <Button variant="outline" className="rounded-none tracking-wider" data-testid="button-go-home">
            {t("notFound", "returnHome")}
          </Button>
        </Link>
      </div>
    </div>
  );
}
