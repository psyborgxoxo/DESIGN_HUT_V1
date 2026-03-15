import React, { useEffect, useRef } from 'react';

function PricingSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    // Intersection observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = cardRefs.current.filter(Boolean);
            cards.forEach((card, index) => {
              if (card) {
                setTimeout(() => {
                  card.style.opacity = '1';
                  card.style.transform = 'translateY(0)';
                }, index * 150);
              }
            });
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: '0px 0px -25% 0px',
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const pricingPackages = [
    {
      title: '1BHK Interior',
      price: '₹1.8L',
      description: 'Complete interior design package for compact living spaces.',
    },
    {
      title: '2BHK Interior',
      price: '₹2.5L',
      description: 'Modern and functional design for medium-sized homes.',
    },
    {
      title: 'Modular Kitchen',
      price: '₹70k+',
      description: 'Customizable modular kitchen solutions with premium finishes.',
    },
  ];

  return (
    <section id="pricing-packages" ref={sectionRef} className="relative py-16 md:py-28 bg-[#f5f5f5]">
      {/* Subtle background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <header className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-emerald-950 font-medium tracking-tight">
            Pricing Packages
          </h2>
          <p className="mt-4 md:mt-6 text-emerald-950 max-w-xl mx-auto text-base md:text-lg leading-relaxed">
            Affordable and transparent pricing tailored to your needs.
          </p>
        </header>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {pricingPackages.map((pkg, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className="group bg-emerald-950 backdrop-blur-md border border-white/10 rounded-2xl p-6 md:p-8 
                         hover:bg-emerald-800 hover:border-white/20 transition-all duration-500"
              style={{
                opacity: 0,
                transform: 'translateY(60px)',
                transition: 'opacity 0.8s ease-out, transform 0.8s ease-out',
              }}
            >
              <h3 className="font-serif text-xl md:text-2xl text-white mb-2 md:mb-3">{pkg.title}</h3>
              <p className="text-white text-2xl md:text-3xl font-bold mb-4 md:mb-5">{pkg.price}</p>
              <p className="text-white text-sm md:text-base leading-relaxed">{pkg.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default PricingSection;