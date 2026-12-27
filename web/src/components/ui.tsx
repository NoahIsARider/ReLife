import { useEffect, type ButtonHTMLAttributes, type InputHTMLAttributes, type ReactNode, type SelectHTMLAttributes, type TextareaHTMLAttributes } from 'react';

export function Spark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden className={`inline-block shrink-0 ${className}`} style={{ width: '1em', height: '1em' }}>
      <path d="M12 0c.55 6.2 5.25 10.9 12 12-6.75 1.1-11.45 5.8-12 12-.55-6.2-5.25-10.9-12-12C6.75 10.9 11.45 6.2 12 0Z" />
    </svg>
  );
}

type BtnVariant = 'ink' | 'coral' | 'line' | 'ghost';

export function Btn({
  variant = 'ink',
  className = '',
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: BtnVariant }) {
  const base =
    'focus-ring inline-flex items-center justify-center gap-2 rounded-full text-[13px] font-medium tracking-wide transition-all duration-300 disabled:opacity-40 disabled:pointer-events-none';
  const styles: Record<BtnVariant, string> = {
    ink: 'bg-ink text-ivory px-6 py-3 hover:bg-coral-deep hover:-translate-y-px',
    coral: 'bg-coral text-ivory px-6 py-3 hover:bg-coral-deep hover:-translate-y-px',
    line: 'border border-ink/25 text-ink px-6 py-3 hover:border-ink hover:bg-ink hover:text-ivory',
    ghost: 'text-ink-soft px-2 py-1 hover:text-coral-deep',
  };
  return (
    <button className={`${base} ${styles[variant]} ${className}`} {...rest}>
      {children}
    </button>
  );
}

export function Chip({
  active = false,
  children,
  onClick,
}: {
  active?: boolean;
  children: ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`focus-ring rounded-full border px-3.5 py-1.5 text-[12px] tracking-wide transition-colors duration-200 ${
        active
          ? 'border-ink bg-ink text-ivory'
          : 'border-line bg-paper/60 text-ink-soft hover:border-ink/40 hover:text-ink'
      }`}
    >
      {children}
    </button>
  );
}

export function Tag({ children, tone = 'muted' }: { children: ReactNode; tone?: 'muted' | 'coral' | 'sage' | 'slate' }) {
  const tones = {
    muted: 'border-line text-muted',
    coral: 'border-coral/40 text-coral-deep bg-coral/10',
    sage: 'border-sage/50 text-[#6f7d5f] bg-sage/10',
    slate: 'border-slate/40 text-[#5f6b7a] bg-slate/10',
  };
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] tracking-wide ${tones[tone]}`}>
      {children}
    </span>
  );
}

export function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 flex items-baseline gap-2 text-[12px] font-medium tracking-wide text-ink-soft">
        {label}
        {hint && <em className="font-sans text-[11px] font-normal not-italic text-faint">{hint}</em>}
      </span>
      {children}
    </label>
  );
}

const inputBase =
  'focus-ring w-full rounded-sm border border-line bg-paper px-3.5 py-2.5 text-[14px] text-ink transition-colors duration-200 hover:border-ink/30 focus:border-ink/50';

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputBase} ${props.className ?? ''}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${inputBase} resize-y leading-relaxed ${props.className ?? ''}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return <select {...props} className={`${inputBase} appearance-none pr-8 ${props.className ?? ''}`} />;
}

export function Modal({
  open,
  onClose,
  title,
  eyebrow,
  children,
  footer,
  wide = false,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  children: ReactNode;
  footer?: ReactNode;
  wide?: boolean;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto p-4 sm:items-center">
      <div className="fixed inset-0 bg-ink/20 backdrop-blur-[3px]" onClick={onClose} />
      <div
        className={`rise relative my-auto w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} border border-line bg-paper shadow-[0_30px_80px_-30px_rgba(23,19,15,0.45)]`}
      >
        <div className="flex items-start justify-between border-b border-line px-6 py-5">
          <div>
            {eyebrow && <div className="eyebrow mb-1">{eyebrow}</div>}
            <h3 className="text-[19px] font-bold tracking-tight">{title}</h3>
          </div>
          <button onClick={onClose} className="focus-ring -mr-1 -mt-1 p-1 text-muted transition-colors hover:text-ink" aria-label="Close">
            <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>
        </div>
        <div className="max-h-[68vh] overflow-y-auto px-6 py-5">{children}</div>
        {footer && <div className="flex justify-end gap-3 border-t border-line bg-ivory/50 px-6 py-4">{footer}</div>}
      </div>
    </div>
  );
}

export function SectionHead({
  index,
  eyebrow,
  title,
  desc,
  action,
}: {
  index?: string;
  eyebrow?: string;
  title: ReactNode;
  desc?: string;
  action?: ReactNode;
}) {
  return (
    <div className="mb-8">
      <div className="flex items-end justify-between gap-6">
        <div className="flex items-start gap-5">
          {index && <span className="numeral text-[56px] sm:text-[68px]">{index}</span>}
          <div>
            {eyebrow && <div className="eyebrow mb-2">{eyebrow}</div>}
            <h2 className="text-[26px] font-extrabold tracking-tight sm:text-[32px]">{title}</h2>
          </div>
        </div>
        {action}
      </div>
      {desc && <p className="mt-3 max-w-2xl text-[14px] leading-relaxed text-muted">{desc}</p>}
      <div className="rule mt-6" />
    </div>
  );
}

export function Stat({ value, label, unit, hint }: { value: ReactNode; label: string; hint?: string; unit?: string }) {
  return (
    <div className="px-5 py-4">
      <div className="flex items-baseline gap-1">
        <span className="tnum text-[30px] font-extrabold leading-none tracking-tight">{value}</span>
        {unit && <span className="text-[12px] text-muted">{unit}</span>}
      </div>
      <div className="mt-2 text-[12px] tracking-wide text-ink-soft">{label}</div>
      {hint && <div className="mt-0.5 text-[11px] text-faint">{hint}</div>}
    </div>
  );
}

export function Importance({ value }: { value: number }) {
  return (
    <span className="inline-flex items-center gap-[3px]" title={`Importance ${value}/5`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className={`h-[7px] w-[7px] rounded-full transition-colors ${
            i < value ? (value >= 4 ? 'bg-coral' : 'bg-ink/45') : 'bg-ink/10'
          }`}
        />
      ))}
    </span>
  );
}

export function Empty({ title, hint }: { title: string; hint?: string }) {
  return (
    <div className="flex flex-col items-center justify-center border border-dashed border-line bg-paper/40 px-6 py-16 text-center">
      <Spark className="mb-3 text-[18px] text-coral" />
      <p className="text-[14px] font-medium text-ink-soft">{title}</p>
      {hint && <p className="mt-1 text-[12px] text-faint">{hint}</p>}
    </div>
  );
}
