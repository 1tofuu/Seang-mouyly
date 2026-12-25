import React, { useRef, useState } from 'react';
import { ArrowUp, Flower2, Heart, Mail, Sparkles } from 'lucide-react';
import { IMAGES } from '../data/scrapbookData';
import { launchSoftConfetti, spawnSealHearts } from '../utils/particles';
import { SafeImage } from './SafeImage';

interface FinalSurpriseSectionProps {
  senderName: string;
  onReplayEnvelope: () => void;
}

export const FinalSurpriseSection: React.FC<FinalSurpriseSectionProps> = ({
  senderName,
  onReplayEnvelope,
}) => {
  const [loveMessage, setLoveMessage] = useState('');
  const loveBtnRef = useRef<HTMLButtonElement>(null);

  const handleSendLove = () => {
    setLoveMessage('You are my favorite chapter, today and always.');
    launchSoftConfetti(loveBtnRef.current);
    spawnSealHearts(loveBtnRef.current);
  };

  const scrollToTop = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.querySelector('#welcome');
    if (el) {
      event.preventDefault();
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="final-message"
      className="section-scrapbook final-section"
      aria-labelledby="final-heading"
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden="true">
        <Heart className="floating-accent top-[15%] left-[10%] h-6 w-6 opacity-35" />
        <Flower2
          className="floating-accent top-[22%] right-[12%] h-6 w-6 opacity-35"
          style={{ animationDelay: '-1.8s' }}
        />
        <Sparkles
          className="floating-accent bottom-[26%] left-[14%] h-5 w-5 opacity-35"
          style={{ animationDelay: '-3.2s' }}
        />
        <Heart
          className="floating-accent right-[10%] bottom-[20%] h-6 w-6 opacity-35"
          style={{ animationDelay: '-4.6s' }}
        />
      </div>

      <div className="container-scrapbook relative z-[2]">
        <article className="relative mx-auto max-w-[780px] rounded-[24px] border border-[rgba(232,160,191,0.55)] bg-white px-[clamp(1.35rem,4vw,3rem)] py-[clamp(2rem,5vw,3.75rem)] shadow-[var(--shadow-card)]">
          <div className="washi-tape" aria-hidden="true" />

          <figure className="relative mx-auto mb-7 max-w-[280px] -rotate-2 rounded-[6px] border border-[rgba(201,120,159,0.22)] bg-white p-[0.7rem_0.7rem_1.4rem] shadow-[var(--shadow-paper)]">
            <SafeImage
              src={IMAGES.beachSunset}
              alt="Walking hand in hand along the shoreline at sunset"
              loading="lazy"
              width={600}
              height={450}
              className="aspect-[4/3] w-full rounded-[3px] object-cover"
              fallbackTitle="Always us ♡"
            />
            <figcaption className="mt-2 font-[family-name:var(--font-script)] text-[1.35rem] text-[#C9789F]">
              Always us ♡
            </figcaption>
          </figure>

          <p className="mb-4 font-[family-name:var(--font-heading)] text-[clamp(1.3rem,1.1rem+0.8vw,1.85rem)] font-semibold text-[#4A4250]">
            And Finally, I Just Want You To Know…
          </p>

          <p className="mx-auto max-w-[56ch] text-[var(--text-base)] leading-[1.75] text-[#6B6470] text-pretty">
            Thank you for being my favorite person, my safe place, and the brightest part of every
            single day. No matter how many birthdays pass, I will always choose you, celebrate you,
            and love you more.
          </p>

          <h2 id="final-heading" className="final-headline">
            I LOVE YOU ❤️
          </h2>

          <p className="mt-3 font-[family-name:var(--font-script)] text-[clamp(1.6rem,1.35rem+1vw,2.2rem)] text-[#6B6470]">
            Always &amp; Forever, {senderName}
          </p>

          <div className="mt-10 flex flex-col items-center gap-2.5">
            <button
              ref={loveBtnRef}
              type="button"
              onClick={handleSendLove}
              className="btn-scrapbook btn-scrapbook--rose"
            >
              <Heart className="h-[17px] w-[17px]" aria-hidden="true" />
              <span>Send a Little Love Back</span>
            </button>

            <p
              role="status"
              aria-live="polite"
              className={`min-h-[1.5rem] font-[family-name:var(--font-script)] text-[1.65rem] text-[#C9789F] transition-all duration-400 ${
                loveMessage ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
              }`}
            >
              {loveMessage}
            </p>
          </div>
        </article>
      </div>
    </section>
  );
};
