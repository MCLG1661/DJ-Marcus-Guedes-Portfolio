import { Languages } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/i18n/LanguageContext";

export function LanguageSwitcher() {
  const { language, setLanguage, t } = useLanguage();
  return (
    <div className="absolute right-4 top-4 z-20 flex items-center gap-1 rounded-md border border-border bg-background/90 p-1 backdrop-blur-sm sm:right-6 sm:top-6" role="group" aria-label={t("Idioma")}>
      <Languages className="mx-2 h-4 w-4 text-muted-foreground" aria-hidden="true" />
      <Button size="sm" variant={language === "pt" ? "secondary" : "ghost"} aria-pressed={language === "pt"} aria-label="Português" lang="pt-BR" onClick={() => setLanguage("pt")}>PT</Button>
      <Button size="sm" variant={language === "en" ? "secondary" : "ghost"} aria-pressed={language === "en"} aria-label="English" lang="en" onClick={() => setLanguage("en")}>EN</Button>
    </div>
  );
}
