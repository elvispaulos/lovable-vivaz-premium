import { useState } from "react";
import { Menu, X, Phone, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Top Contact Bar */}
      <div className="bg-primary text-primary-foreground py-2 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row justify-between items-center text-sm">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-1">
              <Phone size={14} />
              <span>(11) 99999-9999</span>
            </div>
            <div className="flex items-center gap-1">
              <Mail size={14} />
              <span>contato@luxuryimoveis.com.br</span>
            </div>
          </div>
          <div className="flex items-center gap-1">
            <MapPin size={14} />
            <span>São Paulo, SP</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-secondary/95 backdrop-blur-md border-b border-border/50 sticky top-0 z-50">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-center h-20">
            {/* Logo */}
            <div className="flex items-center">
              <h1 className="text-2xl font-serif font-bold text-luxury">
                Luxury<span className="text-premium">Imóveis</span>
              </h1>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-8">
              <a href="#home" className="text-foreground hover:text-accent transition-colors font-medium">
                Início
              </a>
              <a href="#empreendimentos" className="text-foreground hover:text-accent transition-colors font-medium">
                Empreendimentos
              </a>
              <a href="#regioes" className="text-foreground hover:text-accent transition-colors font-medium">
                Regiões
              </a>
              <a href="#sobre" className="text-foreground hover:text-accent transition-colors font-medium">
                Sobre Nós
              </a>
              <a href="#contato" className="text-foreground hover:text-accent transition-colors font-medium">
                Contato
              </a>
            </nav>

            {/* CTA Button */}
            <div className="hidden lg:flex items-center gap-4">
              <Button className="btn-hero">
                Simular Financiamento
              </Button>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isOpen && (
            <div className="lg:hidden py-4 border-t border-border/50">
              <nav className="flex flex-col space-y-4">
                <a href="#home" className="text-foreground hover:text-accent transition-colors font-medium">
                  Início
                </a>
                <a href="#empreendimentos" className="text-foreground hover:text-accent transition-colors font-medium">
                  Empreendimentos
                </a>
                <a href="#regioes" className="text-foreground hover:text-accent transition-colors font-medium">
                  Regiões
                </a>
                <a href="#sobre" className="text-foreground hover:text-accent transition-colors font-medium">
                  Sobre Nós
                </a>
                <a href="#contato" className="text-foreground hover:text-accent transition-colors font-medium">
                  Contato
                </a>
                <Button className="btn-hero w-full mt-4">
                  Simular Financiamento
                </Button>
              </nav>
            </div>
          )}
        </div>
      </header>
    </>
  );
};

export default Header;