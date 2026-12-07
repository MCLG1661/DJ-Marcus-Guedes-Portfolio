import { useLanguage } from "@/i18n/LanguageContext";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Linkedin, Instagram, Phone } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export const Contact = () => {
  const { t } = useLanguage();
  const { toast } = useToast();

  const email = "mclguedes.dj@gmail.com";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      toast({
        title: t("E-mail copiado!"),
        description: email,
      });
    } catch {
      toast({
        title: t("Não foi possível copiar o e-mail"),
        description: `${t("Anote o endereço ou digite-o no seu aplicativo de e-mail:")} ${email}`,
      });
    }
  };

  return (
    <section id="contato" className="py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("Entre em Contato")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground">
            {t("Vamos criar juntos a trilha sonora perfeita para seu evento ou projeto")}
          </p>
        </div>

        <Card className="p-8 md:p-12 border-border/50 bg-card/50 backdrop-blur-sm">
          <div className="space-y-8">
            <div className="text-center space-y-4">
              <h3 className="text-2xl font-bold">DJ Marcus Guedes</h3>
              <p className="text-muted-foreground">
                {t("Entre em contato para orçamentos ou informações sobre disponibilidade")}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <a
                href="https://www.linkedin.com/in/dj-marcus-guedes-59b4391ab/"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="p-6 border-border/50 bg-background/50 hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                      <Linkedin className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">LinkedIn</p>
                      <p className="text-sm text-muted-foreground">{t("Conecte-se profissionalmente")}</p>
                    </div>
                  </div>
                </Card>
              </a>

              <a
                href="https://instagram.com/mclguedesdj"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="p-6 border-border/50 bg-background/50 hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                      <Instagram className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">Instagram</p>
                      <p className="text-sm text-muted-foreground">@mclguedesdj</p>
                    </div>
                  </div>
                </Card>
              </a>

              <a
                href="https://wa.me/5521966527453"
                target="_blank"
                rel="noopener noreferrer"
                className="group"
              >
                <Card className="p-6 border-border/50 bg-background/50 hover:border-primary/50 transition-all hover:shadow-lg cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="p-3 rounded-lg bg-primary/10 border border-primary/20 group-hover:bg-primary/20 transition-colors">
                      <Phone className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold mb-1">WhatsApp</p>
                      <p className="text-sm text-muted-foreground">(21) 96652-7453</p>
                    </div>
                  </div>
                </Card>
              </a>

              <Card className="p-6 border-border/50 bg-background/50">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                    <MapPin className="w-6 h-6 text-secondary" />
                  </div>
                  <div className="flex-1">
                    <p className="font-semibold mb-1">{t("Localização")}</p>
                    <p className="text-sm text-muted-foreground">Rio de Janeiro, RJ</p>
                  </div>
                </div>
              </Card>
            </div>

            <div className="pt-6 border-t border-border/50">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  variant="hero" 
                  size="lg"
                  onClick={copyEmail}
                >
                  <Mail className="w-5 h-5 mr-2" />
                  {t("Copiar e-mail")}
                </Button>
                <Button 
                  variant="outline" 
                  size="lg"
                  onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                >
                  {t("Voltar ao Topo")}
                </Button>
              </div>
            </div>

            <div className="text-center pt-6">
              <p className="text-sm text-muted-foreground">
                {t("🎧 Criando experiências sonoras únicas | Especialista no público 40+ | DJ de Rádio e Eventos")}
              </p>
            </div>
          </div>
        </Card>
      </div>
    </section>
  );
};
