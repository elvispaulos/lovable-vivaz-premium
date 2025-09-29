import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight, Home, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import hero1 from "@/assets/hero-1.jpg";
import hero2 from "@/assets/hero-2.jpg";
import hero3 from "@/assets/hero-3.jpg";
import hero4 from "@/assets/hero-4.jpg";
import hero5 from "@/assets/hero-5.jpg";
import hero6 from "@/assets/hero-6.jpg";
import hero7 from "@/assets/hero-7.jpg";
import hero8 from "@/assets/hero-8.jpg";
import hero9 from "@/assets/hero-9.jpg";
import hero10 from "@/assets/hero-10.jpg";
import hero11 from "@/assets/hero-11.jpg";
import hero12 from "@/assets/hero-12.jpg";
import hero13 from "@/assets/hero-13.jpg";
import hero14 from "@/assets/hero-14.jpg";

interface Slide {
  id: number;
  image: string;
  title: string;
  subtitle: string;
  description: string;
  bedrooms: string;
  location: string;
  features: string[];
  ctaText: string;
  whatsappLink: string;
}

const slides: Slide[] = [
  {
    id: 1,
    image: hero1,
    title: "Luxury Residence teste",
    subtitle: "Lançamento",
    description: "Apartamentos sofisticados no coração da Zona Sul",
    bedrooms: "1 ou 2 quartos",
    location: "Moema, Zona Sul",
    features: ["Opção de varanda", "1 vaga", "Área de lazer completa"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Luxury Residence Moema"
  },
  {
    id: 2,
    image: hero2,
    title: "Grand Tower Vila Olimpia",
    subtitle: "Em Obras",
    description: "Torre premium com vista panorâmica da cidade",
    bedrooms: "2 ou 3 quartos",
    location: "Vila Olímpia, Zona Sul",
    features: ["Varanda gourmet", "2 vagas", "Rooftop exclusivo"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Grand Tower Vila Olimpia"
  },
  {
    id: 3,
    image: hero3,
    title: "Elite Residence Tatuapé",
    subtitle: "Lançamento",
    description: "Elegância e modernidade na Zona Leste",
    bedrooms: "1 ou 2 quartos",
    location: "Tatuapé, Zona Leste",
    features: ["Opção de varanda", "Academia premium", "Coworking"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Elite Residence Tatuapé"
  },
  {
    id: 4,
    image: hero4,
    title: "Premium Park Lapa",
    subtitle: "Lançamento",
    description: "Residencial com área verde e lazer completo",
    bedrooms: "2 quartos",
    location: "Lapa, Zona Oeste",
    features: ["Com varanda", "1 vaga", "Piscina com raia"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Premium Park Lapa"
  },
  {
    id: 5,
    image: hero5,
    title: "Luxury Living Santana",
    subtitle: "Em Obras",
    description: "Apartamentos de alto padrão na Zona Norte",
    bedrooms: "1 ou 2 quartos",
    location: "Santana, Zona Norte",
    features: ["Opção de varanda", "Spa", "Salão de festas"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Luxury Living Santana"
  },
  {
    id: 6,
    image: hero6,
    title: "Sky Residence Vila Madalena",
    subtitle: "Lançamento",
    description: "Vista privilegiada no bairro mais charmoso de SP",
    bedrooms: "1 ou 2 quartos",
    location: "Vila Madalena, Zona Oeste",
    features: ["Varanda premium", "Pet place", "Bike sharing"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Sky Residence Vila Madalena"
  },
  {
    id: 7,
    image: hero7,
    title: "Fitness Tower Brooklin",
    subtitle: "Lançamento",
    description: "Residencial focado em bem-estar e qualidade de vida",
    bedrooms: "1 ou 2 quartos",
    location: "Brooklin, Zona Sul",
    features: ["Academia completa", "Spa wellness", "Opção de varanda"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Fitness Tower Brooklin"
  },
  {
    id: 8,
    image: hero8,
    title: "Wellness Residence Jardins",
    subtitle: "Em Obras",
    description: "Spa residencial com tratamentos exclusivos",
    bedrooms: "2 ou 3 quartos",
    location: "Jardins, Zona Sul",
    features: ["Spa premium", "Sauna", "Massoterapia"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Wellness Residence Jardins"
  },
  {
    id: 9,
    image: hero9,
    title: "Social Club Pinheiros",
    subtitle: "Lançamento",
    description: "Espaços de convivência e entretenimento premium",
    bedrooms: "1 ou 2 quartos",
    location: "Pinheiros, Zona Oeste",
    features: ["Salão de festas", "Bar premium", "Lounge"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Social Club Pinheiros"
  },
  {
    id: 10,
    image: hero10,
    title: "Work Residence Faria Lima",
    subtitle: "Lançamento",
    description: "Apartamentos com home office integrado",
    bedrooms: "1 ou 2 quartos",
    location: "Faria Lima, Zona Sul",
    features: ["Coworking", "Salas de reunião", "Internet fibra"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Work Residence Faria Lima"
  },
  {
    id: 11,
    image: hero11,
    title: "Family Park Mooca",
    subtitle: "Em Obras",
    description: "Residencial pensado para toda a família",
    bedrooms: "2 ou 3 quartos",
    location: "Mooca, Zona Leste",
    features: ["Playground premium", "Brinquedoteca", "Área kids"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Family Park Mooca"
  },
  {
    id: 12,
    image: hero12,
    title: "Grand Entrance Itaim",
    subtitle: "Lançamento",
    description: "Lobby de entrada impressionante e sofisticado",
    bedrooms: "2 ou 3 quartos",
    location: "Itaim Bibi, Zona Sul",
    features: ["Concierge 24h", "Lobby premium", "Valet parking"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Grand Entrance Itaim"
  },
  {
    id: 13,
    image: hero13,
    title: "Master Suite Vila Nova",
    subtitle: "Lançamento",
    description: "Suítes master com acabamentos de primeira linha",
    bedrooms: "2 ou 3 quartos",
    location: "Vila Nova Conceição, Zona Sul",
    features: ["Suíte master", "Walk-in closet", "Banheira premium"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Master Suite Vila Nova"
  },
  {
    id: 14,
    image: hero14,
    title: "Green Garage Perdizes",
    subtitle: "Lançamento",
    description: "Garagem inteligente com carregadores elétricos",
    bedrooms: "1 ou 2 quartos",
    location: "Perdizes, Zona Oeste",
    features: ["Garagem tech", "Carregador elétrico", "Sistema smart"],
    ctaText: "Conheça",
    whatsappLink: "https://wa.me/+5511910712121?text=Olá! Tenho interesse no Green Garage Perdizes"
  }
];

const HeroCarousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);

  useEffect(() => {
    if (!isPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <section id="home" className="relative h-screen overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={currentSlideData.image}
          alt={currentSlideData.title}
          className="w-full h-full object-cover transition-all duration-1000 saturate-110 contrast-110 brightness-105"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-primary/60 via-primary/40 to-primary/70" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 h-full flex items-center">
        <div className="max-w-2xl text-white animate-fade-in-up">
          {/* Status Badge */}
          <div className="inline-block bg-accent text-accent-foreground px-4 py-2 rounded-full text-sm font-semibold mb-4">
            {currentSlideData.subtitle}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-6xl font-serif font-bold mb-4 text-balance">
            {currentSlideData.title}
          </h1>

          {/* Description */}
          <p className="text-xl mb-6 text-white/90">
            {currentSlideData.description}
          </p>

          {/* Features */}
          <div className="mb-8 space-y-2">
            <div className="flex items-center gap-2 text-white/90">
              <Home size={18} />
              <span>{currentSlideData.bedrooms}</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <MapPin size={18} />
              <span>{currentSlideData.location}</span>
            </div>
            <div className="flex flex-wrap gap-2 mt-3">
              {currentSlideData.features.map((feature, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-white/20 backdrop-blur-sm rounded-full text-sm"
                >
                  {feature}
                </span>
              ))}
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="btn-hero"
              onClick={() => window.open(currentSlideData.whatsappLink, '_blank')}
            >
              {currentSlideData.ctaText}
            </Button>
            <Button className="btn-outline-hero">
              Ver Planta
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 p-3 rounded-full transition-all duration-300 z-10"
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
      >
        <ChevronLeft className="text-white" size={24} />
      </button>
      
      <button
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm hover:bg-white/30 p-3 rounded-full transition-all duration-300 z-10"
        onMouseEnter={() => setIsPlaying(false)}
        onMouseLeave={() => setIsPlaying(true)}
      >
        <ChevronRight className="text-white" size={24} />
      </button>

      {/* Slide Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-10">
        {slides.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-3 h-3 rounded-full transition-all duration-300 ${
              index === currentSlide
                ? "bg-accent scale-125"
                : "bg-white/50 hover:bg-white/70"
            }`}
            onMouseEnter={() => setIsPlaying(false)}
            onMouseLeave={() => setIsPlaying(true)}
          />
        ))}
      </div>

      {/* Slide Counter */}
      <div className="absolute bottom-8 right-8 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-white text-sm z-10">
        {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
      </div>
    </section>
  );
};

export default HeroCarousel;
