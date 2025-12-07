"use client";

import { useState } from "react";

interface FaqItemProps {
  question: string;
  answer: string;
}

export function FaqItem({ question, answer }: FaqItemProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="group overflow-hidden rounded-lg border border-slate-800/50 bg-gradient-to-br from-slate-900/50 to-slate-900/30 transition-all duration-300 hover:border-emerald-500/30 hover:bg-slate-900/60">
      <button
        className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors duration-300 hover:bg-slate-900/30"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="text-base font-semibold text-slate-100 transition-colors duration-300 group-hover:text-emerald-400 md:text-lg">
          {question}
        </span>
        <span
          className={`ml-4 shrink-0 text-emerald-400 transition-all duration-300 ${
            isOpen ? "rotate-180" : ""
          }`}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 9l-7 7-7-7"
            />
          </svg>
        </span>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="px-6 pb-5 text-sm leading-relaxed text-slate-400 md:text-base">
          {answer}
        </div>
      </div>
    </div>
  );
}

