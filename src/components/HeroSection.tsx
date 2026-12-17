import React from 'react';
import { ArrowDown, Flower2, Heart, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/scrapbookData';
import { SafeImage } from './SafeImage';

export const HeroSection: React.FC = () => {
  const scrollToMemories = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.querySelector('#memories');
    if (el) {
      event.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="welcome" className="hero-scrapbook" aria-labelledby="hero-heading">
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <Heart className="hero-float-heart hero-float-heart--1 h-6 w-6" />
        <Flower2 className="hero-float-heart hero-float-heart--2 h-6 w-6" />
        <Sparkles className="hero-float-heart hero-float-heart--3 h-5 w-5" />
        <Heart className="hero-float-heart hero-float-heart--4 h-6 w-6" />
      </div>

      <div className="container-scrapbook relative z-[2] grid grid-cols-1 items-center gap-[clamp(2.25rem,5vw,4rem)] lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        <div className="hero-scrapbook-card text-center lg:text-left">
          <div className="washi-tape" aria-hidden="true" />

          <div className="hero-date-pill">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Our Little Pink Memory Book</span>
          </div>

          <h1 id="hero-heading" className="hero-title-scrapbook">
            Happy Birthday, My Love!
            <span className="block">
              <span className="hero-name-script">Seang Mouyly</span>
            </span>
          </h1>

          <p className="mt-6 text-[var(--text-base)] leading-[1.7] text-[#6B6470] text-pretty">
            Today, the world celebrates someone who makes my life softer, happier, and infinitely
            brighter. Turn the pages of this little scrapbook—every note and photograph holds a
            piece of my heart.
          </p>

          <div className="mt-10 flex justify-center lg:justify-start">
            <a
              href="#memories"
              onClick={scrollToMemories}
              className="btn-scrapbook btn-scrapbook--rose"
            >
              <span>Turn the First Page</span>
              <Heart className="h-[17px] w-[17px]" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[440px] lg:max-w-none">
          <div className="hero-polaroid">
            <div className="washi-tape washi-tape--lavender" aria-hidden="true" />
            <figure className="relative aspect-[4/3] overflow-hidden rounded-[3px] bg-[#FCE7F3]">
              <SafeImage
                src={IMAGES.heroFloral}
                alt="Soft blush roses and cream peonies in warm light"
                className="h-full w-full object-cover"
                width={800}
                height={600}
                fallbackTitle="For Seang Mouyly ♡"
              />
            </figure>
            <p className="hero-polaroid-caption">For my favorite person ♡</p>
            <div className="hero-floral-badge" aria-hidden="true">
              <Flower2 className="h-3.5 w-3.5" />
              <span>Made with love</span>
            </div>
          </div>
        </div>
      </div>

      <a
        href="#memories"
        onClick={scrollToMemories}
        className="absolute bottom-[1.15rem] left-1/2 inline-flex min-h-[44px] min-w-[44px] -translate-x-1/2 flex-col items-center justify-center gap-1 text-[0.7rem] tracking-[0.18em] text-[#C9789F] uppercase no-underline transition-colors"
        aria-label="Scroll to our little memories"
      >
        <span>Scroll</span>
        <ArrowDown className="scroll-indicator-icon h-4 w-4" aria-hidden="true" />
      </a>
    </section>
  );
};
