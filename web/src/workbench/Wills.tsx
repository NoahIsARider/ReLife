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
          <div className="eyebrow mb-3">Will · 遗嘱与交接</div>
          <h1 className="text-[32px] font-extrabold tracking-tight sm:text-[38px]">
            写下来，
            <span className="serif-italic text-coral"> 就不会忘</span>
          </h1>
          <p className="mt-3 max-w-[560px] text-[13px] leading-relaxed text-muted">
            每份遗嘱都包含「说给谁听的话」和「什么时候交出去」。沉默期结束后，系统会逐级提醒你的受托人。
          </p>
        </div>
        <Btn variant="ink" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={14} strokeWidth={2} /> 新建遗嘱
        </Btn>
      </div>

      <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-3">
        {[
          { label: '托管中', value: state.wills.filter((w) => w.status === 'active').length, hint: '沉默后自动触发' },
          { label: '草案', value: state.wills.filter((w) => w.status === 'draft').length, hint: '尚未生效' },
          { label: '已绑定资产', value: new Set(state.wills.flatMap((w) => w.assetIds)).size, hint: `共 ${state.assets.length} 项资产` },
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
                      <span className="text-[10.5px] tracking-wide text-faint">创建于 {formatDate(will.createdAt)}</span>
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
                    aria-label="编辑"
                  >
                    <Pencil size={14} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(will)}
                    className="focus-ring rounded-full p-2 text-muted transition-colors hover:bg-coral/10 hover:text-coral-deep"
                    aria-label="删除"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>

              <p className="mx-6 mt-4 line-clamp-3 whitespace-pre-line text-[12.5px] leading-[1.9] text-muted">
                {will.message || '还没有写下正文。'}
              </p>

              <div className="mt-5 grid gap-6 border-t border-line px-6 py-4 sm:grid-cols-[1fr_auto] sm:items-center">
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-[11.5px] text-muted">
                  <span>
                    沉默期 <span className="tnum text-ink">{will.inactiveDays}</span> 天
                  </span>
                  <span>
                    已静默 <span className="tnum text-ink">{silent}</span> 天
                  </span>
                  <span>
                    关联资产 <span className="tnum text-ink">{assets.length}</span> 项
                  </span>
                  <span>
                    受托人{' '}
                    <span className="text-ink">
                      {contacts.length ? contacts.map((c) => c.name).join('、') : '未指定'}
                    </span>
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-[3px] w-24 bg-ink/10">
                    <div
                      className={`h-full ${ratio >= 80 ? 'bg-coral' : 'bg-sage'}`}
                      style={{ width: `${Math.max(ratio, 2)}%` }}
                    />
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
          还没有遗嘱。新建一份，写下第一句话。
        </div>
      )}

      {draft && (
        <Modal
          open
          wide
          onClose={() => setDraft(null)}
          eyebrow={draft.id ? '编辑遗嘱' : '新建遗嘱'}
          title={draft.id ? draft.title : '写一份新的交接安排'}
          footer={
            <>
              <Btn variant="line" onClick={() => setDraft(null)}>
                取消
              </Btn>
              <Btn variant="ink" onClick={submit} disabled={!draft.title.trim()}>
                保存
              </Btn>
            </>
          }
        >
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-[1.4fr_0.6fr]">
              <Field label="标题">
                <TextInput
                  autoFocus
                  value={draft.title}
                  onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                  placeholder="例如：主遗嘱 · 全量交接"
                />
              </Field>
              <Field label="状态">
                <Select value={draft.status} onChange={(e) => setDraft({ ...draft, status: e.target.value as WillStatus })}>
                  {(Object.keys(WILL_STATUS_META) as WillStatus[]).map((key) => (
                    <option key={key} value={key}>
                      {WILL_STATUS_META[key].label}
                    </option>
                  ))}
                </Select>
              </Field>
            </div>

            <Field label="正文" hint="写给受托人的话">
              <TextArea
                rows={5}
                value={draft.message}
                onChange={(e) => setDraft({ ...draft, message: e.target.value })}
                placeholder="如果你在读这段话，说明我已经离开一段时间了……"
              />
            </Field>

            <Field label="沉默期" hint="连续多少天未签到后触发">
              <div className="flex items-center gap-2">
                <TextInput
                  type="number"
                  min={1}
                  max={365}
                  value={draft.inactiveDays}
                  onChange={(e) => setDraft({ ...draft, inactiveDays: Number(e.target.value) || 1 })}
                  className="w-24"
                />
                <span className="text-[12px] text-muted">天</span>
                <div className="ml-2 flex gap-1">
                  {[7, 15, 30, 60].map((n) => (
                    <button
                      key={n}
                      onClick={() => setDraft({ ...draft, inactiveDays: n })}
                      className={`rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                        draft.inactiveDays === n ? 'border-ink bg-ink text-ivory' : 'border-line text-muted hover:border-ink/40'
                      }`}
                    >
                      {n} 天
                    </button>
                  ))}
                </div>
              </div>
            </Field>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <div className="mb-2 text-[12px] font-medium text-ink-soft">交付哪些资产</div>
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
                        <span className={`text-[10px] ${on ? 'text-coral-deep' : 'text-faint'}`}>{on ? '已绑定' : '绑定'}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <div>
                <div className="mb-2 text-[12px] font-medium text-ink-soft">交付给谁</div>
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
                        <span className={`text-[10px] ${on ? 'text-[#6f7d5f]' : 'text-faint'}`}>{on ? '已选择' : '选择'}</span>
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
        eyebrow="删除确认"
        title={`删除「${deleteTarget?.title ?? ''}」？`}
        footer={
          <>
            <Btn variant="line" onClick={() => setDeleteTarget(null)}>
              保留
            </Btn>
            <Btn
              variant="coral"
              onClick={() => {
                if (deleteTarget) removeWill(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              确认删除
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">删除后这份嘱托将不再被触发，正文也无法恢复。</p>
      </Modal>
    </div>
  );
}
