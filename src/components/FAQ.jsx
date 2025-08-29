import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    {
      question: "How is this different from just using ChatGPT?",
      answer: "ChatGPT writes like a robot. We have a database of millions of real messages that actually got responses from real women. We know what makes her laugh vs. what makes her ghost. It's data-driven game, not generic AI bullshit."
    },
    {
      question: "Is this fake? Am I catfishing?", 
      answer: "Hell no. We break the ice, you build the relationship. Our AI analyzes her actual interests to craft genuine openers. Once she responds, it's all you. We're just your wingman who never strikes out on the opener."
    },
    {
      question: "What platforms does Cupid work on?",
      answer: "Every-fucking-where. Instagram, Facebook, Twitter, LinkedIn - wherever women actually are. Dating apps are rigged to keep you single and paying. We help you escape their prison and play where you can actually win."
    },
    {
      question: "How many women can I reach?",
      answer: "While you're sleeping, we're working. 100+ messages per day across all platforms. Other guys send 5-10 shitty 'hey' messages. You're playing a numbers game with actual quality. Scale meets substance."
    },
    {
      question: "What if this doesn't work for me?",
      answer: "Then you pay nothing. 3 free credits to start - see results before spending a dime. If you don't get responses in your first month, full refund. We only make money when you get dates. Simple."
    },
    {
      question: "How fast does this work?",
      answer: "First responses usually within 48 hours. By day 3-4, your phone's buzzing with actual conversations. Not matches that go nowhere - real women who want to talk. Most guys see 5x more responses in week one."
    },
    {
      question: "Will I get banned from platforms?",
      answer: "2+ years, zero bans. Our AI mimics natural human behavior - no spam, no mass messaging. We're just helping you reach women you'd message anyway, but actually doing it right. Smarter, not sketchy."
    },
    {
      question: "Is my data safe?",
      answer: "Bank-level encryption. Zero data sharing. You control everything - revoke access anytime. We're not Facebook selling your shit. We make money from your success, not your data. Your secrets are safe."
    }
  ];

  return (
    <section id="faq" className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Your Questions, Real Answers
          </h2>
          <p className="text-xl text-gray-600">
            No corporate BS. Just straight talk about getting results.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-2xl border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-8 py-6 text-left flex items-center justify-between hover:bg-gray-50 rounded-2xl transition-colors"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openIndex === index ? (
                    <ChevronUp className="h-5 w-5 text-gray-500" />
                  ) : (
                    <ChevronDown className="h-5 w-5 text-gray-500" />
                  )}
                </div>
              </button>
              
              {openIndex === index && (
                <div className="px-8 pb-6">
                  <div className="h-px bg-gradient-to-r from-purple-500 to-pink-500 mb-4"></div>
                  <p className="text-gray-600 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Still have questions CTA */}
        <div className="mt-16 text-center bg-white rounded-2xl p-8 shadow-lg border border-gray-200">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">
            Still Skeptical?
          </h3>
          <p className="text-gray-600 mb-6">
            Fair enough. Hit us up and we'll show you exactly how this works. No BS sales pitch.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="px-6 py-3 bg-gradient-to-br from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all">
              Contact Support
            </button>
            <button className="px-6 py-3 border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all">
              Schedule a Call
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FAQ;