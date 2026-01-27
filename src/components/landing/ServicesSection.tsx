import { Bot, Brain, Shield, Zap, BarChart3, Workflow } from "lucide-react";

const services = [
  {
    icon: Bot,
    title: "Chatbots Inteligentes",
    description: "Automatize o atendimento ao cliente com chatbots que entendem contexto e aprendem continuamente.",
  },
  {
    icon: Brain,
    title: "Machine Learning",
    description: "Modelos personalizados que se adaptam às necessidades específicas do seu negócio.",
  },
  {
    icon: Shield,
    title: "Segurança Avançada",
    description: "Proteção de dados com criptografia de ponta e conformidade com LGPD.",
  },
  {
    icon: Zap,
    title: "Automação de Processos",
    description: "Reduza tarefas manuais e aumente a eficiência operacional em até 80%.",
  },
  {
    icon: BarChart3,
    title: "Analytics Preditivo",
    description: "Antecipe tendências e tome decisões baseadas em dados em tempo real.",
  },
  {
    icon: Workflow,
    title: "Integrações",
    description: "Conecte com suas ferramentas favoritas através de APIs robustas e flexíveis.",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 bg-background">
      <div className="container px-4">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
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
              className="group relative bg-card border border-border rounded-2xl p-8 hover:border-security/50 hover:shadow-xl hover:shadow-security/10 transition-all duration-300 hover:-translate-y-2"
              style={{ animationDelay: `${index * 100}ms` }}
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
