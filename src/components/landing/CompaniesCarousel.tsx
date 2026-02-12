const CompaniesCarousel = () => {
  const companies = [
    { initials: "TV", name: "TV Sim" },
    { initials: "MP", name: "Ministério Público" },
    { initials: "PD", name: "Prada Distribuidora" },
  ];

  // Duplicar múltiplas vezes para scroll suave
  const repeatedCompanies = [...companies, ...companies, ...companies, ...companies];

  return (
    <section id="partners" className="scroll-mt-10 py-20 bg-gradient-to-b from-white to-muted/20 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <span className="text-security font-semibold text-sm uppercase tracking-wider">
            Parceiros de Confiança
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mt-4 mb-6">
            Empresas que usaram a <span className="text-primary">Neoflow AI</span> para escalar com inteligência
          </h2>
          <p className="text-stability text-lg max-w-3xl mx-auto">
            Quem lidera o mercado já entendeu: automação inteligente não é tendência — é necessidade.
          </p>
        </div>
        
        <div className="relative -ml-40">
          <div className="flex animate-scroll-slow gap-12 pl-1">
            {repeatedCompanies.map((company, index) => (
              <div
                key={index}
                className="flex-shrink-0 group"
              >
                <div className="border border-gray-100 rounded-2xl p-8 bg-white/80 backdrop-blur-sm hover:bg-white hover:shadow-xl hover:shadow-primary/5 hover:border-primary/30 transition-all duration-500 min-w-[280px] hover:scale-105">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-xl flex items-center justify-center group-hover:from-primary/20 group-hover:to-secondary/20 transition-all duration-500">
                      <span className="text-primary font-bold text-2xl">{company.initials}</span>
                    </div>
                    <span className="font-semibold text-gray-900 text-lg">{company.name}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default CompaniesCarousel;
