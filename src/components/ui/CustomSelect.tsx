import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
  meta?: string;
}

interface CustomSelectProps {
  id?: string;
  labelId?: string;
  value: string;
  options: SelectOption[];
  onChange: (value: string) => void;
  variant?: 'pill' | 'field';
  ariaLabel?: string;
}

export function CustomSelect({
  id,
  labelId,
  value,
  options,
  onChange,
  variant = 'field',
  ariaLabel,
}: CustomSelectProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  const selected = options.find((o) => o.value === value) ?? options[0];

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };

    window.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleKey);
    };
  }, [open]);

  const isPill = variant === 'pill';

  return (
    <div ref={wrapRef} className="custom-select-wrap" style={{ position: 'relative', display: isPill ? 'inline-block' : 'block' }}>
      <button
        id={id}
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-labelledby={labelId}
        aria-label={ariaLabel}
        className={isPill ? 'btn-pill btn-secondary custom-select-trigger-pill' : 'form-input custom-select-trigger-field'}
        onClick={() => setOpen((o) => !o)}
      >
        <span className="custom-select-value">
          <span>{selected?.label}</span>
          {isPill && selected?.meta && (
            <span className="mono custom-select-meta">{selected.meta}</span>
          )}
        </span>
        <ChevronDown
          size={15}
          style={{
            flexShrink: 0,
            color: 'var(--text-muted)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            transition: 'transform var(--transition-fast)',
          }}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-activedescendant={selected ? `${id ?? 'opt'}-${selected.value}` : undefined}
          className="custom-select-menu"
        >
          {options.map((opt) => {
            const active = opt.value === value;
            return (
              <button
                key={opt.value}
                id={`${id ?? 'opt'}-${opt.value}`}
                type="button"
                role="option"
                aria-selected={active}
                className={`custom-select-option ${active ? 'is-selected' : ''}`}
                onClick={() => {
                  onChange(opt.value);
                  setOpen(false);
                }}
              >
                <span style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', textAlign: 'left', gap: '0.1rem' }}>
                  <span style={{ fontWeight: active ? 700 : 500, fontSize: '0.86rem' }}>{opt.label}</span>
                  {opt.meta && (
                    <span className="mono" style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                      {opt.meta}
                    </span>
                  )}
                </span>
                {active && <Check size={14} color="var(--accent-primary)" style={{ flexShrink: 0 }} />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
