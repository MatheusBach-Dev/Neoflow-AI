import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import GlareHover from "@/components/ui/GlareHover";

const plans = [
  {
    name: "Basic",
    price: "R$ 197",
    period: "/mês",
    description: "Ideal para pequenas empresas começando com IA",
    features: [
      "Até 5.000 requisições/mês",
      "1 Chatbot personalizado",
      "Suporte por email",
      "Dashboard básico",
      "API REST",
    ],
    variant: "secondary" as const,
    popular: false,
  },
  {
    name: "Pro",
    price: "R$ 497",
    period: "/mês",
    description: "Para empresas em crescimento que precisam escalar",
    features: [
      "Até 50.000 requisições/mês",
      "5 Chatbots personalizados",
      "Suporte prioritário 24/7",
      "Analytics avançado",
      "Integrações ilimitadas",
      "Machine Learning customizado",
    ],
    variant: "future" as const,
    popular: true,
  },
  {
    name: "Enterprise",
    price: "Sob consulta",
    period: "",
    description: "Soluções personalizadas para grandes operações",
    features: [
      "Requisições ilimitadas",
      "Chatbots ilimitados",
      "Gerente de conta dedicado",
      "SLA garantido",
      "Infraestrutura dedicada",
      "Treinamento presencial",
      "Customização total",
    ],
    variant: "security" as const,
    popular: false,
  },
];

const PricingSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} id="pricing" className="py-24 bg-muted/30">
      <div className="container px-4">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-security font-semibold text-sm uppercase tracking-wider">
            Planos & Preços
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Escolha o plano ideal{" "}
            <span className="text-primary">para você</span>
          </h2>
          <p className="text-stability text-lg">
            Planos flexíveis que crescem junto com sua empresa. 
            Comece grátis e escale conforme sua necessidade.
          </p>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, index) => (
            <GlareHover
              key={plan.name}
              width="100%"
              height="100%"
              background="transparent"
              borderRadius="1rem"
              borderColor="transparent"
              glareColor="#6383e3"
              glareOpacity={0.3}
              glareAngle={-30}
              glareSize={300}
              transitionDuration={1200}
              className={`relative rounded-2xl p-8 border-2 transition-all duration-700 hover:-translate-y-2 ${
                plan.popular
                  ? "border-primary shadow-2xl shadow-future/20 scale-105"
                  : "border-border hover:border-security/50"
              } ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}
              style={{ transitionDelay: isVisible ? `${index * 150}ms` : '0ms', background: 'hsl(var(--card))' }}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-primary to-future text-primary-foreground text-sm font-semibold px-4 py-1 rounded-full animate-pulse-glow">
                  Mais Popular
                </div>
              )}

              {/* Plan Header */}
              <div className="text-center mb-8">
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {plan.name}
                </h3>
                <p className="text-stability text-sm mb-4">{plan.description}</p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-primary">
                    {plan.price}
                  </span>
                  <span className="text-stability">{plan.period}</span>
                </div>
              </div>

              {/* Features */}
              <ul className="space-y-4 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-5 h-5 rounded-full bg-secondary/30 flex items-center justify-center mt-0.5">
                      <Check className="w-3 h-3 text-security" />
                    </div>
                    <span className="text-stability text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <Button
                variant={plan.variant}
                size="lg"
                className="w-full"
              >
                {plan.name === "Enterprise" ? "Falar com Vendas" : "Começar Agora"}
              </Button>
            </GlareHover>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
