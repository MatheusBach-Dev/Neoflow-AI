import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen gradient-hero overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-future/20 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/30 rounded-full blur-3xl animate-float animation-delay-200" />
        <div className="absolute top-1/2 right-1/3 w-64 h-64 bg-security/20 rounded-full blur-3xl animate-float animation-delay-400" />
      </div>

      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />

      <div className="container relative z-10 flex flex-col items-center justify-center min-h-screen text-center px-4">
        <div className="inline-flex items-center gap-2 bg-primary-foreground/10 backdrop-blur-sm border border-primary-foreground/20 rounded-full px-4 py-2 mb-8 animate-fade-up">
          <Sparkles className="w-4 h-4 text-future" />
          <span className="text-primary-foreground text-sm font-medium">
            Inteligência Artificial de Nova Geração
          </span>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-primary-foreground max-w-5xl leading-tight mb-6 animate-fade-up animation-delay-200">
          Transforme seu negócio com{" "}
          <span className="text-gradient">Neoflow AI</span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-stability max-w-2xl mb-10 animate-fade-up animation-delay-400">
          Automatize processos, otimize decisões e impulsione resultados com 
          nossa plataforma de IA avançada. Simples, segura e escalável.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-600">
          <Button variant="hero" size="xl" className="group relative overflow-hidden">
            <span className="relative z-10 flex items-center gap-2">
              Começar Agora
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-future to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-8 md:gap-16 mt-20 animate-fade-up animation-delay-600">
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground">+30</div>
            <div className="text-stability text-sm mt-1">Automações Criadas</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground">100%</div>
            <div className="text-stability text-sm mt-1">Disponibilidade</div>
          </div>
          <div className="text-center">
            <div className="text-3xl md:text-4xl font-bold text-primary-foreground">+5</div>
            <div className="text-stability text-sm mt-1">Clientes Atendidos</div>
          </div>
        </div>
      </div>    </section>
  );
};

export default HeroSection;
