import { useEffect, useState } from 'react';
import { useHciSettings } from '../../context/HciSettingsContext';

const ROLE_PHRASES = [
  'Full-Stack Software Engineer · UI/UX Systems · AI Tooling',
  'Web Architecture · Java Backend · Python OR-Tools & FastAPI',
  'Calm Design Systems · Custom MCP Servers · Rust CLI',
];

export function TypewriterRole() {
  const { reducedMotion } = useHciSettings();
  const [phraseIdx, setPhraseIdx] = useState(0);
  const [charCount, setCharCount] = useState(14);
  const [deleting, setDeleting] = useState(false);

  const phrase = ROLE_PHRASES[phraseIdx];

  useEffect(() => {
    if (reducedMotion) return;

    let delay = deleting ? 16 : 26;
    if (!deleting && charCount === phrase.length) {
      delay = 2400;
    } else if (deleting && charCount === 0) {
      delay = 320;
    }

    const timer = window.setTimeout(() => {
      if (!deleting && charCount < phrase.length) {
        setCharCount((c) => c + 1);
      } else if (!deleting && charCount === phrase.length) {
        setDeleting(true);
      } else if (deleting && charCount > 0) {
        setCharCount((c) => c - 1);
      } else {
        setDeleting(false);
        setPhraseIdx((idx) => (idx + 1) % ROLE_PHRASES.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [charCount, deleting, phrase.length, reducedMotion]);

  if (reducedMotion) {
    return (
      <div className="mono typewriter-line">
        <span>{ROLE_PHRASES[0]}</span>
      </div>
    );
  }

  return (
    <div className="mono typewriter-line" aria-live="off">
      <span>{phrase.slice(0, charCount)}</span>
      <span className="typewriter-caret" aria-hidden="true" />
    </div>
  );
}
