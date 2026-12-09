'use client';

import { useState } from 'react';

import { useAdaptive } from '@/src/context/AdaptiveContext';
import { FAQS, WA_LINK } from '@/src/lib/content';
import { isRuleActive } from '@/src/lib/rules';

export function FAQAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const { activeRules, isAdaptiveMode, registerFaqClick } = useAdaptive();
  const showWhatsAppShortcut = isAdaptiveMode && isRuleActive(activeRules, 'R07');

  const handleToggle = (index: number) => {
    const willOpen = openIndex !== index;
    setOpenIndex(willOpen ? index : null);
    if (willOpen) registerFaqClick();
  };
  const faqColumns = [FAQS.slice(0, 5), FAQS.slice(5)];

  return (
    <div className="w-full">
      <div className="faq-list grid grid-cols-1 gap-4 md:grid-cols-2">
        {faqColumns.map((column, columnIndex) => (
          <div key={columnIndex} className="faq-column space-y-1.5">
            {column.map((faq, faqIndex) => {
              const index = columnIndex === 0 ? faqIndex : faqIndex + 5;
              const open = openIndex === index;
              return (
                <div key={faq.question} className="overflow-hidden rounded-lg">
                  <button
                    type="button"
                    onClick={() => handleToggle(index)}
                    aria-expanded={open}
                    className="flex min-h-[48px] w-full items-center justify-between gap-4 bg-[#E04F33] px-5 py-3.5 text-left text-sm font-medium text-white transition-all duration-300 hover:bg-[#C53D23] hover:pl-6 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
                  >
                    <span>{faq.question}</span>
                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white text-[#E04F33] transition-transform duration-300 ${
                        open ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                      </svg>
                    </span>
                  </button>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-slate-200 bg-white p-4 text-xs leading-relaxed text-slate-700">
                        {faq.answer}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {showWhatsAppShortcut ? (
        <div className="mt-4 flex flex-col gap-3 rounded-xl border border-[#22A559]/30 bg-[#22A559]/10 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm font-semibold text-[var(--color-text)]">
            Butuh Bantuan Langsung? Konsultasi via WhatsApp
          </p>
          <a
            href={WA_LINK}
            target="_blank"
            rel="noopener noreferrer"
            data-wa-cta="true"
            className="inline-flex min-h-[48px] items-center justify-center rounded bg-[#22A559] px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-300 hover:bg-[#1B8A49] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#38BDF8]"
          >
            Chat WhatsApp
          </a>
        </div>
      ) : null}
    </div>
  );
}
