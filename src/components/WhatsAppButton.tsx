// components/WhatsAppButton.tsx
import React from 'react';

function WhatsAppButton() {
  const phoneNumber = "916360642212";
  const message = encodeURIComponent("Hi Sourav, I need a free consultation!");

  return (
    <a
      href={`https://wa.me/${phoneNumber}?text=${message}`}
      target="_blank"
      rel="noopener noreferrer"
      className="bg-emerald-900 hover:bg-emerald-700 text-white px-4 py-3 rounded-full shadow-lg flex items-center gap-2 font-medium text-sm min-w-[180px] whitespace-nowrap transition-all duration-300 hover:scale-[1.02] z-40"
      aria-label="Free Consultation on WhatsApp"
    >
      <span>Free Consultation on WhatsApp</span>
      <div className="w-6 h-6 bg-white rounded-full flex items-center justify-center flex-shrink-0">
        <svg
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="text-green-500"
        >
          <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
          <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
        </svg>
      </div>
    </a>
  );
}

export default WhatsAppButton;