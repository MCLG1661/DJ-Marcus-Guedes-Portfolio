import { Card } from "@/components/ui/card";
import { Radio, Calendar, ListMusic, Sparkles } from "lucide-react";

export const Services = () => {
  const services = [
    {
      icon: Radio,
      title: "DJ de Rádio",
      description: "Programação musical profissional para rádios, com curadoria especializada e conexão com o público.",
      color: "primary",
    },
    {
      icon: Calendar,
      title: "Gestão de Eventos",
      description: "Planejamento e execução completa de eventos, garantindo uma experiência memorável para todos os convidados.",
      color: "secondary",
    },
    {
      icon: ListMusic,
      title: "Curadoria de Playlists",
      description: "Criação de playlists personalizadas para diferentes ocasiões, ambientes e perfis de público.",
      color: "accent",
    },
    {
      icon: Sparkles,
      title: "Experiências Sonoras",
      description: "Desenvolvimento de ambientações musicais únicas que criam atmosferas especiais e envolventes.",
      color: "primary",
    },
  ];

  const getColorClasses = (color: string) => {
    const colors = {
      primary: {
        icon: "text-primary",
        bg: "bg-primary/10",
        border: "border-primary/20",
        hover: "hover:border-primary/50",
      },
      secondary: {
        icon: "text-secondary",
        bg: "bg-secondary/10",
        border: "border-secondary/20",
        hover: "hover:border-secondary/50",
      },
      accent: {
        icon: "text-accent",
        bg: "bg-accent/10",
        border: "border-accent/20",
        hover: "hover:border-accent/50",
      },
    };
    return colors[color as keyof typeof colors] || colors.primary;
  };

  return (
    <section id="servicos" className="py-20 px-4 bg-muted/20">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Serviços
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-primary to-accent mx-auto mb-6"></div>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Oferecendo soluções musicais completas para rádio, eventos e experiências personalizadas
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {services.map((service, index) => {
            const colors = getColorClasses(service.color);
            const Icon = service.icon;
            
            return (
              <Card 
                key={index}
                className={`p-8 border-border/50 bg-card/50 backdrop-blur-sm ${colors.hover} transition-all hover:shadow-lg hover:-translate-y-1`}
              >
                <div className={`inline-flex p-4 rounded-xl ${colors.bg} border ${colors.border} mb-6`}>
                  <Icon className={`w-8 h-8 ${colors.icon}`} />
                </div>
                
                <h3 className="text-2xl font-bold mb-3">
                  {service.title}
                </h3>
                
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </Card>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Card className="p-8 border-border/50 bg-card/50 backdrop-blur-sm max-w-3xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Especialista no Público 40+</h3>
            <p className="text-muted-foreground leading-relaxed">
              Com vasta experiência em diferentes estilos musicais, crio setlists que 
              ressoam especialmente com o público maduro, combinando clássicos atemporais 
              com seleções contemporâneas de qualidade. Cada apresentação é cuidadosamente 
              planejada para proporcionar a trilha sonora perfeita para seu evento ou programação.
            </p>
          </Card>
        </div>
      </div>
    </section>
  );
};
