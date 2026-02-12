import { Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useState } from "react";

const TestimonialsSection = () => {
  const { ref, isVisible } = useScrollReveal();
  const [currentIndex, setCurrentIndex] = useState(0);

  const testimonials = [
    {
      name: "Dr. Carlos Mendes",
      company: "Ministério Público",
      role: "Procurador-Geral",
      image: "#",
      content: "A automação dos processos administrativos reduziu nosso tempo de análise em 75%. Conseguimos atender mais cidadãos com maior eficiência e transparência.",
      rating: 5,
      results: "75% mais eficiência"
    },
    {
      name: "Mariana Costa",
      company: "Ministério Público",
      role: "Coordenadora de TI",
      image: "#",
      content: "A integração com nossos sistemas legados foi surpreendentemente simples. A equipe Neoflow entendeu nossas necessidades específicas do setor público.",
      rating: 5,
      results: "100% de conformidade"
    },
    {
      name: "Ana Paula Silva",
      company: "TV Sim",
      role: "Diretora de Operações",
      image: "#",
      content: "Nossa audiência cresceu 60% após implementar as soluções de IA. O engajamento nas redes sociais triplicou e nossa receita publicitária aumentou significativamente.",
      rating: 5,
      results: "60% mais audiência"
    },
    {
      name: "Fernando Alves",
      company: "TV Sim",
      role: "Gerente de Conteúdo",
      image: "#",
      content: "A análise preditiva de tendências nos ajudou a criar conteúdo mais relevante. Nosso tempo de produção caiu pela metade e a qualidade aumentou.",
      rating: 5,
      results: "50% mais produtividade"
    },
    {
      name: "Roberto Oliveira",
      company: "Prada Distribuidora",
      role: "CEO",
      image: "#",
      content: "Otimizamos nossa logística e reduzimos custos operacionais em 45%. O controle de estoque ficou 100% automatizado e eliminamos perdas por vencimento.",
      rating: 5,
      results: "45% menos custos"
    },
    {
      name: "Juliana Prada",
      company: "Prada Distribuidora",
      role: "Diretora de Logística",
      image: "#",
      content: "O sistema de previsão de demanda revolucionou nossa operação. Conseguimos reduzir o estoque parado em 60% e melhorar o nível de serviço.",
      rating: 5,
      results: "60% menos estoque parado"
    }
  ];

  const maxIndex = testimonials.length - 3;
  const isAtStart = currentIndex === 0;
  const isAtEnd = currentIndex === maxIndex;

  const nextTestimonial = () => {
    if (!isAtEnd) {
      setCurrentIndex((prev) => prev + 1);
    }
  };

  const prevTestimonial = () => {
    if (!isAtStart) {
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const getVisibleTestimonials = () => {
    return testimonials.slice(currentIndex, currentIndex + 3);
  };

  return (
    <section ref={ref} className="py-2 bg-white">
      <div className="container mx-auto px-4">
        <div className="relative max-w-6xl mx-auto">
          {/* Botão Esquerda - só aparece quando não está no início */}
          {!isAtStart && (
            <button
              onClick={prevTestimonial}
              className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 z-10 bg-white rounded-full p-3 shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl hover:bg-primary hover:text-white hover:animate-bounce-left"
              aria-label="Anterior"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
          )}

          {/* Botão Direita - só aparece quando não está no final */}
          {!isAtEnd && (
            <button
              onClick={nextTestimonial}
              className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 z-10 bg-white rounded-full p-3 shadow-lg border border-gray-200 transition-all duration-300 hover:shadow-xl hover:bg-primary hover:text-white hover:animate-bounce-right"
              aria-label="Próximo"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          )}

          <div className="grid md:grid-cols-1 lg:grid-cols-3 gap-8">
            {getVisibleTestimonials().map((testimonial, index) => (
            <div 
              key={`${testimonial.name}-${currentIndex}`}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-700 border border-gray-100 animate-slide-in"
              style={{ animationDelay: `${index * 30}ms` }}
            >
              <div className="flex items-center mb-4">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full object-cover mr-4"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                  <p className="text-sm text-gray-600">{testimonial.role}</p>
                  <p className="text-sm font-medium text-primary">{testimonial.company}</p>
                </div>
              </div>
              
              <div className="flex mb-3">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              
              <p className="text-gray-700 mb-4 leading-relaxed">"{testimonial.content}"</p>
              
              <div className="bg-gradient-to-r from-primary/10 to-secondary/10 rounded-lg p-3">
                <div className="text-sm font-semibold text-primary">Resultado:</div>
                <div className="text-lg font-bold text-gray-900">{testimonial.results}</div>
              </div>
            </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;