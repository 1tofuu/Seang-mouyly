import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Check, Flower2, Heart, Pencil, RotateCcw } from 'lucide-react';
import {
  DEFAULT_LETTER_DATA,
  MemoryItem,
  NOTEBOOK_MEMORIES,
} from '../data/scrapbookData';
import { prefersReducedMotion } from '../utils/particles';
import { SafeImage } from './SafeImage';

interface MemoriesNotebookProps {
  onSelectMemory: (memory: MemoryItem) => void;
  senderName: string;
  onUpdateSenderName: (name: string) => void;
}

const STORAGE_KEY_LETTER = 'mouyly_scrapbook_letter_v1';

export const MemoriesNotebook: React.FC<MemoriesNotebookProps> = ({
  onSelectMemory,
  senderName,
  onUpdateSenderName,
}) => {
  const salutationFull = 'My Dearest Seang Mouyly,';
  const [typedSalutation, setTypedSalutation] = useState(salutationFull);
  const salutationRef = useRef<HTMLParagraphElement>(null);
  const hasPlayedTypewriter = useRef(false);

  const [middleParagraph, setMiddleParagraph] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_LETTER);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (typeof parsed.middleParagraph === 'string' && parsed.middleParagraph.trim()) {
          return parsed.middleParagraph;
        }
      }
    } catch {
      // Ignore storage read errors
    }
    return DEFAULT_LETTER_DATA.middleParagraph;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [draftParagraph, setDraftParagraph] = useState(middleParagraph);
  const [draftSender, setDraftSender] = useState(senderName);

  useEffect(() => {
    setDraftSender(senderName);
  }, [senderName]);

  useEffect(() => {
    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') return;
    const node = salutationRef.current;
    if (!node) return;

    let intervalId: number | undefined;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasPlayedTypewriter.current) {
            hasPlayedTypewriter.current = true;
            observer.disconnect();
            setTypedSalutation('');
            let index = 0;
            intervalId = window.setInterval(() => {
              index += 1;
              setTypedSalutation(salutationFull.slice(0, index));
              if (index >= salutationFull.length && intervalId) {
                window.clearInterval(intervalId);
              }
            }, 42);
          }
        });
      },
      { threshold: 0.45 }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (intervalId) window.clearInterval(intervalId);
    };
  }, []);

  const handleSaveEdit = () => {
    const cleanParagraph = draftParagraph.trim() || DEFAULT_LETTER_DATA.middleParagraph;
    const cleanSender = draftSender.trim() || DEFAULT_LETTER_DATA.signatureName;
    setMiddleParagraph(cleanParagraph);
    onUpdateSenderName(cleanSender);
    try {
      localStorage.setItem(
        STORAGE_KEY_LETTER,
        JSON.stringify({ middleParagraph: cleanParagraph })
      );
    } catch {
      // Ignore storage write errors
    }
    setIsEditing(false);
  };

  const handleResetDefault = () => {
    setDraftParagraph(DEFAULT_LETTER_DATA.middleParagraph);
    setDraftSender(DEFAULT_LETTER_DATA.signatureName);
  };

  return (
    <section
      id="memories"
      className="section-scrapbook memories-book-section"
      aria-labelledby="memories-heading"
    >
      <div id="letter" className="container-scrapbook">
        <header className="section-header-scrapbook">
          <span className="eyebrow-scrapbook">
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            Page 01 · Open Notebook
          </span>
          <h2 id="memories-heading" className="section-title-scrapbook">
            Our Little Memories
          </h2>
          <p className="section-subtitle-scrapbook">
            Snapshots pasted on the left, and a handwritten birthday letter tucked on the right.
          </p>
        </header>

        <div className="grid grid-cols-1 gap-7 lg:grid-cols-2 lg:items-stretch lg:gap-1.5">
          {/* Left Notebook Page */}
          <div className="notebook-page notebook-page--left flex flex-col justify-between">
            <svg
              className="pointer-events-none absolute top-5 right-5 text-[#F9A8D4] opacity-85"
              width="44"
              height="44"
              viewBox="0 0 44 44"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M22 4L25.5 16.5L38 20L25.5 23.5L22 36L18.5 23.5L6 20L18.5 16.5L22 4Z"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinejoin="round"
              />
            </svg>

            <div>
              <span className="mb-5 inline-flex items-center gap-1.5 font-[family-name:var(--font-script)] text-2xl text-[#C9789F]">
                <Heart className="h-4 w-4" aria-hidden="true" />
                Saved Snapshots
              </span>

              <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-5">
                {NOTEBOOK_MEMORIES.map((memory, idx) => {
                  const isLeftTilt = idx % 2 === 0;
                  return (
                    <article
                      key={memory.id}
                      className={`scrapbook-polaroid ${
                        isLeftTilt ? 'scrapbook-polaroid--left' : 'scrapbook-polaroid--right'
                      }`}
                      tabIndex={0}
                      role="button"
                      aria-label={`Enlarge memory: ${memory.caption}`}
                      onClick={() => onSelectMemory(memory)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectMemory(memory);
                        }
                      }}
                    >
                      <div
                        className={`washi-tape ${!isLeftTilt ? 'washi-tape--lavender' : ''}`}
                        aria-hidden="true"
                      />
                      <figure className="group aspect-[4/3] overflow-hidden rounded-[3px] bg-[#FCE7F3]">
                        <SafeImage
                          src={memory.src}
                          alt={memory.alt}
                          loading="lazy"
                          width={600}
                          height={450}
                          className="h-full w-full object-cover transition-transform duration-700 ease-[var(--ease-editorial)] group-hover:scale-[1.04]"
                          fallbackTitle={memory.tag}
                        />
                      </figure>
                      <div className="flex flex-col gap-1 px-1 pt-2.5 pb-0.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[var(--text-xs)] font-medium tracking-[0.12em] text-[#C9789F] uppercase">
                            {memory.tag}
                          </span>
                          <span className="text-xs text-[#6B6470]">{memory.date}</span>
                        </div>
                        <h3 className="font-[family-name:var(--font-heading)] text-[clamp(1.05rem,1rem+0.25vw,1.2rem)] font-medium leading-[1.35] text-[#4A4250]">
                          {memory.caption}
                        </h3>
                      </div>
                      <span
                        className="absolute right-3.5 bottom-3 flex h-[30px] w-[30px] items-center justify-center rounded-full border border-[#FBCFE8] bg-[#FCE7F3] text-[#C9789F] shadow-[0_3px_8px_rgba(201,120,159,0.18)]"
                        aria-hidden="true"
                      >
                        {isLeftTilt ? (
                          <Heart className="h-3.5 w-3.5 fill-[#FBCFE8]" />
                        ) : (
                          <Flower2 className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </article>
                  );
                })}
              </div>
            </div>

            <div
              className="mt-6 flex items-center justify-between font-[family-name:var(--font-script)] text-[1.35rem] text-[#C9789F]"
              aria-hidden="true"
            >
              <span>♡ Tap any photo to enlarge</span>
              <span>page 01</span>
            </div>
          </div>

          {/* Right Notebook Page */}
          <article className="notebook-page notebook-page--right">
            <svg
              className="pointer-events-none absolute top-3 right-3 h-[78px] w-[78px] text-[#FBCFE8] opacity-70"
              viewBox="0 0 100 100"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M85 15C65 18 50 32 45 50C62 46 78 32 85 15Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M55 20C45 35 42 52 45 68"
                stroke="currentColor"
                strokeWidth="1.2"
                strokeLinecap="round"
              />
              <circle cx="38" cy="36" r="4" stroke="currentColor" strokeWidth="1.2" />
            </svg>

            <div className="relative z-[2]">
              <p ref={salutationRef} className="letter-salutation min-h-[2.4rem]">
                {typedSalutation}
              </p>

              <div className="flex flex-col gap-[1.15rem] text-[var(--text-base)] leading-[2.05] text-[#6B6470]">
                <p>
                  To the most special person in my life—happy birthday to the one who makes ordinary
                  mornings feel like my favorite place to be. Looking back on the days we have
                  shared, it is the small, unhurried moments—the quiet laughs, the late-night talks,
                  and the warmth you bring into every room—that mean the most.
                </p>

                {isEditing ? (
                  <div className="rounded-xl border border-[#F9A8D4] bg-[#FFF5FA]/90 p-3.5">
                    <label
                      htmlFor="letter-middle-edit"
                      className="mb-1.5 block text-xs font-medium tracking-[0.1em] text-[#C9789F] uppercase"
                    >
                      Personal Birthday Note
                    </label>
                    <textarea
                      id="letter-middle-edit"
                      rows={4}
                      value={draftParagraph}
                      onChange={(e) => setDraftParagraph(e.target.value)}
                      className="w-full rounded-lg border border-[#FBCFE8] bg-white p-2.5 text-sm leading-relaxed text-[#4A4250] focus:border-[#C9789F] focus:outline-none"
                    />
                    <label
                      htmlFor="letter-sender-edit"
                      className="mt-3 mb-1 block text-xs font-medium tracking-[0.1em] text-[#C9789F] uppercase"
                    >
                      Signed By
                    </label>
                    <input
                      id="letter-sender-edit"
                      type="text"
                      value={draftSender}
                      onChange={(e) => setDraftSender(e.target.value)}
                      maxLength={48}
                      className="w-full rounded-lg border border-[#FBCFE8] bg-white px-3 py-2 text-sm text-[#4A4250] focus:border-[#C9789F] focus:outline-none"
                    />
                    <div className="mt-3 flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleSaveEdit}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full bg-[#C9789F] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[#E8A0BF] hover:text-[#4A4250]"
                      >
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Save Note</span>
                      </button>
                      <button
                        type="button"
                        onClick={handleResetDefault}
                        className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#FBCFE8] bg-white px-3.5 py-1.5 text-xs text-[#6B6470] transition-colors hover:bg-[#FCE7F3]"
                      >
                        <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Reset</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="ml-auto inline-flex min-h-[38px] items-center px-2.5 py-1.5 text-xs text-[#6B6470] underline-offset-2 hover:underline"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                ) : (
                  <p>{middleParagraph}</p>
                )}

                <p>
                  Today is all about celebrating you. I hope this new year brings you gentle
                  mornings, adventures that light up your eyes, and every bit of happiness you so
                  effortlessly give to everyone around you.
                </p>
              </div>

              <footer className="mt-10 flex flex-wrap items-end justify-between gap-4 border-t border-dashed border-[rgba(232,160,191,0.55)] pt-4">
                <div className="flex flex-col gap-0.5">
                  <span className="text-[var(--text-sm)] text-[#6B6470]">Forever yours,</span>
                  <span className="letter-signoff">{senderName}</span>
                </div>

                {!isEditing && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftParagraph(middleParagraph);
                      setDraftSender(senderName);
                      setIsEditing(true);
                    }}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[#FBCFE8] bg-white/90 px-3.5 py-1.5 text-xs font-medium text-[#C9789F] transition-colors hover:bg-[#FCE7F3]"
                  >
                    <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Personalize Note</span>
                  </button>
                )}
              </footer>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};
