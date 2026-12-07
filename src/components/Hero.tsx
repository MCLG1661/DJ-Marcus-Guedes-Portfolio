import { useLanguage } from "@/i18n/LanguageContext";
import { Button } from "@/components/ui/button";
import { Music, Radio, Headphones } from "lucide-react";
import { LanguageSwitcher } from "./LanguageSwitcher";
import heroImage from "@/assets/hero-dj.jpg";

export const Hero = () => {
  const { t } = useLanguage();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <LanguageSwitcher />
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${heroImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-primary/50 bg-card/50 backdrop-blur-sm">
            <Headphones className="w-4 h-4 text-primary animate-pulse" />
            <span className="text-sm font-medium">{t("DJ Profissional")}</span>
          </div>

          {/* Main Title */}
          <h1 className="text-5xl md:text-7xl font-bold leading-tight">
            DJ Marcus Guedes
          </h1>

          {/* Subtitle with gradient */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto">
            🎧{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent font-semibold">
              {t("Rádio & Club DJ")}
            </span>
            {" "}{t("com sólida experiência em Eventos")}
          </p>

          {/* Description */}
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            {t("Gestão de Eventos e Curadoria de Playlists Personalizadas | Crio Experiências Sonoras Únicas | Especialista no Público 40+")}
          </p>

          {/* Stats */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto pt-8">
            <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all">
              <Radio className="w-8 h-8 text-primary mx-auto mb-3" />
              <p className="text-2xl font-bold">DJ</p>
              <p className="text-sm text-muted-foreground mt-1">{t("Clubs, Radio e Eventos")}</p>
            </div>
            <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-secondary/50 transition-all">
              <Music className="w-8 h-8 text-secondary mx-auto mb-3" />
              <p className="text-2xl font-bold">{t("Eventos")}</p>
              <p className="text-sm text-muted-foreground mt-1">{t("Gestão Completa")}</p>
            </div>
            <div className="p-6 rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/50 transition-all">
              <Headphones className="w-8 h-8 text-accent mx-auto mb-3" />
              <p className="text-2xl font-bold">{t("Curadoria")}</p>
              <p className="text-sm text-muted-foreground mt-1">{t("Playlists Personalizadas")}</p>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
            <Button variant="hero" size="lg" onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })}>
              {t("Entre em Contato")}
            </Button>
            <Button variant="outline" size="lg" onClick={() => document.getElementById('sobre')?.scrollIntoView({ behavior: 'smooth' })}>
              {t("Saiba Mais")}
            </Button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-background to-transparent z-10"></div>
    </section>
  );
};
