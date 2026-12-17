/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { CelebrationSection } from './components/CelebrationSection';
import { EnvelopeScreen } from './components/EnvelopeScreen';
import { FinalSurpriseSection } from './components/FinalSurpriseSection';
import { HeroSection } from './components/HeroSection';
import { MemoriesNotebook } from './components/MemoriesNotebook';
import { MemoryCameraSection } from './components/MemoryCameraSection';
import { MemoryLightbox } from './components/MemoryLightbox';
import { ScrapbookHeader } from './components/ScrapbookHeader';
import { StoryTimelineSection } from './components/StoryTimelineSection';
import { ThingsILoveSection } from './components/ThingsILoveSection';
import {
  ALL_LIGHTBOX_MEMORIES,
  DEFAULT_LETTER_DATA,
  MemoryItem,
} from './data/scrapbookData';

const STORAGE_KEY_SENDER = 'mouyly_scrapbook_sender_v1';

export default function App() {
  const [hasEnteredScrapbook, setHasEnteredScrapbook] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [senderName, setSenderName] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_SENDER);
      return saved && saved.trim() ? saved : DEFAULT_LETTER_DATA.signatureName;
    } catch {
      return DEFAULT_LETTER_DATA.signatureName;
    }
  });

  const handleUpdateSenderName = (name: string) => {
    setSenderName(name);
    try {
      localStorage.setItem(STORAGE_KEY_SENDER, name);
    } catch {
      // Ignore storage write errors
    }
  };

  const handleSelectMemory = (memory: MemoryItem) => {
    const idx = ALL_LIGHTBOX_MEMORIES.findIndex((item) => item.id === memory.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const handleEnterScrapbook = () => {
    setHasEnteredScrapbook(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleReplayEnvelope = () => {
    setHasEnteredScrapbook(false);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen bg-[#FFF5FA] text-[#6B6470]">
      {!hasEnteredScrapbook ? (
        <EnvelopeScreen onEnterScrapbook={handleEnterScrapbook} />
      ) : (
        <main id="main-experience">
          <ScrapbookHeader />
          <HeroSection />
          <MemoriesNotebook
            onSelectMemory={handleSelectMemory}
            senderName={senderName}
            onUpdateSenderName={handleUpdateSenderName}
          />
          <MemoryCameraSection onSelectMemory={handleSelectMemory} />
          <ThingsILoveSection />
          <StoryTimelineSection onSelectMemory={handleSelectMemory} />
          <CelebrationSection />
          <FinalSurpriseSection
            senderName={senderName}
            onReplayEnvelope={handleReplayEnvelope}
          />
        </main>
      )}

      <MemoryLightbox
        memories={ALL_LIGHTBOX_MEMORIES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(newIdx) => setLightboxIndex(newIdx)}
      />
    </div>
  );
}
