import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface TopNavProps {
  siteTitle: string;
  onLock: () => void;
}

const NAV_LINKS = [
  { href: '#counter', label: 'وقتنا' },
  { href: '#music', label: 'أغنيتنا' },
  { href: '#memories', label: 'ذكرياتنا' },
  { href: '#letter', label: 'رسالتي' },
];

export const TopNav: React.FC<TopNavProps> = ({ siteTitle, onLock }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FBF7F4]/90 backdrop-blur-md border-b border-[#EAE0DC]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-editorial text-xl font-bold text-[#2A1419] whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] rounded"
        >
          {siteTitle}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="التنقل الرئيسي"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#5E4348]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="hover:text-[#6B1D2F] hover:underline underline-offset-8 decoration-[#C87A88] transition-colors whitespace-nowrap shrink-0 py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile drawer trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onLock}
            className="px-4 py-2 min-h-[40px] text-xs font-medium text-[#FBF7F4] bg-[#6B1D2F] hover:bg-[#561524] rounded-lg transition-colors whitespace-nowrap shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
          >
            قفل الصفحة
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="md:hidden p-2 min-w-[44px] min-h-[44px] flex items-center justify-center text-[#2A1419] hover:text-[#6B1D2F] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#6B1D2F] cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <nav
          aria-label="القائمة للموبايل"
          className="md:hidden border-t border-[#EAE0DC] bg-[#FBF7F4] px-4 py-3 flex items-center justify-around gap-2"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-sm font-medium text-[#5E4348] hover:text-[#6B1D2F] py-2 px-3 rounded-lg whitespace-nowrap shrink-0"
            >
              {item.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
