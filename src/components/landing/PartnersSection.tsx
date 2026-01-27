const partners = [
  { name: "TechCorp", initials: "TC" },
  { name: "DataFlow", initials: "DF" },
  { name: "CloudSync", initials: "CS" },
  { name: "InnovateLab", initials: "IL" },
  { name: "SmartSystems", initials: "SS" },
  { name: "FutureTech", initials: "FT" },
];

const PartnersSection = () => {
  return (
    <section className="py-16 bg-background border-y border-border">
      <div className="container px-4">
        <div className="text-center mb-12">
          <p className="text-stability text-sm uppercase tracking-wider font-medium">
            Empresas que confiam na Neoflow AI
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
          {partners.map((partner) => (
            <div
              key={partner.name}
              className="group flex items-center justify-center w-32 h-16 grayscale hover:grayscale-0 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center gap-2 text-stability group-hover:text-future transition-colors duration-300">
                <div className="w-10 h-10 rounded-lg bg-stability/20 group-hover:bg-future/20 flex items-center justify-center font-bold text-lg transition-colors duration-300">
                  {partner.initials}
                </div>
                <span className="font-semibold hidden sm:block">{partner.name}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
