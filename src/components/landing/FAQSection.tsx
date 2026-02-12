import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const faqs = [
  {
    question: "Como a Neoflow AI pode ajudar minha empresa?",
    answer:
      "A Neoflow AI automatiza processos repetitivos, melhora o atendimento ao cliente com chatbots inteligentes, e fornece insights valiosos através de analytics preditivo. Isso resulta em redução de custos, aumento de eficiência e melhor experiência do cliente.",
  },
  {
    question: "Quanto tempo leva para implementar as soluções?",
    answer:
      "A implementação básica pode ser feita em poucas horas. Para soluções mais complexas e personalizadas, o processo pode levar de 2 a 4 semanas, incluindo treinamento e integração com seus sistemas existentes.",
  },
  {
    question: "Meus dados estão seguros com a Neoflow AI?",
    answer:
      "Sim. Utilizamos criptografia de ponta a ponta, armazenamento seguro em servidores certificados, e estamos em total conformidade com a LGPD. Seus dados nunca são compartilhados com terceiros.",
  },
  {
    question: "Como funciona o suporte técnico?",
    answer:
      "Oferecemos suporte por email para todos os planos, com tempo de resposta de até 24h. Planos Pro e Enterprise têm acesso a suporte prioritário 24/7 via chat e telefone.",
  },
];

const FAQSection = () => {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section ref={ref} id="faq" className="py-24 bg-background">
      <div className="container px-4">
        {/* Header */}
        <div className={`text-center max-w-3xl mx-auto mb-16 transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <span className="text-security font-semibold text-sm uppercase tracking-wider">
            FAQ
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Perguntas{" "}
            <span className="text-primary">Frequentes</span>
          </h2>
          <p className="text-stability text-lg">
            Tudo o que você precisa saber sobre nossa plataforma.
            Não encontrou sua resposta? Entre em contato conosco.
          </p>
        </div>

        {/* FAQ Accordion */}
        <div className={`max-w-3xl mx-auto transition-all duration-700 delay-300 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem
                key={index}
                value={`item-${index}`}
                className="bg-card border border-border rounded-xl px-6 data-[state=open]:border-primary data-[state=open]:shadow-lg data-[state=open]:shadow-primary/10 transition-all duration-300"
              >
                <AccordionTrigger className="text-left text-foreground hover:text-primary py-5 [&[data-state=open]]:text-primary">
                  <div className="flex items-center gap-3">
                    <HelpCircle className="w-5 h-5 text-security flex-shrink-0" />
                    <span className="font-semibold">{faq.question}</span>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="text-stability pb-5 pl-8">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
