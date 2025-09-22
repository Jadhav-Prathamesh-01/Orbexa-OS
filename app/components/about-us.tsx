export function AboutUs() {
  const features = [
    {
      title: "Advanced AI Systems",
      description: "We develop cutting-edge artificial intelligence technologies that push the boundaries of what's possible.",
      icon: "🧠"
    },
    {
      title: "Research Excellence",
      description: "Our team of world-class researchers continuously innovate and publish groundbreaking work in AI.",
      icon: "🔬"
    },
    {
      title: "Ethical Development",
      description: "We're committed to building AI systems that are safe, fair, and beneficial to all of humanity.",
      icon: "⚖️"
    },
    {
      title: "Global Impact",
      description: "Our technologies are used by millions worldwide to solve real-world problems and improve lives.",
      icon: "🌍"
    }
  ];

  const stats = [
    { number: "500+", label: "Research Papers Published" },
    { number: "50+", label: "Countries Served" },
    { number: "1M+", label: "Developers Using Our APIs" },
    { number: "99.9%", label: "Uptime Guarantee" }
  ];

  return (
    <section id="about-us" className="py-24 px-8 lg:px-16 bg-black">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-20">
          <h2 className="text-white text-4xl lg:text-5xl font-bold mb-6">
            About Orbexa OS
          </h2>
          <p className="text-gray-300 text-xl max-w-3xl mx-auto leading-relaxed">
            We're building the future of artificial intelligence, creating systems that are not just intelligent, 
            but also safe, ethical, and beneficial to humanity. Our mission is to solve intelligence and use it 
            to make the world a better place.
          </p>
        </div>

            {/* Mission Statement */}
            <div id="our-mission" className="bg-gray-900/50 rounded-3xl p-12 mb-20 border border-gray-800">
              <div className="max-w-4xl mx-auto text-center">
                <h3 className="text-white text-3xl font-bold mb-6">
                  Our Mission
                </h3>
            <p className="text-gray-300 text-lg leading-relaxed mb-8">
              To build AI systems that are not only powerful and capable, but also aligned with human values. 
              We believe that artificial intelligence should augment human capabilities, not replace them, 
              and we're committed to developing technologies that benefit everyone.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button 
                onClick={() => document.getElementById('our-vision')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-white text-black px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-all duration-200 hover:scale-105"
              >
                Learn More About Us
              </button>
            </div>
          </div>
        </div>

        {/* Our Vision - Specialized Linux Distribution */}
        <div id="our-vision" className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-3xl p-12 mb-20 border border-blue-800/30">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-12">
              <h3 className="text-white text-3xl font-bold mb-6">
                Our Vision: AI-Native Operating System
              </h3>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-black/40 rounded-2xl p-8 border border-gray-700">
              <p className="text-gray-200 text-lg leading-relaxed mb-8 text-center">
                The concept is to develop a specialized, high-performance Linux distribution with Artificial Intelligence (AI) 
                deeply integrated at the kernel and core service levels. This "AI-native" OS would be engineered specifically 
                for controlling robotics, IoT devices, and other physical hardware, with a potential focus on the high-growth 
                mobile and cybersecurity sectors.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
                <div className="text-center">
                  <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🤖</span>
                  </div>
                  <h4 className="text-white text-xl font-semibold mb-3">Robotics Control</h4>
                  <p className="text-gray-400 text-sm">
                    Advanced AI integration for precise robotic control and automation systems.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🌐</span>
                  </div>
                  <h4 className="text-white text-xl font-semibold mb-3">IoT Management</h4>
                  <p className="text-gray-400 text-sm">
                    Intelligent management of connected devices and smart infrastructure.
                  </p>
                </div>
                
                <div className="text-center">
                  <div className="w-16 h-16 bg-green-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                    <span className="text-2xl">🔒</span>
                  </div>
                  <h4 className="text-white text-xl font-semibold mb-3">Cybersecurity</h4>
                  <p className="text-gray-400 text-sm">
                    Built-in security features and AI-powered threat detection capabilities.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {features.map((feature, index) => (
            <div key={index} className="text-center group">
              <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-6 group-hover:bg-blue-500/30 transition-colors">
                <span className="text-2xl">{feature.icon}</span>
              </div>
              <h4 className="text-white text-xl font-semibold mb-4">
                {feature.title}
              </h4>
              <p className="text-gray-400 text-sm leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
