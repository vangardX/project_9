import { useState } from 'react';

const promos = [
  {
    id: 1,
    title: '50% OFF',
    subtitle: 'On your first order',
    code: 'FIRST50',
    gradient: 'from-orange-400 to-pink-500'
  },
  {
    id: 2,
    title: 'Free Delivery',
    subtitle: 'Orders above $20',
    code: 'FREEDEL',
    gradient: 'from-blue-400 to-purple-500'
  },
  {
    id: 3,
    title: '$10 OFF',
    subtitle: 'On orders above $50',
    code: 'SAVE10',
    gradient: 'from-green-400 to-teal-500'
  }
];

export function PromoCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);

  return (
    <div className="px-4 py-4">
      <div className="relative">
        <div className="flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide">
          {promos.map((promo, index) => (
            <div
              key={promo.id}
              className={`min-w-[85%] snap-start rounded-2xl p-6 bg-gradient-to-r ${promo.gradient} text-white`}
            >
              <h3 className="text-2xl mb-1">{promo.title}</h3>
              <p className="text-white/90 text-sm mb-4">{promo.subtitle}</p>
              <div className="inline-block bg-white/20 backdrop-blur-sm px-3 py-1.5 rounded-lg">
                <span className="text-xs font-mono">Use code: {promo.code}</span>
              </div>
            </div>
          ))}
        </div>
        <div className="flex justify-center gap-1.5 mt-3">
          {promos.map((_, index) => (
            <div
              key={index}
              className={`h-1.5 rounded-full transition-all ${
                index === currentIndex ? 'w-6 bg-orange-500' : 'w-1.5 bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
