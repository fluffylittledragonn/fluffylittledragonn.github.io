import { useEffect } from 'react';

// Simple analytics tracking component
const Analytics = () => {
  // Track button clicks and important events
  const trackEvent = (eventName, properties = {}) => {
    // This can be connected to Google Analytics, Mixpanel, etc.
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('event', eventName, properties);
    }
    
    // Also log for development
    if (process.env.NODE_ENV === 'development') {
      console.log('Analytics Event:', eventName, properties);
    }
  };

  // Track page views
  const trackPageView = (page) => {
    if (typeof window !== 'undefined' && window.gtag) {
      window.gtag('config', 'GA_MEASUREMENT_ID', {
        page_title: page,
        page_location: window.location.href
      });
    }
  };

  // Attach event listeners to important buttons
  useEffect(() => {
    const attachTracking = () => {
      // Track CTA button clicks
      const ctaButtons = document.querySelectorAll('button');
      ctaButtons.forEach(button => {
        if (button.textContent.includes('Find Women') || 
            button.textContent.includes('Get Started') ||
            button.textContent.includes('Start Free')) {
          button.addEventListener('click', () => {
            trackEvent('cta_click', {
              button_text: button.textContent,
              section: button.closest('section')?.id || 'unknown'
            });
          });
        }
      });

      // Track pricing plan clicks
      const pricingButtons = document.querySelectorAll('#pricing button');
      pricingButtons.forEach(button => {
        button.addEventListener('click', () => {
          trackEvent('pricing_plan_click', {
            plan: button.closest('.relative')?.querySelector('h3')?.textContent || 'unknown'
          });
        });
      });

      // Track FAQ interactions
      const faqButtons = document.querySelectorAll('#faq button');
      faqButtons.forEach(button => {
        button.addEventListener('click', () => {
          trackEvent('faq_click', {
            question: button.querySelector('h3')?.textContent || 'unknown'
          });
        });
      });
    };

    // Attach tracking after component mounts
    setTimeout(attachTracking, 1000);
  }, []);

  return null; // This component doesn't render anything
};

export default Analytics;