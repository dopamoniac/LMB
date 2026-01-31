import { useState } from 'react';
import { Menu, X, ShoppingCart, Ruler } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  cartCount: number;
  onCartClick: () => void;
  onNavigate: (section: string) => void;
}

const navLinks = [
  { id: 'home', label: 'Accueil' },
  { id: 'catalogue', label: 'Collection' },
  { id: 'sizeGuide', label: 'Guide Tailles', icon: Ruler, highlight: true },
  { id: 'about', label: 'À Propos' },
  { id: 'contact', label: 'Contact' },
];

export const Navigation = ({ cartCount, onCartClick, onNavigate }: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const handleNavClick = (sectionId: string) => {
    onNavigate(sectionId);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-[1000] backdrop-blur-xl bg-[rgba(10,10,10,0.9)] border-b border-[rgba(255,255,255,0.1)] transition-all duration-300">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('home')}
            className="font-['Orbitron'] text-2xl font-black tracking-wider bg-gradient-to-r from-[#00ffff] to-[#8a2be2] bg-clip-text text-transparent"
            aria-label="LMCYCLE - Retour à l'accueil"
          >
            LMCYCLE
          </button>

          {/* Desktop Navigation */}
          <ul className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <button
                  onClick={() => handleNavClick(link.id)}
                  className={`text-sm font-medium uppercase tracking-wide transition-colors flex items-center gap-1 ${
                    link.highlight
                      ? 'text-[#00ff41] hover:text-[#00ff41]/80'
                      : 'text-white hover:text-[#00ffff]'
                  }`}
                >
                  {link.icon && <link.icon className="w-4 h-4" />}
                  {link.label}
                </button>
              </li>
            ))}
            <li>
              <button
                onClick={onCartClick}
                className="relative text-white hover:text-[#00ffff] transition-colors"
                aria-label={`Panier (${cartCount} articles)`}
              >
                <ShoppingCart className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 w-5 h-5 bg-[#00ff41] text-[#0a0a0a] text-xs font-bold rounded-full flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </li>
          </ul>

          {/* Mobile Menu Toggle */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden text-white"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label={isMobileMenuOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={isMobileMenuOpen}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </Button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden fixed inset-0 top-16 bg-[#0a0a0a] border-l border-[#333] transition-transform duration-300 ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        style={{ left: '20%' }}
      >
        <ul className="flex flex-col p-6 gap-4">
          {navLinks.map((link) => (
            <li key={link.id}>
              <button
                onClick={() => handleNavClick(link.id)}
                className={`w-full text-left text-lg font-medium py-2 flex items-center gap-2 ${
                  link.highlight ? 'text-[#00ff41]' : 'text-white'
                }`}
              >
                {link.icon && <link.icon className="w-5 h-5" />}
                {link.label}
              </button>
            </li>
          ))}
          <li className="pt-4 border-t border-[#333]">
            <button
              onClick={() => {
                onCartClick();
                setIsMobileMenuOpen(false);
              }}
              className="w-full text-left text-lg font-medium py-2 text-white flex items-center gap-2"
            >
              <ShoppingCart className="w-5 h-5" />
              Panier ({cartCount})
            </button>
          </li>
        </ul>
      </div>
    </nav>
  );
};
