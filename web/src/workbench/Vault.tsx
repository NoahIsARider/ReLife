import { useMemo, useState } from 'react';
import { Eye, EyeOff, Pencil, Plus, Search, Trash2 } from 'lucide-react';
import { useApp } from '@/lib/store';
import { maskSecret } from '@/lib/format';
import { Btn, Chip, Empty, Field, Importance, Modal, Select, Tag, TextArea, TextInput } from '@/components/ui';
import { CATEGORY_META, type Asset, type AssetCategory } from '@/data/types';

type Draft = {
  id?: string;
  name: string;
  category: AssetCategory;
  platform: string;
  account: string;
  password: string;
  url: string;
  notes: string;
  importance: number;
};

const emptyDraft: Draft = {
  name: '',
  category: 'social',
  platform: '',
  account: '',
  password: '',
  url: '',
  notes: '',
  importance: 3,
};

export default function Vault() {
  const { state, saveAsset, removeAsset } = useApp();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<AssetCategory | 'all'>('all');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [deleteTarget, setDeleteTarget] = useState<Asset | null>(null);

  const assets = useMemo(() => {
    const q = query.trim().toLowerCase();
    return state.assets
      .filter((a) => (category === 'all' ? true : a.category === category))
      .filter((a) => (q ? [a.name, a.platform, a.account, a.notes].some((v) => v.toLowerCase().includes(q)) : true))
      .sort((a, b) => b.importance - a.importance);
  }, [state.assets, query, category]);

  const assigned = new Set(state.wills.flatMap((w) => w.assetIds));

  const submit = () => {
    if (!draft || !draft.name.trim()) return;
    saveAsset({ ...draft, name: draft.name.trim(), platform: draft.platform.trim() });
    setDraft(null);
  };

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: state.assets.length };
    for (const a of state.assets) map[a.category] = (map[a.category] ?? 0) + 1;
    return map;
  }, [state.assets]);

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-5">
        <div>
          <div className="eyebrow mb-3">Vault</div>
          <h1 className="text-[32px] font-extrabold tracking-[-0.035em] sm:text-[40px]">
            Every key
            <span className="serif-italic text-coral"> you leave behind</span>
          </h1>
          <p className="mt-3 max-w-[540px] text-[13px] leading-relaxed text-muted">
            {state.assets.length} assets on file, {state.assets.filter((a) => a.importance >= 4).length} of them
            high-value. Passwords stay hidden until you choose to look.
          </p>
        </div>
        <Btn variant="ink" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={14} strokeWidth={2} /> Add asset
        </Btn>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <Chip active={category === 'all'} onClick={() => setCategory('all')}>
            All {counts.all}
          </Chip>
          {(Object.keys(CATEGORY_META) as AssetCategory[]).map((key) => (
            <Chip key={key} active={category === key} onClick={() => setCategory(key)}>
              {CATEGORY_META[key].label} {counts[key] ?? 0}
            </Chip>
          ))}
        </div>
        <div className="relative w-full lg:w-[260px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-faint" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search name, platform, note"
            className="focus-ring w-full rounded-full border border-line bg-paper/70 py-2 pl-9 pr-3 text-[12.5px] outline-none transition-colors hover:border-ink/30 focus:border-ink/40"
          />
        </div>
      </div>

      {assets.length === 0 ? (
        <div className="mt-8">
          <Empty title="No assets match" hint="Try another keyword, or register something new." />
        </div>
      ) : (
        <div className="mt-6 grid gap-px border border-line bg-line md:grid-cols-2">
          {assets.map((asset) => {
            const isRevealed = revealed[asset.id];
            const bound = assigned.has(asset.id);
            return (
              <article key={asset.id} className="group relative bg-paper/70 p-5 transition-colors duration-300 hover:bg-paper">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] tracking-[0.18em] text-muted">{CATEGORY_META[asset.category].label}</span>
                      {asset.importance >= 4 && <span className="h-1 w-1 rounded-full bg-coral" />}
                    </div>
                    <h3 className="mt-1.5 truncate text-[17px] font-bold tracking-tight">{asset.name}</h3>
                    <p className="mt-0.5 truncate text-[11.5px] text-faint">{asset.platform || 'No platform'}</p>
                  </div>
                  <Importance value={asset.importance} />
                </div>

                <dl className="mt-4 space-y-1.5 text-[11.5px]">
                  <div className="flex items-baseline gap-2">
                    <dt className="w-14 shrink-0 text-faint">Account</dt>
                    <dd className="truncate text-ink-soft">{asset.account || '—'}</dd>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <dt className="w-14 shrink-0 text-faint">Password</dt>
                    <dd className="flex min-w-0 flex-1 items-center gap-2">
                      <span className={`truncate ${isRevealed ? 'text-ink' : 'tracking-[0.18em] text-ink-soft'}`}>
                        {isRevealed ? asset.password || 'Not set' : maskSecret(asset.password)}
                      </span>
                      <button
                        onClick={() => setRevealed((r) => ({ ...r, [asset.id]: !r[asset.id] }))}
                        className="focus-ring shrink-0 text-faint transition-colors hover:text-coral-deep"
                        aria-label={isRevealed ? 'Hide password' : 'Show password'}
                      >
                        {isRevealed ? <EyeOff size={12} /> : <Eye size={12} />}
                      </button>
                    </dd>
                  </div>
                </dl>

                {asset.notes && (
                  <p className="mt-3 line-clamp-2 border-t border-line pt-3 text-[11.5px] leading-relaxed text-muted">
                    {asset.notes}
                  </p>
                )}

                <div className="mt-3 flex items-center justify-between">
                  <Tag tone={bound ? 'sage' : 'muted'}>{bound ? 'Bound to a will' : 'Not bound yet'}</Tag>
                  <div className="flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <button
                      onClick={() => setDraft({ ...asset })}
                      className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                      aria-label="Edit"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(asset)}
                      className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-coral/10 hover:text-coral-deep"
                      aria-label="Delete"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}

      {draft && (
        <Modal
          open
          onClose={() => setDraft(null)}
          eyebrow={draft.id ? 'Edit asset' : 'New asset'}
          title={draft.id ? draft.name : 'Register a digital asset'}
          wide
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
            <Field label="Asset name">
              <TextInput
                autoFocus
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="e.g. Primary inbox"
              />
            </Field>
            <Field label="Category">
              <Select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as AssetCategory })}>
                {(Object.keys(CATEGORY_META) as AssetCategory[]).map((key) => (
                  <option key={key} value={key}>
                    {CATEGORY_META[key].label} · {CATEGORY_META[key].hint}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="Platform">
              <TextInput
                value={draft.platform}
                onChange={(e) => setDraft({ ...draft, platform: e.target.value })}
                placeholder="e.g. NetEase Mail"
              />
            </Field>
            <Field label="Account">
              <TextInput
                value={draft.account}
                onChange={(e) => setDraft({ ...draft, account: e.target.value })}
                placeholder="Phone, email or username"
              />
            </Field>
            <Field label="Password or recovery path" hint="sample data only — do not store real secrets">
              <TextInput
                value={draft.password}
                onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                placeholder="A password, or how to recover it"
              />
            </Field>
            <Field label="URL">
              <TextInput
                value={draft.url}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                placeholder="example.com"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="Handover note" hint="written for the trustee">
                <TextArea
                  rows={3}
                  value={draft.notes}
                  onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                  placeholder="e.g. Cancel the auto-debits before moving the balance."
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="Importance" hint="5 is highest and sets the release order">
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setDraft({ ...draft, importance: n })}
                      className={`focus-ring h-9 w-9 rounded-full border text-[12px] transition-colors ${
                        draft.importance === n ? 'border-ink bg-ink text-ivory' : 'border-line text-muted hover:border-ink/40'
                      }`}
                    >
                      {n}
                    </button>
                  ))}
                </div>
              </Field>
            </div>
          </div>
        </Modal>
      )}

      <Modal
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        eyebrow="Delete"
        title={`Delete “${deleteTarget?.name ?? ''}”?`}
        footer={
          <>
            <Btn variant="line" onClick={() => setDeleteTarget(null)}>
              Keep it
            </Btn>
            <Btn
              variant="coral"
              onClick={() => {
                if (deleteTarget) removeAsset(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              Delete
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">
          This removes the record from the vault and unbinds it from every will. It cannot be undone.
        </p>
      </Modal>
    </div>
  );
}
