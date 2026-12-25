import { useState } from 'react';
import { Menu, MessageCircle, Phone, X } from 'lucide-react';
import { COMPANY } from '../data/company';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#quotations', label: 'Quotations' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-neutral-200 bg-white/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-2.5 sm:px-6 lg:px-8">
        <a
          href="#"
          aria-label={`${COMPANY.name} home`}
          className="flex items-center shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0b0b0c]"
        >
          <span className="block h-11 w-28 sm:h-12 sm:w-32 overflow-hidden rounded-md bg-neutral-100">
            <img
              src="/assets/aistudio/WhatsApp_Image_2026-12-08_at_12.48.50_20532909.jpeg"
              alt={COMPANY.name}
              className="h-full w-full object-cover object-[50%_47%] scale-[1.28]"
            />
          </span>
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-neutral-700"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="whitespace-nowrap shrink-0 border-b-2 border-transparent py-1 transition-colors hover:border-[#f2c21a] hover:text-[#0b0b0c] focus-visible:outline-none focus-visible:border-[#f2c21a]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <a
            href={COMPANY.phoneHref}
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#0b0b0c] bg-white px-3 py-2 text-xs sm:text-sm font-medium text-[#0b0b0c] transition-colors hover:bg-neutral-100 whitespace-nowrap shrink-0"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>

          <a
            href={COMPANY.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#f2c21a] px-3 py-2 text-xs sm:text-sm font-semibold text-[#0b0b0c] transition-colors hover:bg-[#e0b212] whitespace-nowrap shrink-0"
          >
            <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-neutral-300 text-[#0b0b0c] hover:bg-neutral-100 lg:hidden cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Menu className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-neutral-200 bg-[#0b0b0c] px-4 py-3 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[44px] items-center rounded-md px-3 text-sm font-medium text-neutral-200 hover:bg-white/10 hover:text-[#f2c21a]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
