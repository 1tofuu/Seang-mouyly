import React, { useRef, useState } from 'react';
import { Cake, Heart, Sparkles, Sun, Wind } from 'lucide-react';
import { IMAGES } from '../data/scrapbookData';
import { launchSoftConfetti, spawnSealHearts } from '../utils/particles';
import { SafeImage } from './SafeImage';

const STORAGE_KEY_WISH = 'mouyly_birthday_wish_v1';

export const CelebrationSection: React.FC = () => {
  const [wishText, setWishText] = useState('');
  const [candlesBlown, setCandlesBlown] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem(STORAGE_KEY_WISH));
    } catch {
      return false;
    }
  });
  const [feedbackMessage, setFeedbackMessage] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_WISH);
      return saved || '';
    } catch {
      return '';
    }
  });

  const celebrateBtnRef = useRef<HTMLButtonElement>(null);
  const blowBtnRef = useRef<HTMLButtonElement>(null);
  const cakeFrameRef = useRef<HTMLElement>(null);

  const handleMakeWish = () => {
    const trimmed = wishText.trim();
    const message = trimmed
      ? `Wish sealed: "${trimmed}" ✨`
      : 'May every wish you make today come true.';

    setCandlesBlown(true);
    setFeedbackMessage(message);

    try {
      localStorage.setItem(STORAGE_KEY_WISH, message);
    } catch {
      // Ignore storage write errors
    }

    launchSoftConfetti(celebrateBtnRef.current);
    spawnSealHearts(celebrateBtnRef.current);
  };

  const handleToggleCandles = (originEl: HTMLElement | null) => {
    const nextBlown = !candlesBlown;
    setCandlesBlown(nextBlown);

    if (nextBlown) {
      if (!feedbackMessage) {
        setFeedbackMessage('Your birthday wish is sealed with love.');
      }
      launchSoftConfetti(originEl);
    }
  };

  return (
    <section
      id="celebration"
      className="section-scrapbook celebration-section"
      aria-labelledby="celebration-heading"
    >
      <div className="container-scrapbook">
        <div className="relative grid grid-cols-1 items-center gap-[clamp(2rem,4vw,3.5rem)] rounded-[24px] border border-[rgba(232,160,191,0.55)] bg-white p-[clamp(1.75rem,4vw,3.5rem)] shadow-[var(--shadow-card)] md:grid-cols-[0.92fr_1.08fr]">
          {/* Subtle Static Confetti Accents */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
            <span className="absolute top-[10%] left-[6%] h-2 w-2 rounded-full bg-[#FBCFE8] opacity-65" />
            <span className="absolute top-[18%] right-[8%] h-2.5 w-2.5 rounded-full bg-[#F9A8D4] opacity-65" />
            <span className="absolute bottom-[14%] left-[10%] h-1.5 w-1.5 rounded-full bg-[#F3E8FF] opacity-65" />
            <span className="absolute right-[6%] bottom-[20%] h-2 w-2 rounded-full bg-[#E8A0BF] opacity-65" />
          </div>

          {/* Left Visual: Interactive Cake & Balloons */}
          <div className="relative mx-auto w-full max-w-[400px]">
            <div className="balloon-accent balloon-accent--1" aria-hidden="true" />
            <div className="balloon-accent balloon-accent--2" aria-hidden="true" />

            <figure
              ref={cakeFrameRef}
              className="relative aspect-square cursor-pointer overflow-hidden rounded-[24px] border-[6px] border-white bg-[#FFF5FA] shadow-[var(--shadow-paper)]"
              role="button"
              tabIndex={0}
              aria-label="Tap the birthday cake to blow out or relight the candles"
              onClick={() => handleToggleCandles(cakeFrameRef.current)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleCandles(cakeFrameRef.current);
                }
              }}
            >
              <SafeImage
                src={IMAGES.birthdayCake}
                alt="Pink frosted birthday cake adorned with roses and lit candles"
                width={600}
                height={600}
                className="h-full w-full object-cover"
                fallbackTitle="Happy Birthday Cake 🎂"
              />

              <div
                className={`candle-glow ${candlesBlown ? 'is-blown' : ''}`}
                aria-hidden="true"
              >
                <span className="candle-flame" />
                <span className="candle-flame" />
                <span className="candle-flame" />
              </div>

              <span className="absolute bottom-3 left-1/2 max-w-[calc(100%-1.5rem)] -translate-x-1/2 overflow-hidden rounded-full border border-[#FBCFE8] bg-white/95 px-3.5 py-1.5 text-xs text-ellipsis whitespace-nowrap text-[#C9789F] shadow-[var(--shadow-paper)]">
                {candlesBlown
                  ? 'Wish made! Happy Birthday'
                  : 'Candles lit · Tap cake or make a wish'}
              </span>
            </figure>
          </div>

          {/* Right Content: Wishes & Input */}
          <div className="text-center md:text-left">
            <span className="eyebrow-scrapbook">
              <Cake className="h-3.5 w-3.5" aria-hidden="true" />
              Page 05 · Make A Wish
            </span>

            <h2 id="celebration-heading" className="section-title-scrapbook">
              Make A Wish, My Love
            </h2>

            <p className="mt-6 leading-[1.75] text-[#6B6470] text-pretty">
              Close your eyes, take a breath, and wish for something wonderful. Whatever you are
              dreaming of this year, I will be right beside you cheering you on.
            </p>

            <ul className="mx-auto mt-6 flex max-w-[380px] list-none flex-col gap-2.5 text-left md:mx-0">
              <li className="flex items-center gap-2.5 text-[var(--text-sm)] text-[#4A4250]">
                <Sparkles className="h-4 w-4 shrink-0 text-[#C9789F]" aria-hidden="true" />
                <span>For mornings filled with peace and laughter</span>
              </li>
              <li className="flex items-center gap-2.5 text-[var(--text-sm)] text-[#4A4250]">
                <Sun className="h-4 w-4 shrink-0 text-[#C9789F]" aria-hidden="true" />
                <span>For adventures to places we have yet to see</span>
              </li>
              <li className="flex items-center gap-2.5 text-[var(--text-sm)] text-[#4A4250]">
                <Heart className="h-4 w-4 shrink-0 text-[#C9789F]" aria-hidden="true" />
                <span>For a year as radiant and kind as you are</span>
              </li>
            </ul>

            <div className="mt-10 flex flex-col items-center gap-3 md:items-start">
              <div className="w-full max-w-[380px]">
                <label htmlFor="wish-input" className="sr-only">
                  Write your birthday wish
                </label>
                <input
                  id="wish-input"
                  type="text"
                  value={wishText}
                  onChange={(e) => setWishText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      handleMakeWish();
                    }
                  }}
                  placeholder="Write your birthday wish…"
                  maxLength={120}
                  autoComplete="off"
                  className="min-h-[46px] w-full rounded-full border border-[rgba(232,160,191,0.55)] bg-[#FFF5FA] px-5 py-2.5 text-base text-[#4A4250] transition-[border-color,box-shadow] duration-200 placeholder:text-[#6B6470] focus:border-[#C9789F] focus:shadow-[0_0_0_3px_rgba(232,160,191,0.28)] focus:outline-none"
                />
              </div>

              <div className="flex w-full flex-col flex-wrap justify-center gap-3 sm:w-auto sm:flex-row md:justify-start">
                <button
                  ref={celebrateBtnRef}
                  type="button"
                  onClick={handleMakeWish}
                  className="btn-scrapbook btn-scrapbook--rose"
                >
                  <Sparkles className="h-[17px] w-[17px]" aria-hidden="true" />
                  <span>Make Your Wish ✨</span>
                </button>
                <button
                  ref={blowBtnRef}
                  type="button"
                  onClick={() => handleToggleCandles(blowBtnRef.current)}
                  className="btn-scrapbook btn-scrapbook--outline"
                >
                  <Wind className="h-[17px] w-[17px]" aria-hidden="true" />
                  <span>{candlesBlown ? 'Relight Candles' : 'Blow Out Candles'}</span>
                </button>
              </div>

              <p
                role="status"
                aria-live="polite"
                className={`min-h-[1.5rem] font-[family-name:var(--font-script)] text-[1.65rem] text-[#C9789F] transition-all duration-400 ${
                  feedbackMessage ? 'translate-y-0 opacity-100' : 'translate-y-1.5 opacity-0'
                }`}
              >
                {feedbackMessage}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
