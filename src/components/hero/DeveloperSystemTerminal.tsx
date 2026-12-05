import { useEffect, useState } from 'react';
import { RotateCw, Terminal } from 'lucide-react';
import { useHciSettings } from '../../context/HciSettingsContext';

type LineTone = 'cmd' | 'ok' | 'code' | 'accent' | 'dim';

interface TerminalLine {
  text: string;
  tone: LineTone;
}

interface TerminalScene {
  id: string;
  session: string;
  lines: TerminalLine[];
}

const SCENES: TerminalScene[] = [
  {
    id: 'boot',
    session: 'SYS://DANIAL.DEV — zsh',
    lines: [
      { text: '$ sysctl dev.danial.profile --all', tone: 'cmd' },
      { text: 'UTeM Year 3 CS (Software Dev) | Diploma FKE (VTech)', tone: 'dim' },
      { text: '$ cargo build --release --workspace', tone: 'cmd' },
      { text: '   Compiling mcp-server v0.4.2 (10 endpoints)', tone: 'code' },
      { text: '   Compiling algo-signal-cli v1.8.0 (Rust CLI)', tone: 'code' },
      { text: '[OK] target built in 0.48s — zero warnings', tone: 'ok' },
      { text: '$ python3 scheduler_ortools.py --grid=20x5', tone: 'cmd' },
      { text: '-> 0 clash found · telemetry active · ready', tone: 'accent' },
    ],
  },
  {
    id: 'fullstack',
    session: 'APP://wedrive_backend.java — Full-Stack & UI',
    lines: [
      { text: '$ javac -d out src/WeDriveApiServer.java && java Main', tone: 'cmd' },
      { text: '[OK] JWT HS256 Auth + 7-table MySQL schema active', tone: 'ok' },
      { text: '$ npm run build --workspace=web-ui', tone: 'cmd' },
      { text: '   Rendered 23 live vehicles + AI Spotlight cards', tone: 'code' },
      { text: '   EN/BM toggle & Light/Dark tokens verified', tone: 'accent' },
      { text: '$ curl -s localhost:8080/health | jq .status', tone: 'cmd' },
      { text: '"healthy" — latency 12ms · 4.9★ UX verified', tone: 'ok' },
      { text: '-> full-stack services synced · standing by', tone: 'dim' },
    ],
  },
  {
    id: 'hci',
    session: 'TEST://ui-ergonomics — Vite + Playwright',
    lines: [
      { text: '$ npx playwright test --audit=affordance', tone: 'cmd' },
      { text: '[PASS] 1:1 circular icon buttons (0 ovals)', tone: 'ok' },
      { text: '[PASS] WCAG AAA daylight contrast ratio (16.2:1)', tone: 'ok' },
      { text: '[PASS] pill vs flat metadata tokens isolated', tone: 'ok' },
      { text: '$ npx tsc --noEmit && npm run build', tone: 'cmd' },
      { text: 'dist/assets/index.js   283.8 kB │ gzip: 83.5 kB', tone: 'code' },
      { text: '[OK] production bundle compiled cleanly', tone: 'accent' },
      { text: '-> system standby · awaiting next command', tone: 'dim' },
    ],
  },
];

const INITIAL_LINE_COUNT = 5;

const TONE_COLOR: Record<LineTone, string> = {
  cmd: '#f4f4f5',
  ok: '#4ade80',
  code: '#cbd5e1',
  accent: '#60a5fa',
  dim: '#94a3b8',
};

export function DeveloperSystemTerminal() {
  const { reducedMotion } = useHciSettings();
  const [sceneIdx, setSceneIdx] = useState(0);
  const [lineIdx, setLineIdx] = useState(INITIAL_LINE_COUNT);
  const [charIdx, setCharIdx] = useState(14);

  const scene = SCENES[sceneIdx];

  const handleCycleScene = () => {
    setSceneIdx((prev) => (prev + 1) % SCENES.length);
    setLineIdx(1);
    setCharIdx(0);
  };

  useEffect(() => {
    if (reducedMotion) return;

    const currentLine = scene.lines[lineIdx];

    const timer = window.setTimeout(() => {
      if (!currentLine) {
        // Hold completed screen briefly before smoothly moving to next developer sequence
        setSceneIdx((prev) => (prev + 1) % SCENES.length);
        setLineIdx(1);
        setCharIdx(0);
        return;
      }

      if (charIdx < currentLine.text.length) {
        setCharIdx((c) => c + 1);
      } else {
        const nextLine = lineIdx + 1;
        setLineIdx(nextLine);
        setCharIdx(0);
      }
    }, !currentLine ? 2200 : charIdx >= currentLine.text.length ? 220 : 26);

    return () => window.clearTimeout(timer);
  }, [charIdx, lineIdx, reducedMotion, scene]);

  const displayedLines = reducedMotion
    ? scene.lines
    : scene.lines.slice(0, Math.min(lineIdx + 1, scene.lines.length));

  return (
    <div className="dev-terminal-shell" aria-label="Live developer system terminal simulation">
      <div className="dev-terminal-scanlines" aria-hidden="true" />

      {/* Crisp Technical Header Bar (zero cliché stoplight dots) */}
      <div className="dev-terminal-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', minWidth: 0 }}>
          <Terminal size={13} color="#60a5fa" />
          <span
            className="mono"
            style={{
              fontSize: '0.72rem',
              color: '#cbd5e1',
              fontWeight: 600,
              letterSpacing: '0.03em',
              whiteSpace: 'nowrap',
              overflow: 'hidden',
              textOverflow: 'ellipsis',
            }}
          >
            {scene.session}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexShrink: 0 }}>
          <span className="mono" style={{ fontSize: '0.68rem', color: '#71717a' }}>
            0{sceneIdx + 1}/0{SCENES.length}
          </span>
          <button
            type="button"
            className="btn-circle btn-circle-sm btn-terminal-action"
            style={{ '--circle-size': '28px' } as React.CSSProperties}
            onClick={handleCycleScene}
            aria-label="Switch developer terminal sequence"
            title="Switch system stream"
          >
            <RotateCw size={12} />
          </button>
        </div>
      </div>

      {/* Monospace Streaming Code / System Log Body */}
      <div className="dev-terminal-body mono">
        {displayedLines.map((line, i) => {
          const isTypingLine = !reducedMotion && i === lineIdx && lineIdx < scene.lines.length;
          const isFinishedCursor =
            !reducedMotion && lineIdx >= scene.lines.length && i === scene.lines.length - 1;
          const visibleText = isTypingLine ? line.text.slice(0, charIdx) : line.text;

          return (
            <div
              key={`${scene.id}-${i}`}
              style={{
                color: TONE_COLOR[line.tone],
                minHeight: '1.25em',
                wordBreak: 'break-word',
              }}
            >
              {visibleText}
              {(isTypingLine || isFinishedCursor) && (
                <span className="dev-terminal-cursor" aria-hidden="true">
                  ▊
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Footer Telemetry */}
      <div className="dev-terminal-footer mono">
        <span>Civil · Electrical · Software &amp; AI Systems</span>
        <span style={{ color: '#60a5fa' }}>{reducedMotion ? 'STATIC MODE' : 'TYPING STREAM'}</span>
      </div>
    </div>
  );
}
