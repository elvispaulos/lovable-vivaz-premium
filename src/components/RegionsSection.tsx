import { MapPin, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import zonaSul from "@/assets/zona-sul.jpg";
import zonaLeste from "@/assets/zona-leste.jpg";
import zonaNorte from "@/assets/zona-norte.jpg";
import zonaOeste from "@/assets/zona-oeste.jpg";

interface Region {
  id: number;
  name: string;
  title: string;
  description: string;
  image: string;
  properties: number;
  highlights: string[];
  whatsappLink: string;
}

const regions: Region[] = [
  {
    id: 1,
    name: "Zona Sul",
    title: "Sofisticação e Elegância",
    description: "Região nobre com os melhores empreendimentos de São Paulo",
    image: zonaSul,
    properties: 8,
    highlights: ["Vila Olímpia", "Moema", "Brooklin", "Santo Amaro"],
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse nos empreendimentos da Zona Sul"
  },
  {
    id: 2,
    name: "Zona Leste",
    title: "Modernidade e Conectividade",
    description: "Desenvolvimento urbano com excelente infraestrutura",
    image: zonaLeste,
    properties: 12,
    highlights: ["Tatuapé", "Mooca", "Vila Prudente", "Penha"],
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse nos empreendimentos da Zona Leste"
  },
  {
    id: 3,
    name: "Zona Norte",
    title: "Crescimento e Oportunidade",
    description: "Região em expansão com ótimo custo-benefício",
    image: zonaNorte,
    properties: 6,
    highlights: ["Santana", "Freguesia do Ó", "Casa Verde", "Pirituba"],
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse nos empreendimentos da Zona Norte"
  },
  {
    id: 4,
    name: "Zona Oeste",
    title: "Charme e Lifestyle",
    description: "Bairros descolados com qualidade de vida excepcional",
    image: zonaOeste,
    properties: 10,
    highlights: ["Vila Madalena", "Lapa", "Barra Funda", "Pinheiros"],
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse nos empreendimentos da Zona Oeste"
  }
];

const RegionsSection = () => {
  return (
    <section id="regioes" className="py-20 bg-cream-gradient">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl md:text-5xl font-serif font-bold text-luxury mb-6">
            Encontre seu Lar Ideal
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Descubra os melhores empreendimentos em todas as regiões de São Paulo, 
            cada uma com seu charme único e vantagens exclusivas.
          </p>
        </div>

        {/* Regions Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {regions.map((region, index) => (
            <div
              key={region.id}
              className="card-luxury group cursor-pointer"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {/* Image */}
              <div className="relative overflow-hidden rounded-t-2xl h-64">
                <img
                  src={region.image}
                  alt={region.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent" />
                
                {/* Properties Count */}
                <div className="absolute top-4 right-4 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-semibold">
                  {region.properties} imóveis
                </div>

                {/* Title Overlay */}
                <div className="absolute bottom-4 left-4 text-white">
                  <div className="flex items-center gap-2 mb-2">
                    <MapPin size={18} />
                    <span className="text-sm opacity-90">São Paulo</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold">
                    {region.name}
                  </h3>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h4 className="text-xl font-serif font-semibold text-luxury mb-3">
                  {region.title}
                </h4>
                <p className="text-muted-foreground mb-4">
                  {region.description}
                </p>

                {/* Highlights */}
                <div className="mb-6">
                  <h5 className="text-sm font-semibold text-premium mb-2">
                    Principais Bairros:
                  </h5>
                  <div className="flex flex-wrap gap-2">
                    {region.highlights.map((highlight, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-1 bg-muted text-muted-foreground rounded-md text-xs"
                      >
                        {highlight}
                      </span>
                    ))}
                  </div>
                </div>

                {/* CTA */}
                <div className="flex gap-3">
                  <Button
                    className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                    onClick={() => window.open(region.whatsappLink, '_blank')}
                  >
                    Ver Imóveis
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    className="hover:bg-accent hover:text-accent-foreground hover:border-accent"
                  >
                    <ArrowRight size={18} />
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="text-center mt-16 animate-fade-in-up">
          <div className="bg-luxury-gradient p-8 rounded-3xl text-white">
            <h3 className="text-3xl font-serif font-bold mb-4">
              Não encontrou o que procura?
            </h3>
            <p className="text-xl mb-6 opacity-90">
              Nossos consultores estão prontos para encontrar o imóvel perfeito para você.
            </p>
            <Button
              className="bg-accent text-accent-foreground hover:bg-accent/90 px-8 py-4 text-lg font-semibold"
              onClick={() => window.open('https://wa.me/+5511910712121?text=Olá! Gostaria de falar com um consultor sobre imóveis', '_blank')}
            >
              Falar com Consultor
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RegionsSection;