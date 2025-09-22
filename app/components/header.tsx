import { useEffect, useState } from "react";

export function Header() {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Show header when scrolling up, hide when scrolling down
      if (currentScrollY < lastScrollY || currentScrollY < 100) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
      
      setLastScrollY(currentScrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [lastScrollY]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-md border-b border-gray-800 transition-transform duration-300 ${
        isVisible ? 'translate-y-0' : '-translate-y-full'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center space-x-8">
            <div className="text-white text-xl font-medium">
              Orbexa OS
            </div>
            
            {/* Navigation */}
            <nav className="hidden md:flex space-x-8">
              <button 
                onClick={() => scrollToSection('market-sizing')}
                className="text-white hover:text-gray-300 transition-colors"
              >
                Growth
              </button>
              <button 
                onClick={() => scrollToSection('competitive-analysis')}
                className="text-white hover:text-gray-300 transition-colors"
              >
                Comparison
              </button>
              <button 
                onClick={() => scrollToSection('about-us')}
                className="text-white hover:text-gray-300 transition-colors"
              >
                About
              </button>
              <button 
                onClick={() => scrollToSection('contact-us')}
                className="text-white hover:text-gray-300 transition-colors"
              >
                Contact Us
              </button>
            </nav>
          </div>
        </div>
      </div>
    </header>
  );
}
