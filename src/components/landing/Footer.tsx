import { Sparkles, Mail, Phone, MapPin, Linkedin, Twitter, Instagram, Github } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-dark text-dark-foreground">
      {/* Main Footer */}
      <div className="container px-4 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-future flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-bold">Neoflow AI</span>
            </div>
            <p className="text-stability leading-relaxed mb-6">
              Transformando empresas através da inteligência artificial. 
              Inovação, segurança e resultados.
            </p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-stability hover:text-future transition-colors duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="text-stability hover:text-future transition-colors duration-300">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="text-stability hover:text-future transition-colors duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-stability hover:text-future transition-colors duration-300">
                <Github className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Produto</h4>
            <ul className="space-y-3">
              {["Funcionalidades", "Integrações", "Preços", "Roadmap", "Atualizações"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-stability hover:text-future transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-lg mb-6">Empresa</h4>
            <ul className="space-y-3">
              {["Sobre nós", "Carreiras", "Blog", "Imprensa", "Parceiros"].map((item) => (
                <li key={item}>
                  <a href="#" className="text-stability hover:text-future transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-6">Contato</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-stability">
                <Mail className="w-5 h-5 text-security" />
                <a href="mailto:contato@neoflow.ai" className="hover:text-future transition-colors duration-300">
                  contato@neoflow.ai
                </a>
              </li>
              <li className="flex items-center gap-3 text-stability">
                <Phone className="w-5 h-5 text-security" />
                <a href="tel:+5511999999999" className="hover:text-future transition-colors duration-300">
                  +55 11 99999-9999
                </a>
              </li>
              <li className="flex items-start gap-3 text-stability">
                <MapPin className="w-5 h-5 text-security flex-shrink-0" />
                <span>
                  São Paulo, SP<br />Brasil
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-stability/20">
        <div className="container px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-stability text-sm">
            <p>© 2024 Neoflow AI. Todos os direitos reservados.</p>
            <div className="flex items-center gap-6">
              <a href="#" className="hover:text-future transition-colors duration-300">
                Termos de Uso
              </a>
              <a href="#" className="hover:text-future transition-colors duration-300">
                Política de Privacidade
              </a>
              <a href="#" className="hover:text-future transition-colors duration-300">
                Cookies
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
