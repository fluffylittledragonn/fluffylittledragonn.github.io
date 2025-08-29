import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: "Marcus Thompson",
      age: 28,
      occupation: "Software Engineer",
      quote: "Dating apps gave me nothing for 2 years. First week with Cupid? 15 real conversations. This shit actually works.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face",
      beforeAfter: {
        before: '"Hey beautiful" (Ignored)',
        after: '"I noticed you\'re into photography too - that shot of downtown at sunset was incredible. What camera do you use?" (Response within 2 hours)'
      }
    },
    {
      name: "Alex Rivera",
      age: 24,
      occupation: "Marketing Manager", 
      quote: "No more settling for scraps. I'm talking to women I thought were out of my league. Turns out they weren't - I just needed the right approach.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face",
      beforeAfter: {
        before: '"What\'s up?" (Seen, no response)',
        after: '"Your travel photos from Japan are amazing! I\'m planning a trip there next year - any hidden gems you\'d recommend?" (Replied in 30 minutes)'
      }
    },
    {
      name: "Jake Morrison",
      age: 31,
      occupation: "Business Owner",
      quote: "20 hours a week swiping got me nowhere. 20 minutes with Cupid got me 3 dates this week. Do the math.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face",
      beforeAfter: {
        before: '"How was your weekend?" (No response)',
        after: '"I saw you\'re a yoga instructor - I just started practicing and would love some beginner tips. What style do you recommend?" (Started a 3-hour conversation)'
      }
    },
    {
      name: "David Chen",
      age: 26,
      occupation: "Graphic Designer",
      quote: "I was invisible on apps for years. Now women message ME back excited to talk. Cupid changed everything.",
      rating: 5,
      image: "https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=150&h=150&fit=crop&crop=face",
      beforeAfter: {
        before: '"Hi there 😊" (Left on read)',
        after: '"Your art pieces are incredible! The color palette in your latest piece reminds me of Rothko - are you inspired by abstract expressionism?" (Led to a coffee date)'
      }
    }
  ];

  const stats = [
    { number: "2,847", label: "Men Getting Laid" },
    { number: "47,293", label: "Messages Sent" },
    { number: "87%", label: "Response Rate" },
    { number: "1,240", label: "Dates This Month" }
  ];

  return (
    <section id="testimonials" className="py-20 bg-gray-50">
      <div className="max-w-[1280px] mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            From Ghosted to Getting Dates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-12">
            These guys escaped the dating app matrix. They stopped playing a rigged game and started winning.
          </p>

          {/* Stats bar */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl lg:text-4xl font-bold bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 bg-clip-text text-transparent mb-2">
                  {stat.number}
                </div>
                <div className="text-gray-600 font-medium">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100">
              <div className="flex items-start gap-4 mb-6">
                <img 
                  src={testimonial.image} 
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <h4 className="font-semibold text-gray-900">{testimonial.name}</h4>
                    <span className="text-gray-500">•</span>
                    <span className="text-gray-500">{testimonial.age}</span>
                  </div>
                  <p className="text-gray-600 text-sm">{testimonial.occupation}</p>
                </div>
                <div className="flex gap-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
              </div>

              <Quote className="h-6 w-6 text-purple-500 mb-4" />
              <p className="text-gray-700 mb-6 text-lg leading-relaxed">
                "{testimonial.quote}"
              </p>

              {/* Before/After example */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-xl p-4">
                <div className="text-sm font-medium text-gray-900 mb-3">Message Comparison:</div>
                <div className="space-y-3">
                  <div className="bg-red-100 rounded-lg p-3">
                    <div className="text-xs font-medium text-red-800 mb-1">Before Cupid:</div>
                    <div className="text-sm text-red-700">{testimonial.beforeAfter.before}</div>
                  </div>
                  <div className="bg-green-100 rounded-lg p-3">
                    <div className="text-xs font-medium text-green-800 mb-1">After Cupid:</div>
                    <div className="text-sm text-green-700">{testimonial.beforeAfter.after}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Success metric highlight */}
        <div className="text-center bg-gradient-to-br from-purple-600 via-pink-600 to-blue-600 rounded-2xl p-8 text-white">
          <div className="text-4xl font-bold mb-4">Bottom 80% → Top 20%</div>
          <div className="text-xl font-medium mb-2">Where our users go in the dating hierarchy</div>
          <div className="text-purple-100">Stop competing for scraps. Start getting what you deserve.</div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;