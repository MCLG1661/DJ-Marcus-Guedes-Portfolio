import { useLanguage } from "@/i18n/LanguageContext";
import { Card } from "@/components/ui/card";
import { Briefcase, Music2 } from "lucide-react";

export const Experience = () => {
  const { t } = useLanguage();
  return (
    <section id="experiencia" className="py-20 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("Experiência")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>

        <div className="space-y-8">
          <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all">
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-xl bg-primary/10 border border-primary/20 shrink-0">
                <Briefcase className="w-8 h-8 text-primary" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <h3 className="text-2xl font-bold">{t("DJ de Rádio")}</h3>
                  <span className="text-sm text-muted-foreground mt-1 md:mt-0">{t("Atual")}</span>
                </div>
                
                <p className="text-lg text-primary font-semibold mb-4">{t("Produção e Apresentação")}</p>
                
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("Conectando milhares de ouvintes através de uma curadoria musical cuidadosa e profissional.")}
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20">
                    {t("Programação Musical")}
                  </span>
                  <span className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20">
                    {t("Locução")}
                  </span>
                  <span className="px-3 py-1 text-sm rounded-full bg-primary/10 text-primary border border-primary/20">
                    {t("Curadoria")}
                  </span>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm hover:border-secondary/50 transition-all">
            <div className="flex items-start gap-6">
              <div className="p-4 rounded-xl bg-secondary/10 border border-secondary/20 shrink-0">
                <Music2 className="w-8 h-8 text-secondary" />
              </div>
              
              <div className="flex-1">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                  <h3 className="text-2xl font-bold">{t("Club DJ & Eventos")}</h3>
                  <span className="text-sm text-muted-foreground mt-1 md:mt-0">{t("Carreira Consolidada")}</span>
                </div>
                
                <p className="text-lg text-secondary font-semibold mb-4">{t("Eventos Corporativos e Sociais")}</p>
                
                <p className="text-muted-foreground leading-relaxed mb-4">
                  {t("Experiência sólida em eventos diversos, desde festas corporativas a celebrações sociais. Especializado em criar ambientações musicais que se adaptam perfeitamente ao perfil do público e ao tipo de ocasião.")}
                </p>

                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 text-sm rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    {t("Eventos Corporativos")}
                  </span>
                  <span className="px-3 py-1 text-sm rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    {t("Festas Sociais")}
                  </span>
                  <span className="px-3 py-1 text-sm rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    {t("Casamentos")}
                  </span>
                  <span className="px-3 py-1 text-sm rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    {t("Público 40+")}
                  </span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-12">
          <Card className="p-8 border-border/50 bg-gradient-to-br from-primary/5 to-accent/5 backdrop-blur-sm">
            <h3 className="text-2xl font-bold mb-4 text-center">{t("Especialidades Musicais")}</h3>
            <div className="grid md:grid-cols-3 gap-6 mt-6">
              <div className="text-center">
                <div className="text-4xl mb-2">🎵</div>
                <p className="font-semibold">{t("Clássicos")}</p>
                <p className="text-sm text-muted-foreground">{t("Anos 70, 80, 90 e 2000")}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🎸</div>
                <p className="font-semibold">Rock & Pop</p>
                <p className="text-sm text-muted-foreground">{t("Nacional e Internacional")}</p>
              </div>
              <div className="text-center">
                <div className="text-4xl mb-2">🎹</div>
                <p className="font-semibold">MPB</p>
                <p className="text-sm text-muted-foreground">{t("Raízes Brasileiras")}</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
};
