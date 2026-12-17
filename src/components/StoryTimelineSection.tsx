import React from 'react';
import { Camera, Flower2, Heart, Sparkles, Star } from 'lucide-react';
import { MemoryItem, TIMELINE_CHAPTERS, TimelineChapter } from '../data/scrapbookData';
import { SafeImage } from './SafeImage';

interface StoryTimelineSectionProps {
  onSelectMemory: (memory: MemoryItem) => void;
}

const MARKER_ICONS: Record<TimelineChapter['markerIcon'], React.ReactNode> = {
  heart: <Heart className="h-3 w-3 fill-[#FBCFE8]" />,
  sparkles: <Sparkles className="h-3 w-3" />,
  flower: <Flower2 className="h-3 w-3" />,
  camera: <Camera className="h-3 w-3" />,
  star: <Star className="h-3 w-3 fill-[#FBCFE8]" />,
};

export const StoryTimelineSection: React.FC<StoryTimelineSectionProps> = ({
  onSelectMemory,
}) => {
  return (
    <section
      id="our-story"
      className="section-scrapbook bg-[#FFF5FA]"
      aria-labelledby="story-heading"
    >
      <div className="container-scrapbook">
        <header className="section-header-scrapbook">
          <span className="eyebrow-scrapbook">
            <Heart className="h-3.5 w-3.5" aria-hidden="true" />
            Page 04 · Our Timeline
          </span>
          <h2 id="story-heading" className="section-title-scrapbook">
            Our Little Story
          </h2>
          <p className="section-subtitle-scrapbook">
            Every chapter that brought us here—and all the pages still waiting to be written.
          </p>
        </header>

        <div className="story-timeline relative mx-auto flex max-w-[920px] flex-col gap-9 pl-8">
          {TIMELINE_CHAPTERS.map((item) => (
            <article key={item.id} className="relative">
              <span
                className="absolute top-5 -left-8 z-[2] flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#E8A0BF] bg-white text-[#C9789F] shadow-[0_3px_10px_rgba(201,120,159,0.22)]"
                aria-hidden="true"
              >
                {MARKER_ICONS[item.markerIcon]}
              </span>

              <div className="relative grid grid-cols-1 items-center gap-4 rounded-[14px] border border-[rgba(232,160,191,0.55)] bg-white p-5 shadow-[var(--shadow-paper)] sm:grid-cols-[165px_1fr] sm:gap-6 sm:px-6 sm:py-5.5">
                <div
                  className="-rotate-1.5 cursor-pointer rounded-[4px] border border-[rgba(201,120,159,0.22)] bg-white p-[0.45rem_0.45rem_0.85rem] shadow-[0_6px_16px_rgba(107,100,112,0.12)] transition-transform duration-300 ease-[var(--ease-editorial)] hover:rotate-0 hover:scale-[1.02]"
                  tabIndex={0}
                  role="button"
                  aria-label={`Enlarge memory: ${item.title}`}
                  onClick={() => onSelectMemory(item.memory)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMemory(item.memory);
                    }
                  }}
                >
                  <SafeImage
                    src={item.memory.src}
                    alt={item.memory.alt}
                    loading="lazy"
                    width={600}
                    height={450}
                    className="aspect-[4/3] w-full rounded-[2px] object-cover"
                    fallbackTitle={item.chapter}
                  />
                </div>

                <div>
                  <span className="text-[var(--text-xs)] font-medium tracking-[0.14em] text-[#C9789F] uppercase">
                    {item.chapter}
                  </span>
                  <h3 className="mt-1 font-[family-name:var(--font-heading)] text-[clamp(1.2rem,1.1rem+0.4vw,1.45rem)] font-semibold text-[#4A4250]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 font-[family-name:var(--font-script)] text-[1.35rem] text-[#C9789F]">
                    {item.note}
                  </p>
                  <p className="mt-2 text-[var(--text-sm)] leading-[1.65] text-[#6B6470]">
                    {item.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
