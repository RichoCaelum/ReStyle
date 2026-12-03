import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import type { FaqItem } from '../data/content';

export function FaqAccordion({ items }: { items: FaqItem[] }) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#EAE3D5] border-y border-[#EAE3D5]">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div key={item.question} className="py-4 sm:py-5">
            <button
              type="button"
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="w-full flex items-center justify-between gap-4 text-left group"
              aria-expanded={isOpen}
            >
              <span className="font-editorial text-xl sm:text-2xl font-medium text-[#1C1E1D] group-hover:text-[#1A362B] transition-colors">
                {item.question}
              </span>
              <ChevronDown
                className={`w-5 h-5 text-[#1A362B] shrink-0 transition-transform duration-300 ${
                  isOpen ? 'rotate-180' : ''
                }`}
              />
            </button>
            {isOpen && (
              <p className="mt-3 text-sm text-[#1C1E1D]/80 leading-relaxed pr-6">
                {item.answer}
              </p>
            )}
          </div>
        );
      })}
    </div>
  );
}
