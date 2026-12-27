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
          <div className="eyebrow mb-3">Circle · 亲友圈</div>
          <h1 className="text-[32px] font-extrabold tracking-tight sm:text-[38px]">
            只让该知道的人
            <span className="serif-italic text-coral"> 知道</span>
          </h1>
          <p className="mt-3 max-w-[560px] text-[13px] leading-relaxed text-muted">
            每位受托人只能看到自己被交付的那部分。主受托人负责确认状态，其余人各自收到属于自己的嘱托。
          </p>
        </div>
        <Btn variant="ink" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={14} strokeWidth={2} /> 邀请受托人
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
                      {contact.isPrimary && <Tag tone="coral">主受托人</Tag>}
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-muted">{contact.relationship || '未填写关系'}</p>
                  </div>
                </div>
                <div className="flex gap-1 opacity-0 transition-opacity group-hover:opacity-100">
                  <button
                    onClick={() => setDraft({ ...contact })}
                    className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                    aria-label="编辑"
                  >
                    <Pencil size={13} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(contact)}
                    className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-coral/10 hover:text-coral-deep"
                    aria-label="移除"
                  >
                    <Trash2 size={13} />
                  </button>
                </div>
              </div>

              {contact.message && (
                <p className="mt-4 border-l-2 border-coral/30 pl-3 text-[12px] leading-[1.85] text-ink-soft">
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
                  <span className="text-[10.5px] text-faint">尚未参与任何遗嘱</span>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {state.contacts.length === 0 && (
        <div className="mt-8 border border-dashed border-line px-6 py-16 text-center text-[13px] text-muted">
          还没有受托人。邀请一位你完全信任的人。
        </div>
      )}

      {draft && (
        <Modal
          open
          onClose={() => setDraft(null)}
          eyebrow={draft.id ? '编辑受托人' : '邀请受托人'}
          title={draft.id ? draft.name : '谁会接手你的事'}
          footer={
            <>
              <Btn variant="line" onClick={() => setDraft(null)}>
                取消
              </Btn>
              <Btn variant="ink" onClick={submit} disabled={!draft.name.trim()}>
                保存
              </Btn>
            </>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="姓名">
              <TextInput autoFocus value={draft.name} onChange={(e) => setDraft({ ...draft, name: e.target.value })} placeholder="例如：沈亦舟" />
            </Field>
            <Field label="关系">
              <TextInput
                value={draft.relationship}
                onChange={(e) => setDraft({ ...draft, relationship: e.target.value })}
                placeholder="配偶 / 子女 / 挚友 / 律师"
              />
            </Field>
            <Field label="邮箱">
              <TextInput value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} placeholder="name@example.com" />
            </Field>
            <Field label="电话">
              <TextInput value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} placeholder="138****0000" />
            </Field>
            <div className="sm:col-span-2">
              <Field label="交代给 TA 的话" hint="会和遗嘱一起交付">
                <TextArea
                  rows={3}
                  value={draft.message}
                  onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                  placeholder="例如：所有流程由你确认后启动。"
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
                <span className="text-[12px] text-ink-soft">设为主受托人（负责最终确认状态）</span>
              </label>
            </div>
          </div>
        </Modal>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        eyebrow="移除确认"
        title={`移除「${deleteTarget?.name ?? ''}」？`}
        footer={
          <>
            <Btn variant="line" onClick={() => setDeleteTarget(null)}>
              保留
            </Btn>
            <Btn
              variant="coral"
              onClick={() => {
                if (deleteTarget) removeContact(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              确认移除
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">TA 会从所有遗嘱的交付名单中移除，且不再收到任何通知。</p>
      </Modal>
    </div>
  );
}
