import { useState } from 'react';
import { Mail, Pencil, Phone, Plus, Trash2 } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Btn, Field, Modal, Tag, TextArea, TextInput } from '@/components/ui';
import type { Contact } from '@/data/types';

type Draft = {
  id?: string;
  name: string;
  relationship: string;
  email: string;
  phone: string;
  message: string;
  isPrimary: boolean;
};

const emptyDraft: Draft = {
  name: '',
  relationship: '',
  email: '',
  phone: '',
  message: '',
  isPrimary: false,
};

export default function Circle() {
  const { state, saveContact, removeContact } = useApp();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [deleteTarget, setDeleteTarget] = useState<Contact | null>(null);

  const submit = () => {
    if (!draft || !draft.name.trim()) return;
    saveContact({ ...draft, name: draft.name.trim() });
    setDraft(null);
  };

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="eyebrow mb-3">Circle</div>
          <h1 className="text-[32px] font-extrabold tracking-[-0.035em] sm:text-[40px]">
            Only the right people
            <span className="serif-italic text-coral"> should know</span>
          </h1>
          <p className="mt-3 max-w-[580px] text-[13px] leading-relaxed text-muted">
            Each trustee sees only what was addressed to them. The primary trustee confirms your status; everyone else
            receives their own part, and nothing more.
          </p>
        </div>
        <Btn variant="ink" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={14} strokeWidth={2} /> Invite trustee
        </Btn>
      </div>

      <div className="mt-9 grid gap-px border border-line bg-line md:grid-cols-2">
        {state.contacts.map((contact) => {
          const boundWills = state.wills.filter((w) => w.contactIds.includes(contact.id));
          return (
            <article key={contact.id} className="group relative bg-paper/70 p-6 transition-colors duration-300 hover:bg-paper">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-coral/25 bg-coral/10">
                    <span className="serif-italic text-[20px] text-coral-deep">{contact.name.slice(0, 1)}</span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-[17px] font-bold tracking-tight">{contact.name}</h3>
                      {contact.isPrimary && <Tag tone="coral">Primary trustee</Tag>}
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-muted">{contact.relationship || 'Relationship not set'}</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => setDraft({ ...contact })}
                    className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                    aria-label="Edit"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(contact)}
                    className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-coral/10 hover:text-coral-deep"
                    aria-label="Remove"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {contact.message && (
                <p className="mt-4 border-l-2 border-coral/30 pl-3 text-[12px] leading-[1.8] text-ink-soft">
                  {contact.message}
                </p>
              )}

              <div className="mt-4 space-y-1.5 text-[11.5px] text-muted">
                <div className="flex items-center gap-2">
                  <Mail size={12} className="text-faint" /> {contact.email || '—'}
                </div>
                <div className="flex items-center gap-2">
                  <Phone size={12} className="text-faint" /> {contact.phone || '—'}
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-1.5 border-t border-line pt-3">
                {boundWills.length ? (
                  boundWills.map((w) => (
                    <span key={w.id} className="rounded-full bg-ink/5 px-2.5 py-0.5 text-[10.5px] text-ink-soft">
                      {w.title}
                    </span>
                  ))
                ) : (
                  <span className="text-[10.5px] text-faint">Not part of any will yet</span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {state.contacts.length === 0 && (
        <div className="mt-8 border border-dashed border-line px-6 py-16 text-center text-[13px] text-muted">
          No trustees yet. Invite someone you trust completely.
        </div>
      )}

      {draft && (
        <Modal
          open
          onClose={() => setDraft(null)}
          eyebrow={draft.id ? 'Edit trustee' : 'Invite trustee'}
          title={draft.id ? draft.name : 'Who will carry this out'}
          footer={
            <>
              <Btn variant="line" onClick={() => setDraft(null)}>
                Cancel
              </Btn>
              <Btn variant="ink" onClick={submit} disabled={!draft.name.trim()}>
                Save
              </Btn>
            </>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Name">
              <TextInput autoFocus value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="e.g. Yizhou Shen" />
            </Field>
            <Field label="Relationship">
              <TextInput
                value={draft.relationship}
                onChange={(e) => setDraft({ ...draft, relationship: e.target.value })}
                placeholder="Spouse / Child / Friend / Lawyer"
              />
            </Field>
            <Field label="Email">
              <TextInput value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} placeholder="name@example.com" />
            </Field>
            <Field label="Phone">
              <TextInput value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} placeholder="+86 138 0000 0000" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Words for them" hint="delivered alongside the will">
                <TextArea
                  rows={3}
                  value={draft.message}
                  onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                  placeholder="e.g. Nothing is released until you confirm my status."
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <label className="flex cursor-pointer items-center gap-3 border border-line bg-paper px-4 py-3">
                <input
                  type="checkbox"
                  checked={draft.isPrimary}
                  onChange={(e) => setDraft({ ...draft, isPrimary: e.target.checked })}
                  className="h-3.5 w-3.5 accent-[#e1795f]"
                />
                <span className="text-[12px] text-ink-soft">Set as primary trustee (confirms the final trigger)</span>
              </label>
            </div>
          </div>
        </Modal>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        eyebrow="Remove"
        title={`Remove “${deleteTarget?.name ?? ''}”?`}
        footer={
          <>
            <Btn variant="line" onClick={() => setDeleteTarget(null)}>
              Keep them
            </Btn>
            <Btn
              variant="coral"
              onClick={() => {
                if (deleteTarget) removeContact(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              Remove
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">
          They are removed from every will’s delivery list and will not be notified again.
        </p>
      </Modal>
    </div>
  );
}
