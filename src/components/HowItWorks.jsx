import { Target, MessageSquare, Heart, ArrowRight } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      number: "01",
      icon: <Target className="h-10 w-10" />,
      title: "AI Hunts While You Sleep",
      description: "No more swiping for hours. Our AI scans thousands of profiles 24/7 to find exactly your type. She's out there - we'll find her.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      number: "02", 
      icon: <MessageSquare className="h-10 w-10" />,
      title: "Messages That Actually Work",
      description: "Stop getting ghosted. Our AI uses data from millions of conversations to craft messages that get responses. Real pickup lines that actually land.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      number: "03",
      icon: <Heart className="h-10 w-10" />,
      title: "Wake Up to Real Matches",
      description: "Your phone buzzes with actual responses. Not bots, not scams - real women who want to talk. You take it from here, Romeo.",
      gradient: "from-green-500 to-emerald-500"
    }
  ];

  return (
    <section id="how-it-works" className="py-20 bg-white relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute top-20 left-1/4 w-64 h-64 bg-purple-200/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-blue-200/20 rounded-full blur-3xl"></div>

      <div className="max-w-[1280px] mx-auto px-6 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Escape the Rigged Game
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dating apps profit from keeping you single. Their algorithms are designed to extract maximum cash from your desperation. Time to flip the script.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, index) => (
              <div key={index} className="relative">
                {/* Mobile arrow */}
                {index < steps.length - 1 && (
                  <div className="lg:hidden flex justify-center mt-8 mb-8">
                    <ArrowRight className="h-6 w-6 text-gray-400" />
                  </div>
                )}

                <div className="text-center relative z-10">
                  {/* Step number */}
                  <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br ${step.gradient} text-white font-bold text-xl mb-6 shadow-lg`}>
                    {step.number}
                  </div>

                  {/* Icon */}
                  <div className={`inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br ${step.gradient} text-white mb-6 shadow-lg hover:scale-110 transition-transform`}>
                    {step.icon}
                  </div>

                  {/* Content */}
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-600 leading-relaxed max-w-sm mx-auto">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Demo section */}
        <div className="mt-20 text-center">
          <h3 className="text-3xl font-bold text-gray-900 mb-8">
            Watch The Magic Happen
          </h3>
          
          <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-black rounded-2xl p-1 max-w-4xl mx-auto shadow-2xl">
            <div className="bg-white rounded-xl overflow-hidden">
              {/* Browser chrome */}
              <div className="bg-gray-100 p-4 flex items-center gap-2">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-500"></div>
                  <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                  <div className="w-3 h-3 rounded-full bg-green-500"></div>
                </div>
                <div className="flex-1 flex justify-center">
                  <div className="bg-white rounded px-4 py-2 text-sm text-gray-500">cupid.ai</div>
                </div>
              </div>

              {/* Demo content */}
              <div className="p-8 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 min-h-[300px] flex items-center justify-center">
                <div className="text-center">
                  <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-purple-500 to-pink-500 rounded-3xl animate-float flex items-center justify-center">
                    <MessageSquare className="h-10 w-10 text-white" />
                  </div>
                  <div className="space-y-3">
                    <div className="h-4 bg-gray-200 rounded w-64 mx-auto animate-pulse"></div>
                    <div className="h-4 bg-gray-200 rounded w-48 mx-auto animate-pulse" style={{ animationDelay: '0.5s' }}></div>
                    <div className="h-4 bg-gray-200 rounded w-56 mx-auto animate-pulse" style={{ animationDelay: '1s' }}></div>
                  </div>
                  <div className="mt-8 text-lg font-medium text-gray-500">
                    AI writing messages that actually get replies...
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Stats */}
          <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">87%</div>
              <div className="text-gray-600">Response Rate</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">47K+</div>
              <div className="text-gray-600">Messages Sent</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">20+</div>
              <div className="text-gray-600">Hours Saved/Week</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-gray-900 mb-2">1,240</div>
              <div className="text-gray-600">Dates This Month</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;