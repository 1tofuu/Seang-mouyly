import React from 'react';
import { Flower2, Heart, Smile, Sparkles, Star, Sun } from 'lucide-react';
import { LOVE_NOTES, LoveNoteItem } from '../data/scrapbookData';
import { spawnSealHearts } from '../utils/particles';

const ICON_MAP: Record<LoveNoteItem['icon'], React.ReactNode> = {
  smile: <Smile className="h-[19px] w-[19px]" />,
  heart: <Heart className="h-[19px] w-[19px]" />,
  sparkles: <Sparkles className="h-[19px] w-[19px]" />,
  sun: <Sun className="h-[19px] w-[19px]" />,
  star: <Star className="h-[19px] w-[19px]" />,
};

export const ThingsILoveSection: React.FC = () => {
  return (
    <section
      id="things-i-love"
      className="section-scrapbook little-things-section"
      aria-labelledby="love-notes-heading"
    >
      <div className="container-scrapbook">
        <header className="section-header-scrapbook">
          <span className="eyebrow-scrapbook">
            <Flower2 className="h-3.5 w-3.5" aria-hidden="true" />
            Page 03 · Handwritten Notes
          </span>
          <h2 id="love-notes-heading" className="section-title-scrapbook">
            Things I Love About You
          </h2>
          <p className="section-subtitle-scrapbook">
            Little paper notes pinned to our memory book—each one a reason you mean the world to me.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {LOVE_NOTES.map((note, idx) => {
            const isPink = note.variant === 'pink';
            return (
              <article
                key={note.id}
                onClick={(e) => spawnSealHearts(e.currentTarget)}
                className={`love-note-card love-note-card--tilt-${idx} cursor-pointer ${
                  isPink ? 'bg-[#FFF5FA]' : 'bg-white'
                }`}
              >
                <div
                  className={`washi-tape ${!isPink ? 'washi-tape--lavender' : ''}`}
                  aria-hidden="true"
                />
                <div
                  className="mb-3.5 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-[#FBCFE8] bg-[#FCE7F3] text-[#C9789F]"
                  aria-hidden="true"
                >
                  {ICON_MAP[note.icon]}
                </div>
                <h3 className="mb-2 font-[family-name:var(--font-script)] text-[clamp(1.55rem,1.35rem+0.65vw,1.95rem)] leading-[1.2] font-semibold text-[#C9789F]">
                  {note.title}
                </h3>
                <p className="text-[var(--text-sm)] leading-[1.65] text-[#6B6470]">{note.text}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
