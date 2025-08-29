import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section id="home" className="relative min-h-screen bg-gradient-to-b from-white via-gray-50/50 to-white overflow-hidden">
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-1/4 w-[300px] sm:w-[400px] lg:w-[500px] h-[300px] sm:h-[400px] lg:h-[500px] bg-purple-200/30 rounded-full blur-3xl"></div>
        <div className="absolute top-40 right-1/4 w-[250px] sm:w-[350px] lg:w-[400px] h-[250px] sm:h-[350px] lg:h-[400px] bg-blue-200/30 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/3 w-[350px] sm:w-[500px] lg:w-[600px] h-[350px] sm:h-[500px] lg:h-[600px] bg-pink-200/30 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-[1280px] mx-auto px-6 pt-32 pb-20">
        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 bg-gray-100/80 backdrop-blur rounded-full">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-[13px] font-medium text-gray-700">Join 2,847+ men getting real results</span>
          </div>

          {/* Social media logos */}
          <div className="flex items-center justify-center gap-6 mb-8">
            {/* Instagram logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-gradient-to-br from-pink-500 via-red-500 to-yellow-500 rounded-2xl p-2.5 shadow-lg">
                <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-700">Instagram</span>
            </div>

            <div className="text-gray-400">+</div>

            {/* Facebook logo */}
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#1877F2] rounded-2xl p-2.5 shadow-lg">
                <svg className="w-full h-full text-white" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </div>
              <span className="text-sm font-medium text-gray-700">Facebook</span>
            </div>
          </div>

          <h1 className="text-[60px] lg:text-[100px] font-bold leading-[0.9] tracking-[-0.02em] mb-8">
            <span className="text-gray-900">Automate to</span>
            <br />
            <span className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent">
              Find Love
            </span>
          </h1>

          <p className="text-xl lg:text-2xl text-gray-600 max-w-4xl mx-auto mb-12 leading-relaxed">
            AI Automation to look for the women of your dreams on Instagram and Facebook.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-6">
            <Button size="lg" className="group px-8 py-4 text-lg">
              Find Women Now
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg group">
              <Play className="mr-2 h-5 w-5" />
              Watch How It Works
            </Button>
          </div>

          <div className="text-sm text-gray-500 flex items-center justify-center gap-2">
            <span>✓ No credit card required to start</span>
          </div>
        </div>

        <div 
          className="relative mt-20 mx-auto max-w-5xl"
          style={{
            transform: `perspective(1000px) rotateX(${mousePosition.y * 0.1}deg) rotateY(${mousePosition.x * 0.1}deg)`
          }}
        >
          <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-gradient-to-br from-gray-900 via-gray-800 to-black p-1">
            <div className="bg-white rounded-xl overflow-hidden">
              <div className="bg-gray-100 p-3 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white rounded px-4 py-1 text-xs text-gray-500">cupid.ai</div>
                </div>
              </div>
              <div className="bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 h-[400px] relative overflow-hidden">
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl animate-float flex items-center justify-center">
                      <ArrowRight className="h-8 w-8 text-white" />
                    </div>
                    <div className="h-4 w-48 bg-gray-200 rounded mb-2"></div>
                    <div className="h-3 w-32 bg-gray-200 rounded mx-auto"></div>
                    <div className="mt-6 text-lg font-medium text-gray-500">
                      AI finding and messaging women...
                    </div>
                  </div>
                </div>
                <div className="absolute bottom-8 left-8 w-32 h-32 bg-blue-400/20 rounded-full blur-2xl"></div>
                <div className="absolute top-8 right-8 w-40 h-40 bg-purple-400/20 rounded-full blur-2xl"></div>
              </div>
            </div>
          </div>
          
          <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-xl animate-float" style={{ animationDelay: '0.5s' }}></div>
          <div className="absolute -top-4 -left-4 w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-xl shadow-xl animate-float" style={{ animationDelay: '1s' }}></div>
          <div className="absolute top-1/2 -right-8 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full shadow-xl animate-float" style={{ animationDelay: '1.5s' }}></div>
        </div>

        <div className="mt-24 text-center">
          <p className="text-sm text-gray-500 mb-8">Trusted by men who are tired of getting ignored</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-60 grayscale">
            <div className="text-2xl font-bold text-gray-400">2,847+ users</div>
            <div className="text-2xl font-bold text-gray-400">87% response rate</div>
            <div className="text-2xl font-bold text-gray-400">47K+ messages sent</div>
            <div className="text-2xl font-bold text-gray-400">1,240 dates this month</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;