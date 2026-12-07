import { useLanguage } from "@/i18n/LanguageContext";
import { Card } from "@/components/ui/card";
import { MapPin, Award, Users } from "lucide-react";

export const About = () => {
  const { t } = useLanguage();
  return (
    <section id="sobre" className="py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            {t("Sobre Mim")}
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="space-y-6">
            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 border border-primary/20">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t("Localização")}</h3>
                  <p className="text-muted-foreground">
                    {t("Rio de Janeiro, RJ - Brasil")}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:border-secondary/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary/10 border border-secondary/20">
                  <Award className="w-6 h-6 text-secondary" />
                </div>
                <div>
                  <h3 className="text-xl font-semibold mb-2">{t("Especialização")}</h3>
                  <p className="text-muted-foreground">
                    {t("DJ de Clubs, Rádio e Eventos, com foco em criar experiências sonoras únicas")}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 border-border/50 bg-card/50 backdrop-blur-sm hover:border-accent/50 transition-all">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-accent/10 border border-accent/20">
                  <Users className="w-6 h-6 text-accent" />
                </div>
                <div className="space-y-3">
                  <h3 className="text-xl font-semibold">{t("Curadoria Musical & Experiência")}</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("Com uma trajetória construída entre pistas, rádios, clubs e eventos, desenvolvo uma curadoria musical que combina clássicos atemporais, referências que marcaram gerações e seleções contemporâneas.")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("Cada set é pensado de acordo com o perfil do público, o ambiente e o momento do evento, criando uma experiência musical envolvente e com identidade própria.")}
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    {t("Com forte conexão com o público 40+, minha proposta vai além de revisitar grandes músicas: é criar uma trilha sonora capaz de despertar memórias, conectar gerações e manter a pista viva.")}
                  </p>
                </div>
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm">
              <h3 className="text-2xl font-bold mb-4">{t("Minha Trajetória")}</h3>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  {t("Com mais de 50 anos de trajetória na música, construí uma carreira que atravessa diferentes gerações, atuando como DJ em clubs, rádios e eventos, sempre com a música como instrumento de conexão e criação de experiências.")}
                </p>
                <p>
                  {t("Atualmente, integro a programação da Terê FM - Na Vibe Pra Curtir (Teresópolis/RJ), Web Rádio IN - Remember (Vila Velha/ES) e Real FM - Beat Goes On (Resende/RJ), levando minha curadoria musical a diferentes públicos e mantendo viva uma relação com o rádio que faz parte da minha história profissional.")}
                </p>
                <p>
                  {t("Minha atuação combina experiência de pista, curadoria musical personalizada e gestão profissional de eventos, com repertórios desenvolvidos de acordo com o perfil de cada público e ocasião. Com forte especialização no público 40+, crio experiências que unem clássicos, tendências e diferentes gerações, transformando cada apresentação em uma experiência musical única e memorável.")}
                </p>
              </div>

              <div className="mt-8 pt-6 border-t border-border/50">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">{t("Conecte-se:")}</span>
                  <a 
                    href="https://www.linkedin.com/in/dj-marcus-guedes-59b4391ab/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                    </svg>
                    LinkedIn
                  </a>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
