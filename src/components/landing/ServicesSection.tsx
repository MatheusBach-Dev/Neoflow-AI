import { Bot, Brain, Shield, Zap, BarChart3, Workflow, Video, Code } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const services = [
  {
    icon: Bot,
    title: "Chatbots Inteligentes",
    description: "Automatize o atendimento com chatbots baseados em IA, capazes de entender contexto, aprender com interações e atender clientes 24/7 em múltiplos canais.",
  },
  {
    icon: Brain,
    title: "Inteligência Artificial & Machine Learning",
    description: "Desenvolvemos soluções de IA personalizadas para análise de dados, automação inteligente, recomendações e tomada de decisões estratégicas.",
  },
  {
    icon: Video,
    title: "Edição de Vídeo & Conteúdo Digital",
    description: "Criamos vídeos profissionais e conteúdos visuais impactantes, unindo criatividade e tecnologia para fortalecer sua marca e engajar seu público.",
  },
  {
    icon: Zap,
    title: "Automação de Processos",
    description: "Eliminamos tarefas manuais com automações inteligentes, aumentando a eficiência operacional, reduzindo erros e otimizando tempo e custos.",
  },
  {
    icon: BarChart3,
    title: "Análise de Dados & Insights",
    description: "Transformamos dados em informações estratégicas, com análises, métricas e previsões que apoiam decisões rápidas e assertivas.",
  },
  {
    icon: Code,
    title: "Desenvolvimento de Software & Integrações",
    description: "Conectamos sistemas, plataformas e ferramentas por meio de APIs e softwares sob medida, criando soluções escaláveis, seguras e totalmente integradas ao seu negócio.",
  },
];

const ServicesSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} id="services" className="py-24 bg-background">
      <div className="container px-4">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-security font-semibold text-sm uppercase tracking-wider">
            Nossos Serviços
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Soluções de IA para{" "}
            <span className="text-primary">Cada Desafio</span>
          </h2>
          <p className="text-stability text-lg">
            Oferecemos um ecossistema completo de inteligência artificial 
            para transformar a maneira como sua empresa opera.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div
              key={service.title}
              className={`group relative bg-card border border-border rounded-2xl p-8 hover:border-security/50 hover:shadow-xl hover:shadow-security/10 transition-all duration-700 hover:-translate-y-2 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isVisible ? `${index * 100}ms` : '0ms' }}
            >
              {/* Icon */}
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-secondary/30 text-security mb-6 group-hover:bg-security group-hover:text-security-foreground transition-all duration-300">
                <service.icon className="w-7 h-7" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-primary mb-3">
                {service.title}
              </h3>
              <p className="text-stability leading-relaxed">
                {service.description}
              </p>

              {/* Hover Glow Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-security/5 to-future/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
