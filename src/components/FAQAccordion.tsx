import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { FAQItem } from '../data';

interface FAQAccordionProps {
  items: FAQItem[];
}

export default function FAQAccordion({ items }: FAQAccordionProps) {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggleItem = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <div className="w-full space-y-4">
      {items.map((item) => {
        const isOpen = openId === item.id;
        return (
          <div
            key={item.id}
            id={item.id}
            className="liquid-glass border border-white/10 rounded-xl overflow-hidden transition-all duration-300 pointer-events-auto"
          >
            <button
              onClick={() => toggleItem(item.id)}
              className="w-full px-6 py-5 flex items-center justify-between text-left cursor-pointer group focus:outline-none"
            >
              <span className="text-base md:text-lg font-medium text-white group-hover:text-gray-200 transition-colors duration-200">
                {item.question}
              </span>
              <ChevronDown
                size={18}
                className={`text-gray-400 group-hover:text-white transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : 'rotate-0'
                }`}
              />
            </button>
            <div
              className={`transition-all duration-300 ease-in-out ${
                isOpen ? 'max-h-96 opacity-100 border-t border-white/5' : 'max-h-0 opacity-0 pointer-events-none'
              }`}
            >
              <div className="px-6 py-5 text-sm md:text-base text-gray-300 leading-relaxed bg-black/20">
                {item.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
