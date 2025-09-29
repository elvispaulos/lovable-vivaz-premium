import { Phone, Mail, MapPin, MessageSquare, Clock, Facebook, Instagram, Linkedin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <h3 className="text-2xl font-serif font-bold mb-4">
              Luxury<span className="text-accent">Imóveis</span>
            </h3>
            <p className="text-primary-foreground/80 mb-6">
              Realizando sonhos e construindo futuros com os mais exclusivos 
              empreendimentos imobiliários de São Paulo.
            </p>
            <div className="flex gap-4">
              <Button
                size="icon"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground"
                onClick={() => window.open('https://facebook.com', '_blank')}
              >
                <Facebook size={18} />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground"
                onClick={() => window.open('https://instagram.com', '_blank')}
              >
                <Instagram size={18} />
              </Button>
              <Button
                size="icon"
                variant="outline"
                className="border-primary-foreground/20 text-primary-foreground hover:bg-accent hover:border-accent hover:text-accent-foreground"
                onClick={() => window.open('https://linkedin.com', '_blank')}
              >
                <Linkedin size={18} />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-xl font-serif font-semibold mb-6">Links Rápidos</h4>
            <nav className="space-y-3">
              <a href="#home" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Início
              </a>
              <a href="#empreendimentos" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Empreendimentos
              </a>
              <a href="#regioes" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Regiões
              </a>
              <a href="#sobre" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Sobre Nós
              </a>
              <a href="#contato" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Contato
              </a>
            </nav>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-xl font-serif font-semibold mb-6">Serviços</h4>
            <nav className="space-y-3">
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Financiamento Imobiliário
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Consultoria Personalizada
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Minha Casa Minha Vida
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Documentação Legal
              </a>
              <a href="#" className="block text-primary-foreground/80 hover:text-accent transition-colors">
                Tour Virtual
              </a>
            </nav>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-xl font-serif font-semibold mb-6">Contato</h4>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <Phone className="text-accent mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-primary-foreground/80">
                    (11) 99999-9999
                  </p>
                  <p className="text-sm text-primary-foreground/60">
                    Segunda a Sábado
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="text-accent mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-primary-foreground/80">
                    contato@luxuryimoveis.com.br
                  </p>
                  <p className="text-sm text-primary-foreground/60">
                    Resposta em até 2h
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin className="text-accent mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-primary-foreground/80">
                    Av. Paulista, 1000<br />
                    São Paulo, SP
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="text-accent mt-1 flex-shrink-0" size={18} />
                <div>
                  <p className="text-primary-foreground/80">
                    Seg - Sex: 8h às 18h<br />
                    Sáb: 9h às 15h
                  </p>
                </div>
              </div>
            </div>

            {/* WhatsApp CTA */}
            <Button
              className="btn-whatsapp w-full mt-6"
              onClick={() => window.open('https://wa.me/+5511910712121?text=Olá! Gostaria de mais informações sobre os imóveis.', '_blank')}
            >
              <MessageSquare size={18} />
              Falar no WhatsApp
            </Button>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-center md:text-left">
              <p className="text-primary-foreground/60 text-sm">
                © {currentYear} Luxury Imóveis. Todos os direitos reservados.
              </p>
            </div>
            <div className="flex flex-wrap gap-6 text-sm">
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
                Política de Privacidade
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
                Termos de Uso
              </a>
              <a href="#" className="text-primary-foreground/60 hover:text-accent transition-colors">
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