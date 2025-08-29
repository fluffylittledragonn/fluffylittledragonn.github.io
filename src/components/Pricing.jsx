import { useState } from 'react';
import { Check, ArrowRight, Zap, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Pricing = () => {
  const [billingPeriod, setBillingPeriod] = useState('monthly');

  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for testing the waters',
      monthlyPrice: 29,
      yearlyPrice: 24,
      credits: '100 credits/month',
      highlighted: false,
      features: [
        '100 AI-powered messages per month',
        'Basic profile matching',
        'Works on 2 platforms',
        'Response rate tracking',
        'Basic message templates',
        'Email support'
      ],
      cta: 'Start Free Trial',
      gradient: 'from-gray-600 to-gray-700'
    },
    {
      name: 'Pro',
      description: 'For men serious about results',
      monthlyPrice: 47,
      yearlyPrice: 39,
      credits: '500 credits/month',
      highlighted: true,
      popular: true,
      features: [
        '500 AI-powered messages per month',
        'Advanced AI matching algorithm',
        'All social platforms included',
        'Personalized message optimization',
        'A/B testing for messages',
        'Priority support',
        'Weekly performance reports',
        'Custom pickup line database'
      ],
      cta: 'Get Started Now',
      gradient: 'from-purple-600 via-pink-600 to-blue-600'
    },
    {
      name: 'Elite',
      description: 'Maximum results, no limits',
      monthlyPrice: 97,
      yearlyPrice: 79,
      credits: 'Unlimited credits',
      highlighted: false,
      features: [
        'Unlimited AI-powered messages',
        'VIP matching algorithm',
        'All platforms + exclusive features',
        'Personal success manager',
        'Real-time message optimization',
        'Custom AI training on your style',
        'Daily performance insights',
        'Priority in all queues',
        'White-glove onboarding'
      ],
      cta: 'Go Elite',
      gradient: 'from-yellow-600 to-orange-600'
    }
  ];

  const currentPrice = (plan) => {
    return billingPeriod === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice;
  };

  const savings = (plan) => {
    const monthlyCost = plan.monthlyPrice * 12;
    const yearlyCost = plan.yearlyPrice * 12;
    return Math.round(((monthlyCost - yearlyCost) / monthlyCost) * 100);
  };

  return (
    <section id="pricing" className="py-20 bg-white relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-50 via-pink-50 to-blue-50 opacity-30"></div>
      
      <div className="max-w-[1280px] mx-auto px-6 relative">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-pink-100 rounded-full mb-6">
            <Zap className="h-4 w-4 text-purple-600" />
            <span className="text-sm font-medium text-purple-900">Limited Time: Save 20% on yearly plans</span>
          </div>
          
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Investment That Pays In Dates
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8">
            Stop wasting money on apps that keep you single. Invest in AI that gets you laid.
          </p>

          {/* Billing toggle */}
          <div className="inline-flex items-center bg-gray-100 rounded-xl p-1 mb-12">
            <button
              onClick={() => setBillingPeriod('monthly')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                billingPeriod === 'monthly' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingPeriod('yearly')}
              className={`px-6 py-3 rounded-lg font-medium transition-all ${
                billingPeriod === 'yearly' 
                  ? 'bg-white text-gray-900 shadow-sm' 
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Yearly
              <span className="ml-2 text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        {/* Pricing cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div 
              key={index}
              className={`relative rounded-2xl ${
                plan.highlighted 
                  ? 'scale-105 shadow-2xl border-2 border-purple-500' 
                  : 'shadow-lg border border-gray-200'
              } bg-white overflow-hidden transition-all duration-300 hover:shadow-xl`}
            >
              {plan.popular && (
                <div className="absolute -top-5 -right-5 w-24 h-24">
                  <div className="absolute transform rotate-45 bg-gradient-to-r from-purple-600 to-pink-600 text-white text-xs font-bold py-1 right-[-35px] top-[20px] w-[120px] text-center">
                    POPULAR
                  </div>
                </div>
              )}

              <div className="p-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
                <p className="text-gray-600 mb-6">{plan.description}</p>
                
                <div className="flex items-baseline gap-2 mb-2">
                  <span className="text-5xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                    ${currentPrice(plan)}
                  </span>
                  <span className="text-gray-600">/{billingPeriod === 'monthly' ? 'mo' : 'mo'}</span>
                </div>
                
                {billingPeriod === 'yearly' && (
                  <div className="text-sm text-green-600 font-medium mb-4">
                    Save {savings(plan)}% vs monthly
                  </div>
                )}
                
                <div className="text-sm font-medium text-gray-700 mb-6 flex items-center gap-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                  {plan.credits}
                </div>

                <Button 
                  className={`w-full mb-6 ${
                    plan.highlighted 
                      ? 'bg-gradient-to-r from-purple-600 via-pink-600 to-blue-600 hover:shadow-lg' 
                      : ''
                  }`}
                  variant={plan.highlighted ? 'default' : 'outline'}
                >
                  {plan.cta}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>

                <div className="space-y-3">
                  {plan.features.map((feature, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm text-gray-700">{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Trust badges */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">87%</div>
            <div className="text-sm text-gray-600">Response Rate</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">2,847+</div>
            <div className="text-sm text-gray-600">Active Users</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">47K+</div>
            <div className="text-sm text-gray-600">Messages Sent</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-gray-900 mb-2">1,240</div>
            <div className="text-sm text-gray-600">Dates This Month</div>
          </div>
        </div>

        {/* Money back guarantee */}
        <div className="text-center bg-gradient-to-r from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-200">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
            <Check className="h-8 w-8 text-white" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            30-Day Money Back Guarantee
          </h3>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Try Cupid risk-free for 30 days. If you don't get more responses than you've ever had before, 
            we'll refund every penny. No questions asked. We only win when you win.
          </p>
        </div>

        {/* FAQ Link */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Questions about pricing?</p>
          <a href="#faq" className="text-purple-600 font-medium hover:text-purple-700 transition-colors">
            Check our FAQ →
          </a>
        </div>
      </div>
    </section>
  );
};

export default Pricing;