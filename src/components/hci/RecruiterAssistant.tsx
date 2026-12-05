import React, { useState } from 'react';
import { ArrowRight, MessageSquare, RotateCcw, Send, X } from 'lucide-react';
import { PROFILE } from '../../data/portfolioData';

interface ChatMessage {
  role: 'assistant' | 'user';
  text: string;
}

const INITIAL_GREETING: ChatMessage = {
  role: 'assistant',
  text: 'Hi! Ask anything about Danial’s software works, background, or collaboration.',
};

const QUICK_PROMPTS = [
  'WeDRIVE FYP & Projects',
  'Education & Technical Skills',
  'Contact & Collaboration',
];

function matchReply(input: string): string {
  const q = input.toLowerCase();
  if (q.includes('wedrive') || q.includes('fyp') || q.includes('car') || q.includes('project') || q.includes('works')) {
    return 'Danial built WeDRIVE (Best Project UI/UX & AI), MBXplore (#2 Hackathon), an FTMK Timetable optimizer, multi-role Java food delivery, and AI/MCP systems.';
  }
  if (q.includes('hackathon') || q.includes('mbxplore') || q.includes('award')) {
    return 'MBXplore won 2nd Place in the Hackathon — a bilingual Melaka Night Market guide & stall portal built with HTML5, CSS3, JavaScript, and Supabase.';
  }
  if (q.includes('vtech') || q.includes('education') || q.includes('diploma') || q.includes('teknik') || q.includes('academic') || q.includes('skill') || q.includes('stack') || q.includes('rust') || q.includes('mcp')) {
    return 'Currently Year 3 BSc Software Development at UTeM (FTMK), following a UTeM Diploma in Electrical Engineering (incl. VTech training) and Civil Engineering at SM Teknik Melaka. Stack: Next.js, React, TypeScript, Java, Python, Rust, C++, SQL, MQL5 & MCP.';
  }
  if (q.includes('contact') || q.includes('email') || q.includes('phone') || q.includes('github') || q.includes('linkedin') || q.includes('collab') || q.includes('availab') || q.includes('intern')) {
    return `Danial is a Software Developer focusing on full-stack web applications, UI/UX systems, and AI tooling. Reach him at ${PROFILE.email} or ${PROFILE.phone}.`;
  }
  return 'Ask about Danial’s WeDRIVE FYP, MBXplore hackathon, UTeM Year 3 & Diploma background, software stack, or contact channels.';
}

export function RecruiterAssistant() {
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_GREETING]);

  const sendPrompt = (promptText: string) => {
    const clean = promptText.trim();
    if (!clean) return;
    setMessages((prev) => [
      ...prev,
      { role: 'user', text: clean },
      { role: 'assistant', text: matchReply(clean) },
    ]);
    setDraft('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt(draft);
  };

  const hasConversation = messages.length > 1;

  return (
    <div className="assistant-dock" style={{ position: 'fixed', bottom: '1.35rem', right: '1.35rem', zIndex: 55 }}>
      {open && (
        <div
          className="editorial-panel modal-surface-pop"
          style={{
            width: 'min(336px, calc(100vw - 2rem))',
            marginBottom: '0.75rem',
            padding: '1rem',
            borderRadius: '18px',
            boxShadow: 'var(--shadow-float)',
            borderColor: 'var(--border-strong)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.75rem',
          }}
          role="dialog"
          aria-label="Ask About Danial Quick Q&A"
        >
          {/* Minimal Header */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingBottom: '0.55rem', borderBottom: '1px solid var(--border-subtle)' }}>
            <div>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', lineHeight: 1.2 }}>Ask About Danial</div>
              <div className="mono" style={{ fontSize: '0.68rem', color: 'var(--text-muted)' }}>
                Quick Portfolio Q&amp;A
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              {hasConversation && (
                <button
                  type="button"
                  className="btn-circle btn-circle-sm btn-icon"
                  onClick={() => setMessages([INITIAL_GREETING])}
                  aria-label="Reset conversation"
                  title="Clear messages"
                >
                  <RotateCcw size={13} />
                </button>
              )}
              <button
                type="button"
                className="btn-circle btn-circle-sm btn-icon"
                onClick={() => setOpen(false)}
                aria-label="Close Q&A drawer"
              >
                <X size={14} />
              </button>
            </div>
          </div>

          {/* Calm Minimal Message Stream */}
          <div
            style={{
              maxHeight: '210px',
              overflowY: 'auto',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.5rem',
            }}
          >
            {messages.map((m, idx) => (
              <div
                key={idx}
                style={{
                  alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                  maxWidth: '90%',
                  padding: m.role === 'user' ? '0.55rem 0.8rem' : '0.6rem 0.78rem',
                  borderRadius: '12px',
                  background: m.role === 'user' ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                  color: m.role === 'user' ? '#ffffff' : 'var(--text-secondary)',
                  fontSize: '0.82rem',
                  lineHeight: 1.48,
                }}
              >
                {m.text}
              </div>
            ))}
          </div>

          {/* 3 Clean Suggested Topics (Only shown before conversation starts) */}
          {!hasConversation && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
              <div className="mono" style={{ fontSize: '0.66rem', color: 'var(--text-muted)', letterSpacing: '0.06em' }}>
                SUGGESTED QUESTIONS
              </div>
              {QUICK_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  className="qa-suggest-row"
                  onClick={() => sendPrompt(q)}
                >
                  <span>{q}</span>
                  <ArrowRight size={13} color="var(--text-muted)" />
                </button>
              ))}
            </div>
          )}

          {/* Clean Single Input Row */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '0.45rem', alignItems: 'center' }}>
            <input
              type="text"
              className="form-input"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="Ask a question..."
              style={{ padding: '0.52rem 0.85rem', fontSize: '0.82rem', borderRadius: '12px' }}
              aria-label="Ask a question about Danial Hakim"
            />
            <button
              type="submit"
              className="btn-circle btn-circle-sm btn-primary"
              aria-label="Send question"
            >
              <Send size={14} />
            </button>
          </form>
        </div>
      )}

      <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
        <button
          type="button"
          className="btn-circle btn-circle-lg btn-primary"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? 'Close Portfolio Q&A' : 'Open Portfolio Q&A'}
          title="Ask About Danial"
        >
          {open ? <X size={20} /> : <MessageSquare size={20} />}
        </button>
      </div>
    </div>
  );
}
