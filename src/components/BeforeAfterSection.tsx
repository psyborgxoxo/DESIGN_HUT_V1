import React, { useEffect, useRef } from 'react';

function BeforeAfterSection() {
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

  const transformations = [
    {
      before: 'living-room-before.jpg',
      after: 'living-room-after.jpg',
      title: 'Living Room Transformation',
    },
    {
      before: 'kitchen-before.jpg',
      after: 'kitchen-after.jpg',
      title: 'Kitchen Before/After',
    },
    {
      before: 'bedroom-before.jpg',
      after: 'bedroom-after.jpg',
      title: 'Bedroom Design',
    },
  ];

  return (
    <section id="before-after" ref={sectionRef} className="relative py-16 md:py-28 bg-[#f5f5f5]">
      {/* Subtle background */}
      <div
        aria-hidden
        className="absolute inset-0 bg-[url('/grid.svg')] bg-center [mask-image:linear-gradient(180deg,white,rgba(255,255,255,0))]"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Heading */}
        <header className="max-w-3xl mx-auto text-center mb-12 md:mb-20">
          <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl text-emerald-950 font-medium tracking-tight">
            Our Transformations
          </h2>
          <p className="mt-4 md:mt-6 text-emerald-950 max-w-xl mx-auto text-base md:text-lg leading-relaxed">
            Witness the magic of our designs through stunning before-and-after transformations.
          </p>
        </header>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {transformations.map((transformation, i) => (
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
              <h3 className="font-serif text-xl md:text-2xl text-white mb-2 md:mb-3">{transformation.title}</h3>
              <div className="flex flex-col items-center space-y-4">
                <img
                  src={transformation.before}
                  alt={`${transformation.title} Before`}
                  className="w-full h-48 object-cover rounded-lg"
                />
                <img
                  src={transformation.after}
                  alt={`${transformation.title} After`}
                  className="w-full h-48 object-cover rounded-lg"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default BeforeAfterSection;