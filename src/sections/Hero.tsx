import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface HeroProps {
  onExplore: () => void;
}

export const Hero = ({ onExplore }: HeroProps) => {
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    // Preload hero image
    const img = new Image();
    img.src = './images/hero.png';
    img.onload = () => setIsLoaded(true);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-16 overflow-hidden"
      aria-label="Section principale"
    >
      {/* Background Image */}
      <div
        className={`absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-700 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ backgroundImage: 'url(./images/hero.png)' }}
      >
        {/* Fallback color while loading */}
        <div className="absolute inset-0 bg-[#111] -z-10" />
      </div>

      {/* Gradient Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background: 'linear-gradient(to bottom, rgba(10,10,10,0.6) 0%, rgba(10,10,10,0.9) 100%)',
        }}
        aria-hidden="true"
      />

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <h1 className="font-['Orbitron'] text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-4 tracking-wide drop-shadow-lg">
          LMCYCLE
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-white/90 mb-8 font-light drop-shadow-md">
          Vélos Enfants Sécurisés & Design pour Petits Aventuriers
        </p>
        <Button
          onClick={onExplore}
          size="lg"
          className="bg-[#00ff41] hover:bg-[#00ffff] text-black font-bold text-lg px-8 py-6 rounded-md shadow-[0_0_15px_rgba(0,255,65,0.4)] hover:shadow-[0_0_25px_rgba(0,255,255,0.6)] transition-all hover:-translate-y-1"
        >
          Voir la Collection
        </Button>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-8 h-8 text-white/60" />
      </div>
    </section>
  );
};
