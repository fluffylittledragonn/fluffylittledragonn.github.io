import { MessageCircle, Clock, TrendingUp, Globe, Target, Shield } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: <TrendingUp className="h-8 w-8" />,
      title: "87% Response Rate",
      description: "Dating apps give you a 0.6% match rate. We deliver 87% response rates. That's not a typo - that's escaping their rigged game.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Clock className="h-8 w-8" />,
      title: "Work Smarter, Not Desperate",
      description: "20+ hours saved per week. No more mindless swiping at 2am. Your AI wingman works 24/7 while you live your life.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Shield className="h-8 w-8" />,
      title: "Data-Backed Game",
      description: "Stop guessing what women want to hear. Our AI analyzes millions of conversations to know exactly what gets responses.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "Beyond The Dating App Prison",
      description: "Instagram, Facebook, everywhere women actually are. Dating apps are rigged against you - we help you play where you can win.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <Target className="h-8 w-8" />,
      title: "Your Type, Not Leftovers",
      description: "The top 10% of guys get 90% of matches on apps. Fuck that. Our AI finds YOUR type, not just whoever's desperate enough to swipe.",
      gradient: "from-indigo-500 to-purple-500"
    },
    {
      icon: <MessageCircle className="h-8 w-8" />,
      title: "Real Connections, Not Catfish",
      description: "We break the ice, you build the relationship. No fake profiles, no BS - just giving you the confidence to be yourself.",
      gradient: "from-pink-500 to-rose-500"
    }
  ];

  return (
    <section id="features" className="py-20 bg-gray-50">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            The Unfair Advantage You Deserve
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Dating apps deliberately sandbag your success to keep you paying. Time to level the playing field with AI that actually wants you to win.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.02] border border-gray-100"
            >
              <div className={`inline-flex p-4 rounded-2xl bg-gradient-to-br ${feature.gradient} mb-6 text-white group-hover:scale-110 transition-transform`}>
                {feature.icon}
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">
                {feature.title}
              </h3>
              
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>

              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity`}></div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4 bg-white rounded-2xl px-8 py-4 shadow-lg border border-gray-100">
            <div className="flex gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
            <span className="text-gray-700 font-medium">2,847+ men escaped the matrix</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;