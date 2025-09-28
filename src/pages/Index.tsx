import Header from "@/components/Header";
import HeroCarousel from "@/components/HeroCarousel";
import RegionsSection from "@/components/RegionsSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <HeroCarousel />
        <RegionsSection />
        
        {/* Contact Section */}
        <section id="contato" className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury mb-6">
                Fale Conosco
              </h2>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
                Tem alguma dúvida ou gostaria de mais informações? 
                Nossos consultores especializados estão prontos para atendê-lo.
              </p>
            </div>
            <ContactForm />
          </div>
        </section>

        {/* About Section */}
        <section id="sobre" className="py-20 bg-cream-gradient">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury mb-8">
                Por que a Luxury Imóveis?
              </h2>
              <p className="text-xl text-muted-foreground mb-12 leading-relaxed">
                Porque para nós, toda casa tem que <strong>ser pensada com carinho desde o começo</strong>. 
                Isso significa capricho do início ao fim – desde a escolha do terreno, o desenho do projeto, 
                até o acabamento final. Criamos soluções bem pensadas, construídas com materiais de qualidade 
                e acabamentos sofisticados.
              </p>
              
              <div className="grid md:grid-cols-3 gap-8 mt-16">
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent-foreground">15+</span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-luxury mb-2">
                    Anos de Experiência
                  </h3>
                  <p className="text-muted-foreground">
                    Tradição e expertise no mercado imobiliário paulistano
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent-foreground">50+</span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-luxury mb-2">
                    Empreendimentos
                  </h3>
                  <p className="text-muted-foreground">
                    Portfolio diversificado em todas as regiões de São Paulo
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl font-bold text-accent-foreground">98%</span>
                  </div>
                  <h3 className="text-xl font-serif font-semibold text-luxury mb-2">
                    Satisfação
                  </h3>
                  <p className="text-muted-foreground">
                    Clientes satisfeitos com nosso atendimento personalizado
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Index;
