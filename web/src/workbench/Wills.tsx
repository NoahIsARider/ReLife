import { useState } from 'react';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/lib/store';
import { daysSince, formatDate } from '@/lib/format';
import { Btn, Field, Modal, Select, Tag, TextArea, TextInput } from '@/components/ui';
import { WILL_STATUS_META, type Will, type WillStatus } from '@/data/types';

type Draft = {
  id?: string;
  title: string;
  message: string;
  inactiveDays: number;
  status: WillStatus;
  assetIds: string[];
  contactIds: string[];
};

const emptyDraft: Draft = {
  title: '',
  message: '',
  inactiveDays: 30,
  status: 'draft',
  assetIds: [],
  contactIds: [],
};

export default function Wills() {
  const { state, saveWill, removeWill } = useApp();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Will | null>(null);

  const submit = () => {
    if (!draft || !draft.title.trim()) return;
    saveWill({ ...draft, title: draft.title.trim() });
    setDraft(null);
  };

  const toggle = (key: 'assetIds' | 'contactIds', id: string) => {
    if (!draft) return;
    const list = draft[key];
    setDraft({ ...draft, [key]: list.includes(id) ? list.filter((x) => x !== id) : [...list, id] });
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="eyebrow mb-3">Wills &amp; handover</div>
          <h1 className="text-[32px] font-extrabold tracking-[-0.035em] sm:text-[40px]">
            Write it down,
            <span className="serif-italic text-coral"> so it isn’t lost</span>
          </h1>
          <p className="mt-3 max-w-[580px] text-[13px] leading-relaxed text-muted">
            Every will holds words for a person and a condition for delivery. When the silence window ends, your
            trustees are notified step by step.
          </p>
        </div>
        <Btn variant="ink" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={14} strokeWidth={2} /> New will
        </Btn>
      </div>

      <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
        {[
          { label: 'In custody', value: state.wills.filter((w) => w.status === 'active').length, hint: 'triggers on silence' },
          { label: 'Drafts', value: state.wills.filter((w) => w.status === 'draft').length, hint: 'not yet in force' },
          {
            label: 'Assets bound',
            value: new Set(state.wills.flatMap((w) => w.assetIds)).size,
            hint: `${state.assets.length} in the vault`,
          },
        ].map((s) => (
          <div key={s.label} className="bg-paper/70 px-5 py-4">
            <div className="tnum text-[26px] font-extrabold leading-none">{s.value}</div>
            <div className="mt-2 text-[12px] text-ink-soft">{s.label}</div>
            <div className="mt-0.5 text-[11px] text-faint">{s.hint}</div>
          </div>
        ))}
      </div>

      <div className="mt-8 space-y-5">
        {state.wills.map((will, index) => {
          const silent = daysSince(will.lastActivityAt);
          const ratio = Math.min(100, Math.round((silent / will.inactiveDays) * 100));
          const meta = WILL_STATUS_META[will.status];
          const assets = state.assets.filter((a) => will.assetIds.includes(a.id));
          const contacts = state.contacts.filter((c) => will.contactIds.includes(c.id));
          return (
            <article key={will.id} className="group border border-line bg-paper/70 transition-colors duration-300 hover:bg-paper">
              <div className="flex flex-wrap items-start justify-between gap-4 px-6 pt-6">
                <div className="flex items-start gap-4">
                  <span className="numeral mt-1 text-[38px] opacity-70">{String(index + 1).padStart(2, '0')}</span>
                  <div>
                    <div className="flex items-center gap-2">
                      <Tag tone={will.status === 'active' ? 'sage' : will.status === 'triggered' ? 'coral' : 'muted'}>
                        {meta.label}
                      </Tag>
                      <span className="text-[10.5px] tracking-wide text-faint">created {formatDate(will.createdAt)}</span>
                    </div>
                    <h3 className="mt-2 text-[20px] font-bold tracking-tight">{will.title}</h3>
                  </div>
                </div>
                <div className="flex gap-1 opacity-60 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() =>
                      setDraft({
                        id: will.id,
                        title: will.title,
                        message: will.message,
                        inactiveDays: will.inactiveDays,
                        status: will.status,
                        assetIds: [...will.assetIds],
                        contactIds: [...will.contactIds],
                      })
                    }
                    className="focus-ring rounded-full p-2 text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                    aria-label="Edit"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(will)}
                    className="focus-ring rounded-full p-2 text-muted transition-colors hover:bg-coral/10 hover:text-coral-deep"
                    aria-label="Delete"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="mx-6 mt-4 line-clamp-3 whitespace-pre-line text-[12.5px] leading-[1.85] text-muted">
                {will.message || 'Nothing written yet.'}
              </p>

              <div className="mt-5 grid gap-6 border-t border-line px-6 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11.5px] text-muted">
                  <span>
                    silence window <span className="tnum text-ink">{will.inactiveDays}</span> days
                  </span>
                  <span>
                    silent for <span className="tnum text-ink">{silent}</span> days
                  </span>
                  <span>
                    assets <span className="tnum text-ink">{assets.length}</span>
                  </span>
                  <span>
                    trustees{' '}
                    <span className="text-ink">{contacts.length ? contacts.map((c) => c.name).join(', ') : 'none'}</span>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-[3px] w-24 bg-ink/10">
                    <div className={`h-full ${ratio >= 80 ? 'bg-coral' : 'bg-sage'}`} style={{ width: `${Math.max(ratio, 2)}%` }} />
                  </div>
                  <span className="tnum w-9 text-right text-[11px] text-faint">{ratio}%</span>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {state.wills.length === 0 && (
        <div className="mt-8 border border-dashed border-line px-6 py-16 text-center text-[13px] text-muted">
          No wills yet. Create one and write the first line.
        </div>
      )}

      {draft && (
        <Modal
          open
          wide
          onClose={() => setDraft(null)}
          eyebrow={draft.id ? 'Edit will' : 'New will'}
          title={draft.id ? draft.title : 'Write a new handover'}
          footer={
            <>
              <Btn variant="line" onClick={() => setDraft(null)}>
                Cancel
              </Btn>
              <Btn variant="ink" onClick={submit} disabled={!draft.title.trim()}>
                Save
              </Btn>
            </>
          }
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1.5fr_0.7fr]">
              <Field label="Title">
                <TextInput
                  autoFocus
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="e.g. Primary will · full handover"
                />
              </Field>
              <Field label="Status">
                <Select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as WillStatus })}>
                  {(Object.keys(WILL_STATUS_META) as WillStatus[]).map((key) => (
                    <option key={key} value={key}>
                      {WILL_STATUS_META[key].label}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field label="Message" hint="written for the trustee">
              <TextArea
                rows={5}
                value={draft.message}
                onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                placeholder="If you are reading this, I have been gone for a while…"
              />
            </Field>

            <Field label="Silence window" hint="days without a check-in before it triggers">
              <div className="flex flex-wrap items-center gap-2">
                <TextInput
                  type="number"
                  min={1}
                  max={365}
                  value={draft.inactiveDays}
                  onChange={(e) => setDraft({ ...draft, inactiveDays: Number(e.target.value) || 1 })}
                  className="w-24"
                />
                <span className="text-[12px] text-muted">days</span>
                <div className="ml-2 flex gap-1">
                  {[7, 15, 30, 60].map((n) => (
                    <button
                      key={n}
                      onClick={() => setDraft({ ...draft, inactiveDays: n })}
                      className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                        draft.inactiveDays === n ? 'border-ink bg-ink text-ivory' : 'border-line text-muted hover:border-ink/40'
                      }`}
                    >
                      {n}d
                    </button>
                  ))}
                </div>
              </div>
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="mb-2 text-[12px] font-medium text-ink-soft">Which assets are released</div>
                <div className="max-h-[190px] space-y-px overflow-y-auto border border-line">
                  {state.assets.map((asset) => {
                    const on = draft.assetIds.includes(asset.id);
                    return (
                      <button
                        key={asset.id}
                        onClick={() => toggle('assetIds', asset.id)}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12px] transition-colors ${
                          on ? 'bg-coral/10 text-ink' : 'bg-paper/60 text-muted hover:bg-paper'
                        }`}
                      >
                        <span className="truncate">{asset.name}</span>
                        <span className={`text-[10px] ${on ? 'text-coral-deep' : 'text-faint'}`}>{on ? 'bound' : 'bind'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="mb-2 text-[12px] font-medium text-ink-soft">Who receives them</div>
                <div className="space-y-px border border-line">
                  {state.contacts.map((contact) => {
                    const on = draft.contactIds.includes(contact.id);
                    return (
                      <button
                        key={contact.id}
                        onClick={() => toggle('contactIds', contact.id)}
                        className={`flex w-full items-center justify-between gap-2 px-3 py-2 text-left text-[12px] transition-colors ${
                          on ? 'bg-sage/15 text-ink' : 'bg-paper/60 text-muted hover:bg-paper'
                        }`}
                      >
                        <span className="truncate">
                          {contact.name}
                          <span className="ml-1.5 text-[10px] text-faint">{contact.relationship}</span>
                        </span>
                        <span className={`text-[10px] ${on ? 'text-[#6f7d5f]' : 'text-faint'}`}>{on ? 'chosen' : 'choose'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        eyebrow="Delete"
        title={`Delete “${deleteTarget?.title ?? ''}”?`}
        footer={
          <>
            <Btn variant="line" onClick={() => setDeleteTarget(null)}>
              Keep it
            </Btn>
            <Btn
              variant="coral"
              onClick={() => {
                if (deleteTarget) removeWill(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              Delete
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">
          This will stops being triggered, and its words cannot be recovered.
        </p>
      </Modal>
    </div>
  );
}
