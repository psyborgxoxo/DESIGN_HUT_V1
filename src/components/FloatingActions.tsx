// components/FloatingActions.ts
import React, { useState } from 'react';
import Chatbot from './Chatbot';
import WhatsAppButton from './WhatsAppButton';

function FloatingActions() {
  const [isChatOpen, setIsChatOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2">
      {/* Chatbot trigger (small icon when closed) */}
      {!isChatOpen && (
        <button
          onClick={() => setIsChatOpen(true)}
          className="bg-gradient-to-r from-emerald-900 to-emerald-800 hover:from-emerald-700 hover:to-emerald-600 text-white p-3.5 rounded-full shadow-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-emerald-400"
          aria-label="Open chat support"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path fillRule="evenodd" d="M18 5v8a2 2 0 01-2 2h-5l-5 4v-4H4a2 2 0 0-2V5a2 2 0 012-2h12a2 2 0 012 2zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        </button>
      )}

      {/* Chatbot panel (only when open) */}
      {isChatOpen && (
        <div className="relative">
          <Chatbot isOpen={isChatOpen} setIsOpen={setIsChatOpen} />
        </div>
      )}

      {/* WhatsApp Pill Button — always visible, rightmost */}
      <WhatsAppButton />
    </div>
  );
}

export default FloatingActions;