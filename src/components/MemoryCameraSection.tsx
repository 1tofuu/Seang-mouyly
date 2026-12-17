import React from 'react';
import { Camera } from 'lucide-react';
import {
  CAMERA_COLLAGE_MEMORIES,
  CAMERA_LENS_MEMORY,
  MemoryItem,
} from '../data/scrapbookData';
import { SafeImage } from './SafeImage';

interface MemoryCameraSectionProps {
  onSelectMemory: (memory: MemoryItem) => void;
}

const TILT_CLASSES = [
  'collage-photo-card--tilt-a',
  'collage-photo-card--tilt-b',
  'collage-photo-card--tilt-c',
  'collage-photo-card--tilt-d',
];

export const MemoryCameraSection: React.FC<MemoryCameraSectionProps> = ({
  onSelectMemory,
}) => {
  return (
    <section
      id="camera"
      className="section-scrapbook camera-section"
      aria-labelledby="camera-heading"
    >
      <div className="container-scrapbook">
        <header className="section-header-scrapbook">
          <span className="eyebrow-scrapbook">
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Page 02 · Pink Checkered Collage
          </span>
          <h2 id="camera-heading" className="section-title-scrapbook">
            Our Memory Camera
          </h2>
          <p className="section-subtitle-scrapbook">
            Every click captures a moment I never want to lose. Tap any photograph to view it up
            close.
          </p>
        </header>

        <div className="relative grid grid-cols-1 items-center gap-9 lg:grid-cols-[390px_1fr] lg:gap-[3.25rem]">
          {/* Vintage Digital Camera Composition */}
          <div className="relative mx-auto w-full max-w-[380px] pt-4">
            <div className="vintage-camera-body">
              <div
                className="absolute -top-3 right-[34px] h-3 w-11 rounded-t-lg border border-[#C9789F] bg-[#E8A0BF]"
                aria-hidden="true"
              />
              <div className="mb-4 flex items-center justify-between">
                <div
                  className="h-[22px] w-[42px] rounded-[6px] border-2 border-[#FBCFE8] bg-[#4A4250] shadow-[inset_0_2px_6px_rgba(255,255,255,0.25)]"
                  aria-hidden="true"
                />
                <span className="rounded-full border border-[#FBCFE8] bg-white px-3 py-1 text-[0.68rem] font-semibold tracking-[0.16em] text-[#C9789F] uppercase">
                  Mouyly · 35mm
                </span>
                <div
                  className="h-[18px] w-[34px] rounded-[5px] border border-[#F9A8D4] bg-gradient-to-br from-white to-[#F3E8FF]"
                  aria-hidden="true"
                />
              </div>

              <div className="camera-lens-outer">
                <div
                  className="group relative h-full w-full cursor-pointer overflow-hidden rounded-full border-4 border-[#4A4250]"
                  tabIndex={0}
                  role="button"
                  aria-label="Enlarge memory: Keepsakes in lens"
                  onClick={() => onSelectMemory(CAMERA_LENS_MEMORY)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMemory(CAMERA_LENS_MEMORY);
                    }
                  }}
                >
                  <SafeImage
                    src={CAMERA_LENS_MEMORY.src}
                    alt={CAMERA_LENS_MEMORY.alt}
                    loading="lazy"
                    width={600}
                    height={600}
                    className="h-full w-full object-cover transition-transform duration-600 ease-[var(--ease-editorial)] group-hover:scale-[1.07]"
                    fallbackTitle={CAMERA_LENS_MEMORY.tag}
                  />
                </div>
              </div>

              <p className="mt-4 text-center font-[family-name:var(--font-script)] text-[1.45rem] text-[#C9789F]">
                Tap the lens or any Polaroid ♡
              </p>
            </div>
          </div>

          {/* Layered Polaroid Collage Grid */}
          <div className="grid grid-cols-1 gap-7 sm:grid-cols-2 sm:gap-6">
            {CAMERA_COLLAGE_MEMORIES.map((memory, index) => {
              const isLavenderTape = index === 1 || index === 2;
              return (
                <article
                  key={memory.id}
                  className={`collage-photo-card ${TILT_CLASSES[index] || ''}`}
                  tabIndex={0}
                  role="button"
                  aria-label={`Enlarge memory: ${memory.tag}`}
                  onClick={() => onSelectMemory(memory)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onSelectMemory(memory);
                    }
                  }}
                >
                  <div
                    className={`washi-tape ${isLavenderTape ? 'washi-tape--lavender' : ''}`}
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
                    {memory.description && (
                      <p className="mt-0.5 text-[var(--text-sm)] leading-[1.55] text-[#6B6470]">
                        {memory.description}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
