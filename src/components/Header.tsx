import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  onBookClick: () => void;
}

const NAV_LINKS = [
  { href: '#treatments', label: 'Treatments' },
  { href: '#diagnostics', label: 'Diagnostics' },
  { href: '#doctor', label: 'Doctor' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#location', label: 'Location' },
];

export function Header({ onBookClick }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavAction = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E5E9EC]">
      <div className="max-w-[1200px] mx-auto px-6 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-2xl font-semibold tracking-tight text-[#0F1B24] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C63]"
        >
          Dr. U. K. Tomar
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-sm font-medium text-[#4A5965]">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-[#0F1B24] hover:underline underline-offset-4 decoration-[#0D5C63] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0D5C63]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onBookClick}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D5C63]"
          >
            Book Consultation
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-md text-[#0F1B24] hover:bg-[#F4F6F7] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#E5E9EC] bg-white px-6 py-4 space-y-2">
          {NAV_LINKS.map((link) => (
            <button
              key={link.href}
              type="button"
              onClick={() => handleNavAction(link.href)}
              className="block w-full text-left py-2.5 text-sm font-medium text-[#0F1B24] hover:text-[#0D5C63] transition-colors cursor-pointer"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-2 border-t border-[#E5E9EC]">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookClick();
              }}
              className="w-full py-2.5 px-4 text-sm font-medium text-white bg-[#0D5C63] hover:bg-[#094348] rounded-md transition-colors cursor-pointer"
            >
              Book Consultation
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
