import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MemoryItem } from '../data/scrapbookData';
import { SafeImage } from './SafeImage';

interface MemoryLightboxProps {
  memories: MemoryItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export const MemoryLightbox: React.FC<MemoryLightboxProps> = ({
  memories,
  activeIndex,
  onClose,
  onNavigate,
}) => {
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const isOpen = activeIndex !== null && memories[activeIndex] !== undefined;
  const activeMemory = isOpen && activeIndex !== null ? memories[activeIndex] : null;

  useEffect(() => {
    if (isOpen) {
      closeBtnRef.current?.focus();
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + memories.length) % memories.length);
      } else if (event.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % memories.length);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeIndex, memories.length, onClose, onNavigate]);

  if (!isOpen || !activeMemory || activeIndex === null) {
    return null;
  }

  return (
    <div
      id="memory-lightbox"
      className="fixed inset-0 z-[1000] flex items-center justify-center bg-[rgba(74,66,80,0.76)] p-5 backdrop-blur-[6px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-caption"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="relative w-full max-w-[720px] rounded-[24px] border-2 border-[#FBCFE8] bg-white p-4 shadow-[var(--shadow-float)]">
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label="Close photo preview"
          className="absolute top-3 right-3 z-[3] flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[rgba(232,160,191,0.55)] bg-white/95 text-[#4A4250] transition-[background-color,transform] duration-200 hover:scale-105 hover:bg-[#FCE7F3]"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative">
          <button
            type="button"
            onClick={() => onNavigate((activeIndex - 1 + memories.length) % memories.length)}
            aria-label="Previous memory"
            className="absolute top-1/2 left-2.5 z-[2] flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[rgba(232,160,191,0.55)] bg-white/92 text-[#4A4250] transition-colors hover:bg-[#FCE7F3]"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>

          <SafeImage
            src={activeMemory.src}
            alt={activeMemory.alt}
            className="max-h-[70vh] w-full rounded-[16px] object-cover"
            fallbackTitle={activeMemory.caption}
          />

          <button
            type="button"
            onClick={() => onNavigate((activeIndex + 1) % memories.length)}
            aria-label="Next memory"
            className="absolute top-1/2 right-2.5 z-[2] flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[rgba(232,160,191,0.55)] bg-white/92 text-[#4A4250] transition-colors hover:bg-[#FCE7F3]"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="px-2 pt-4 pb-1.5 text-center">
          <div className="inline-flex items-center gap-3">
            <span className="text-[var(--text-xs)] tracking-[0.14em] text-[#C9789F] uppercase">
              {activeMemory.tag}
            </span>
            <span aria-hidden="true" className="text-[#E8A0BF]">
              ·
            </span>
            <span className="text-[var(--text-xs)] text-[#6B6470]">{activeMemory.date}</span>
          </div>
          <p
            id="lightbox-caption"
            className="mt-1 font-[family-name:var(--font-heading)] text-xl text-[#4A4250]"
          >
            {activeMemory.caption}
          </p>
        </div>
      </div>
    </div>
  );
};
