import React, { useEffect, useRef, useState } from 'react';
import { BookHeart, Flower2, Heart, Sparkles } from 'lucide-react';
import { prefersReducedMotion, spawnSealHearts } from '../utils/particles';

interface EnvelopeScreenProps {
  onEnterScrapbook: () => void;
}

export const EnvelopeScreen: React.FC<EnvelopeScreenProps> = ({ onEnterScrapbook }) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'open' | 'expanded' | 'leaving'>('sealed');
  const sealBtnRef = useRef<HTMLButtonElement>(null);
  const timersRef = useRef<number[]>([]);

  useEffect(() => {
    return () => {
      timersRef.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');

    const reduced = prefersReducedMotion();
    if (!reduced) {
      spawnSealHearts(sealBtnRef.current);
    }

    const flapDelay = reduced ? 50 : 320;
    const modalDelay = reduced ? 120 : 1250;

    const t1 = window.setTimeout(() => {
      setStage('open');
    }, flapDelay);

    const t2 = window.setTimeout(() => {
      setStage('expanded');
    }, modalDelay);

    timersRef.current.push(t1, t2);
  };

  const handleReadLetter = () => {
    if (stage === 'leaving') return;
    setStage('leaving');

    const reduced = prefersReducedMotion();
    const transitionDelay = reduced ? 60 : 620;

    const t3 = window.setTimeout(() => {
      onEnterScrapbook();
    }, transitionDelay);

    timersRef.current.push(t3);
  };

  const screenClasses = [
    'envelope-screen',
    stage === 'opening' || stage === 'open' || stage === 'expanded' || stage === 'leaving'
      ? 'is-opening'
      : '',
    stage === 'open' || stage === 'expanded' || stage === 'leaving' ? 'is-open' : '',
    stage === 'expanded' || stage === 'leaving' ? 'is-letter-expanded' : '',
    stage === 'leaving' ? 'is-leaving' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <section
      id="envelope-screen"
      className={screenClasses}
      aria-label="Interactive birthday love letter envelope"
    >
      <div className="envelope-backdrop" aria-hidden="true">
        <div className="glow-orb glow-orb--1" />
        <div className="glow-orb glow-orb--2" />
        <Heart className="floating-accent floating-accent--1 h-6 w-6" />
        <Flower2 className="floating-accent floating-accent--2 h-6 w-6" />
        <Sparkles className="floating-accent floating-accent--3 h-5 w-5" />
        <Heart className="floating-accent floating-accent--4 h-6 w-6" />
      </div>

      <header className="envelope-intro">
        <h1 className="envelope-title">A Special Letter For You</h1>
        <p className="envelope-subtitle">
          Tap the pink heart seal to open our little memory book…
        </p>
      </header>

      <div className="envelope-stage">
        <div className="envelope-3d">
          <div className="envelope-back" />

          <div className="envelope-letter-preview" aria-hidden="true">
            <span className="envelope-letter-preview-script">My Dearest Seang Mouyly</span>
            <span className="envelope-letter-preview-line" />
            <span className="envelope-letter-preview-text">A pink scrapbook made just for you…</span>
          </div>

          <div className="envelope-fold-left" />
          <div className="envelope-fold-right" />
          <div className="envelope-pocket" />

          <div className="envelope-top-flap">
            <div className="envelope-top-flap-face" />
          </div>

          <button
            ref={sealBtnRef}
            type="button"
            id="heart-seal-btn"
            className="heart-seal-btn"
            onClick={handleOpenEnvelope}
            aria-label="Tap the heart seal to open your birthday letter"
          >
            <Heart className="h-7 w-7 fill-current" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        className="envelope-letter-modal"
        role="dialog"
        aria-modal={stage === 'expanded'}
        aria-hidden={stage !== 'expanded' && stage !== 'leaving'}
        aria-labelledby="revealed-letter-heading"
      >
        <article className="revealed-letter-card">
          <span className="revealed-letter-badge">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Our Little Pink Memory Book
          </span>
          <h2 id="revealed-letter-heading" className="revealed-letter-heading">
            Happy Birthday, My Love
          </h2>
          <p className="revealed-letter-subtitle">Today is all about you, Seang Mouyly.</p>
          <p className="revealed-letter-message">
            I gathered our favorite photographs, little notes, and birthday wishes into this digital
            scrapbook so you can feel how deeply you are loved today and always.
          </p>
          <div className="mt-7 flex justify-center">
            <button
              type="button"
              id="read-letter-btn"
              className="btn-scrapbook btn-scrapbook--rose"
              onClick={handleReadLetter}
            >
              <BookHeart className="h-[17px] w-[17px]" aria-hidden="true" />
              <span>Open Memory Book</span>
            </button>
          </div>
        </article>
      </div>
    </section>
  );
};
