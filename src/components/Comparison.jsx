import { Check, X, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Comparison = () => {
  const comparisons = [
    {
      service: "Dating App Premium",
      price: "$50-100/month",
      result: "Rigged algorithms keep you single",
      color: "from-red-500 to-red-600"
    },
    {
      service: "Dating Coach", 
      price: "$200-500/month",
      result: "'Just be yourself' bullshit",
      color: "from-orange-500 to-orange-600"
    },
    {
      service: "Cupid AI",
      price: "$47/month", 
      result: "87% response rate from real women",
      color: "from-green-500 to-green-600"
    }
  ];

  const benefits = [
    "3 free credits - see results before paying",
    "Cancel anytime - we win when you win", 
    "87% response rate or your money back",
    "24/7 AI optimizing your game",
    "Escape every dating app's rigged system",
    "Database of millions of successful messages"
  ];

  return (
    <section id="comparison" className="py-20 bg-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 opacity-50"></div>
      
      <div className="max-w-[1280px] mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Stop Funding Your Own Rejection
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dating apps make billions keeping you desperate and single. Time to invest in technology that actually wants you to succeed.
          </p>
        </div>

        {/* Cost comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-16">
          {comparisons.map((item, index) => (
            <div 
              key={index} 
              className={`relative rounded-2xl p-6 ${index === 2 ? 'ring-2 ring-green-500 scale-105 lg:scale-110' : ''} bg-white shadow-lg hover:shadow-xl transition-all duration-300`}
            >
              {index === 2 && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Best Value
                </div>
              )}
              
              <div className={`h-2 rounded-full bg-gradient-to-r ${item.color} mb-6`}></div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">{item.service}</h3>
              <div className="text-3xl font-bold mb-4">
                <span className={`bg-gradient-to-r ${item.color} bg-clip-text text-transparent`}>
                  {item.price}
                </span>
              </div>
              
              <div className="flex items-start gap-2 mb-6">
                {index === 2 ? (
                  <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                ) : (
                  <X className="h-5 w-5 text-red-500 mt-0.5 flex-shrink-0" />
                )}
                <span className={`${index === 2 ? 'text-green-700' : 'text-red-700'} font-medium`}>
                  {item.result}
                </span>
              </div>
              
              {index === 2 && (
                <Button className="w-full group">
                  Start Free Trial
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Button>
              )}
            </div>
          ))}
        </div>

        {/* Value proposition */}
        <div className="bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl p-8 lg:p-12 text-center text-white mb-16">
          <h3 className="text-3xl font-bold mb-6">
            What's Your Love Life Actually Worth?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="text-2xl font-bold mb-2">20+ Hours Back</div>
              <div className="text-purple-100">Stop swiping, start living</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">87% Response Rate</div>
              <div className="text-purple-100">From women you actually want</div>
            </div>
            <div>
              <div className="text-2xl font-bold mb-2">Real Confidence</div>
              <div className="text-purple-100">From real results, not fake it</div>
            </div>
          </div>
          <p className="text-xl text-purple-100 mb-6">
            Less than one night at the bar. Way better results.
          </p>
          <Button size="lg" variant="outline" className="bg-white/10 border-white/20 text-white hover:bg-white/20">
            Start Getting Matches Now
          </Button>
        </div>

        {/* Benefits grid */}
        <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
            No BS, No Hidden Fees, Just Results
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-center gap-3">
                <div className="flex-shrink-0 w-6 h-6 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center">
                  <Check className="h-4 w-4 text-white" />
                </div>
                <span className="text-gray-700">{benefit}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Risk reversal */}
        <div className="text-center mt-12">
          <div className="inline-flex items-center gap-4 bg-green-100 rounded-2xl px-8 py-4 border border-green-200">
            <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center flex-shrink-0">
              <Check className="h-6 w-6 text-white" />
            </div>
            <div className="text-left">
              <div className="font-semibold text-green-900">We Only Win If You Win</div>
              <div className="text-green-700">3 free credits to start. No results? No payment. Simple.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Comparison;