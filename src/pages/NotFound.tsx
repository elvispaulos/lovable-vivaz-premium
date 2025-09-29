import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <div className="flex-1 flex items-center justify-center bg-cream-gradient">
        <div className="text-center max-w-md mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-6xl font-serif font-bold text-luxury mb-4">404</h1>
            <h2 className="text-2xl font-serif text-luxury mb-4">Página não encontrada</h2>
            <p className="text-muted-foreground mb-8">
              A página que você está procurando não existe ou foi movida.
            </p>
          </div>
          
          <div className="space-y-4">
            <Button 
              className="btn-hero w-full"
              onClick={() => window.location.href = '/'}
            >
              Voltar ao Início
            </Button>
            <Button
              variant="outline"
              className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
              onClick={() => window.open('https://wa.me/+5511910712121?text=Olá! Não consegui encontrar uma página no site.', '_blank')}
            >
              Falar com Suporte
            </Button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default NotFound;
