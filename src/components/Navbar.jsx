import { useState, useEffect } from 'react';
import logoBlack from '../assets/logoBlack.svg';
import { Button } from '@/components/ui/button';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Close menu when clicking a link
  const handleLinkClick = () => {
    setIsMenuOpen(false);
  };

  // Prevent body scroll when menu is open
  useEffect(() => {
    if (isMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-xl border-b border-gray-100">
        <div className="max-w-[1280px] mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-10">
              <a href="/" className="flex items-center">
                <img src={logoBlack} alt="Logo" className="h-8" style={{transform: "scale(1.5)"}} />
              </a>
              
              <div className="hidden lg:flex items-center gap-8">
                <a href="#how-it-works" className="text-[15px] font-medium text-gray-700 hover:text-black transition-colors">How It Works</a>
                <a href="#features" className="text-[15px] font-medium text-gray-700 hover:text-black transition-colors">Features</a>
                <a href="#testimonials" className="text-[15px] font-medium text-gray-700 hover:text-black transition-colors">Success Stories</a>
                <a href="#pricing" className="text-[15px] font-medium text-gray-700 hover:text-black transition-colors">Pricing</a>
                <a href="#faq" className="text-[15px] font-medium text-gray-700 hover:text-black transition-colors">FAQ</a>
              </div>
            </div>

            <div className="hidden lg:flex items-center gap-4">
              <Button variant="ghost">Log in</Button>
              <Button>Find Women Now</Button>
            </div>

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden relative z-50 p-2 -mr-2"
              aria-label="Toggle menu"
            >
              <div className="relative w-6 h-6">
                <span className={`absolute block h-0.5 w-6 bg-gray-900 transform transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'rotate-45 top-3' : 'top-1'
                }`}></span>
                <span className={`absolute block h-0.5 w-6 bg-gray-900 top-3 transition-all duration-300 ease-in-out ${
                  isMenuOpen ? 'opacity-0' : 'opacity-100'
                }`}></span>
                <span className={`absolute block h-0.5 w-6 bg-gray-900 transform transition-all duration-300 ease-in-out ${
                  isMenuOpen ? '-rotate-45 top-3' : 'top-5'
                }`}></span>
              </div>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity duration-300 ease-in-out ${
          isMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={() => setIsMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-full sm:w-80 bg-white z-40 lg:hidden transform transition-transform duration-300 ease-in-out ${
          isMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full pt-20 px-6">
          <nav className="flex-1">
            <div className="flex flex-col gap-6">
              <a 
                href="#how-it-works" 
                onClick={handleLinkClick}
                className="text-2xl font-semibold text-gray-900 hover:text-purple-600 transition-colors"
              >
                How It Works
              </a>
              <a 
                href="#features" 
                onClick={handleLinkClick}
                className="text-2xl font-semibold text-gray-900 hover:text-purple-600 transition-colors"
              >
                Features
              </a>
              <a 
                href="#testimonials" 
                onClick={handleLinkClick}
                className="text-2xl font-semibold text-gray-900 hover:text-purple-600 transition-colors"
              >
                Success Stories
              </a>
              <a 
                href="#pricing" 
                onClick={handleLinkClick}
                className="text-2xl font-semibold text-gray-900 hover:text-purple-600 transition-colors"
              >
                Pricing
              </a>
              <a 
                href="#faq" 
                onClick={handleLinkClick}
                className="text-2xl font-semibold text-gray-900 hover:text-purple-600 transition-colors"
              >
                FAQ
              </a>
            </div>
          </nav>

          <div className="pb-8 border-t border-gray-200 pt-8">
            <div className="flex flex-col gap-3">
              <Button variant="outline" size="lg" className="w-full">
                Log in
              </Button>
              <Button size="lg" className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700">
                Find Women Now
              </Button>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-sm text-gray-500">
                Join 2,847+ men getting real results
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;