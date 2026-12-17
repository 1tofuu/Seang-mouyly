import React, { useEffect, useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { href: '#welcome', label: 'Intro' },
  { href: '#memories', label: 'Memories' },
  { href: '#camera', label: 'Camera' },
  { href: '#things-i-love', label: 'Love' },
  { href: '#our-story', label: 'Story' },
  { href: '#celebration', label: 'Wish' },
  { href: '#final-message', label: 'Forever' },
];

export const ScrapbookHeader: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
      setScrollProgress(progress);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    const target = document.querySelector(href);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    setMenuOpen(false);
  };

  return (
    <>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <header className="story-header">
        <div className="container-scrapbook relative flex min-h-[56px] items-center justify-between gap-8">
          <a
            href="#welcome"
            className="story-brand"
            onClick={(e) => handleLinkClick(e, '#welcome')}
          >
            <Heart
              className="h-4 w-4 fill-[#FBCFE8] text-[#E8A0BF]"
              aria-hidden="true"
            />
            <span>For Seang Mouyly</span>
          </a>

          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[rgba(232,160,191,0.55)] bg-white text-[#C9789F] md:hidden"
            aria-expanded={menuOpen}
            aria-controls="story-nav-links"
            aria-label="Toggle section navigation"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>

          <nav
            id="story-nav-links"
            aria-label="Birthday scrapbook sections"
            className={`${
              menuOpen ? 'flex' : 'hidden'
            } absolute top-[calc(100%+6px)] right-[var(--container-px)] left-[var(--container-px)] flex-col gap-1 rounded-[16px] border border-[rgba(232,160,191,0.55)] bg-white p-2.5 shadow-[var(--shadow-card)] md:static md:flex md:flex-row md:items-center md:gap-1.5 md:border-none md:bg-transparent md:p-0 md:shadow-none`}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item.href)}
                className="flex min-h-[44px] items-center whitespace-nowrap shrink-0 rounded-[8px] px-4 py-2 text-sm text-[#6B6470] no-underline transition-colors duration-200 hover:bg-[#FCE7F3] hover:text-[#C9789F] md:min-h-[38px] md:px-3.5 md:py-2"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </header>
    </>
  );
};
