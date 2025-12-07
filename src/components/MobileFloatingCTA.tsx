"use client";

interface MobileFloatingCTAProps {
  href: string;
  text: string;
}

export function MobileFloatingCTA({ href, text }: MobileFloatingCTAProps) {
  return (
    <a
      href={href}
      className="fixed bottom-6 left-1/2 z-40 -translate-x-1/2 transform rounded-full bg-gradient-to-r from-emerald-400 to-emerald-500 px-8 py-4 text-base font-semibold text-[#0B0E11] shadow-2xl shadow-emerald-500/40 transition-all duration-300 hover:scale-105 hover:shadow-emerald-500/50 md:hidden"
    >
      {text}
    </a>
  );
}

