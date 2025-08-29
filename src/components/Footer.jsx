import logoBlack from '../assets/logoBlack.svg';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Footer = () => {
  const footerLinks = {
    product: [
      { name: "How It Works", href: "#how-it-works" },
      { name: "Features", href: "#features" },
      { name: "Pricing", href: "#pricing" },
      { name: "Success Stories", href: "#testimonials" }
    ],
    support: [
      { name: "FAQ", href: "#faq" },
      { name: "Contact", href: "#contact" },
      { name: "Help Center", href: "#help" },
      { name: "Live Chat", href: "#chat" }
    ],
    legal: [
      { name: "Privacy Policy", href: "#privacy" },
      { name: "Terms of Service", href: "#terms" },
      { name: "Cookie Policy", href: "#cookies" },
      { name: "Refund Policy", href: "#refunds" }
    ]
  };

  return (
    <footer className="bg-white border-t border-gray-200">
      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600">
        <div className="max-w-4xl mx-auto px-6 text-center text-white">
          <h2 className="text-4xl lg:text-6xl font-bold mb-6">
            Stop Funding Your Own Rejection
          </h2>
          <p className="text-xl text-purple-100 mb-8 max-w-3xl mx-auto">
            2,847 men already escaped the matrix. They're getting laid while you're still swiping. 
            Every day you wait, the top 10% get further ahead.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
            <Button size="lg" className="group px-8 py-4 text-lg bg-gray-900 text-white hover:bg-gray-800">
              Get Your First Match Today
              <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-4 text-lg group text-black hover:text-black/50">
              See The Proof
            </Button>
          </div>
          <div className="flex flex-wrap justify-center gap-6 text-sm text-purple-100">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>No long-term commitment</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>Cancel anytime</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>3 free credits to start</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-400 rounded-full"></div>
              <span>87% response rate</span>
            </div>
          </div>
        </div>
      </section>

      {/* Main Footer */}
      <div className="max-w-[1280px] mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Logo and description */}
          <div className="lg:col-span-4">
            <div className="flex items-center mb-6">
              <img src={logoBlack} alt="Cupid" className="h-8" />
            </div>
            <p className="text-gray-600 mb-6 max-w-sm">
              The AI that breaks you out of dating app prison. Stop playing their rigged game. Start winning.
            </p>
            <div className="flex flex-col gap-2 text-sm text-gray-500">
              <div>2,847+ men escaped the matrix</div>
              <div>87% response rate vs 0.6% on apps</div>
              <div>3 free credits - results before payment</div>
            </div>
          </div>

          {/* Links */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Product</h3>
              <ul className="space-y-3">
                {footerLinks.product.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-600 hover:text-gray-900 transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Support</h3>
              <ul className="space-y-3">
                {footerLinks.support.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-600 hover:text-gray-900 transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-semibold text-gray-900 mb-4">Legal</h3>
              <ul className="space-y-3">
                {footerLinks.legal.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="text-gray-600 hover:text-gray-900 transition-colors">
                      {link.name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-2">
            <h3 className="font-semibold text-gray-900 mb-4">Stay Updated</h3>
            <p className="text-gray-600 text-sm mb-4">
              Get the messages that actually work. No spam, just game.
            </p>
            <div className="flex flex-col gap-2">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="px-4 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <Button size="sm" className="text-sm">
                Subscribe
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-200 py-6">
        <div className="max-w-[1280px] mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-500 text-sm">
            © 2024 Cupid AI. All rights reserved.
          </div>
          <div className="flex items-center gap-6 text-sm">
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">How It Works</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Success Stories</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">FAQ</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Contact</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Terms</a>
            <span className="text-gray-300">|</span>
            <a href="#" className="text-gray-500 hover:text-gray-900 transition-colors">Privacy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;