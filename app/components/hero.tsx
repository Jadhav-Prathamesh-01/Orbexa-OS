import { useEffect, useRef } from "react";

export function Hero() {
  const leftSideRef = useRef<HTMLDivElement>(null);
  const rightSideRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      if (leftSideRef.current && rightSideRef.current) {
        const scrollY = window.scrollY;
        const windowHeight = window.innerHeight;
        const rightSideHeight = rightSideRef.current.scrollHeight;
        
        // Calculate how much the right side has scrolled
        const scrollProgress = Math.min(scrollY / (rightSideHeight - windowHeight), 1);
        
        // Apply transform to left side based on scroll progress
        leftSideRef.current.style.transform = `translateY(${scrollProgress * 50}px)`;
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black">
      {/* Main content grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 min-h-screen">
        {/* Left side - Pinned content */}
        <div
          ref={leftSideRef}
          className="lg:sticky lg:top-0 lg:h-screen flex items-center justify-center p-8 lg:p-16 pt-32 lg:pt-24 transition-transform duration-300"
        >
          <div className="max-w-2xl animate-fade-in-up">
            {/* Main title */}
            <h1 className="text-white text-4xl lg:text-6xl font-bold mb-6 leading-tight">
            AI at the core. Peripherals at the edge. Intelligence everywhere.
            </h1>
            
            {/* Meta info */}
            <div className="flex items-center space-x-4 mb-8">
              <span className="text-gray-400 text-sm">Since 2024</span>
            </div>
            
            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <button 
                onClick={() => scrollToSection('our-mission')}
                className="text-white border border-gray-600 px-6 py-3 rounded-full font-medium hover:bg-gray-800 transition-all duration-200 hover:scale-105"
              >
                Learn more →
              </button>
              <button 
                onClick={() => scrollToSection('research-section')}
                className="bg-white text-black px-6 py-3 rounded-full font-medium hover:bg-gray-100 transition-all duration-200 hover:scale-105"
              >
                View Our Research
              </button>
            </div>
            
            {/* Main image */}
            <div className="mt-8">
              <div className="grid grid-cols-2 gap-4">
                <div className="aspect-square rounded-2xl overflow-hidden group">
                  <img 
                    src="/unnamed(9).jpg" 
                    alt="Before image"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="aspect-square rounded-2xl overflow-hidden group">
                  <img 
                    src="/unnamed(10).png" 
                    alt="After image"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Right side - Scrolling content */}
        <div ref={rightSideRef} className="p-8 lg:p-16 pt-32 lg:pt-24 space-y-8">
          <div className="space-y-6">
            <h2 className="text-white text-2xl font-bold mb-8">Latest Updates</h2>
            
            {/* Updating soon message */}
            <div className="flex items-center justify-center min-h-[400px]">
              <div className="text-center">
                <div className="text-6xl lg:text-8xl font-bold text-gray-600/30 mb-4">
                  Updating soon...
                </div>
                <div className="text-gray-400 text-lg">
                  Stay tuned for the latest updates
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
