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
      .filter((a) =>
        q
          ? [a.name, a.platform, a.account, a.notes].some((v) => v.toLowerCase().includes(q))
          : true
      )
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
          <div className="eyebrow mb-3">Vault · 资产库</div>
          <h1 className="text-[32px] font-extrabold tracking-tight sm:text-[38px]">
            你留下的每一把
            <span className="serif-italic text-coral"> 钥匙</span>
          </h1>
          <p className="mt-3 max-w-[520px] text-[13px] leading-relaxed text-muted">
            共 {state.assets.length} 项资产，{state.assets.filter((a) => a.importance >= 4).length} 项为高重要度。
            密码默认隐藏，只有你主动查看时会短暂显示。
          </p>
        </div>
        <Btn variant="ink" onClick={() => setDraft({ ...emptyDraft })}>
          <Plus size={14} strokeWidth={2} /> 登记资产
        </Btn>
      </div>

      <div className="mt-8 flex flex-col gap-4 border-y border-line py-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5">
          <Chip active={category === 'all'} onClick={() => setCategory('all')}>
            全部 {counts.all}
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
            placeholder="搜索名称、平台、备注"
            className="focus-ring w-full rounded-full border border-line bg-paper/70 py-2 pl-9 pr-3 text-[12.5px] outline-none transition-colors hover:border-ink/30 focus:border-ink/40"
          />
        </div>
      </div>

      {assets.length === 0 ? (
        <div className="mt-8">
          <Empty title="没有匹配的资产" hint="换一个关键词，或登记一项新的资产。" />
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
                    <p className="mt-0.5 truncate text-[11.5px] text-faint">{asset.platform || '未填写平台'}</p>
                  </div>
                  <Importance value={asset.importance} />
                </div>

                <dl className="mt-4 space-y-1.5 text-[11.5px]">
                  <div className="flex items-baseline gap-2">
                    <dt className="w-10 shrink-0 text-faint">账号</dt>
                    <dd className="truncate text-ink-soft">{asset.account || '—'}</dd>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <dt className="w-10 shrink-0 text-faint">密码</dt>
                    <dd className="flex min-w-0 flex-1 items-center gap-2">
                      <span className={`truncate ${isRevealed ? 'text-ink' : 'tracking-[0.18em] text-ink-soft'}`}>
                        {isRevealed ? asset.password || '未填写' : maskSecret(asset.password)}
                      </span>
                      <button
                        onClick={() => setRevealed((r) => ({ ...r, [asset.id]: !r[asset.id] }))}
                        className="focus-ring shrink-0 text-faint transition-colors hover:text-coral-deep"
                        aria-label={isRevealed ? '隐藏密码' : '显示密码'}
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
                  <Tag tone={bound ? 'sage' : 'muted'}>{bound ? '已绑定遗嘱' : '尚未绑定'}</Tag>
                  <div className="flex gap-1 opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <button
                      onClick={() => setDraft({ ...asset })}
                      className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-ink/5 hover:text-ink"
                      aria-label="编辑"
                    >
                      <Pencil size={13} />
                    </button>
                    <button
                      onClick={() => setDeleteTarget(asset)}
                      className="focus-ring rounded-full p-1.5 text-muted transition-colors hover:bg-coral/10 hover:text-coral-deep"
                      aria-label="删除"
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
          eyebrow={draft.id ? '编辑资产' : '登记资产'}
          title={draft.id ? draft.name : '新增一项数字资产'}
          wide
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
            <Field label="资产名称">
              <TextInput
                autoFocus
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="例如：主邮箱"
              />
            </Field>
            <Field label="分类">
              <Select value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value as AssetCategory })}>
                {(Object.keys(CATEGORY_META) as AssetCategory[]).map((key) => (
                  <option key={key} value={key}>
                    {CATEGORY_META[key].label} · {CATEGORY_META[key].hint}
                  </option>
                ))}
              </Select>
            </Field>
            <Field label="平台">
              <TextInput
                value={draft.platform}
                onChange={(e) => setDraft({ ...draft, platform: e.target.value })}
                placeholder="例如：网易邮箱"
              />
            </Field>
            <Field label="登录账号">
              <TextInput
                value={draft.account}
                onChange={(e) => setDraft({ ...draft, account: e.target.value })}
                placeholder="手机号 / 邮箱 / 用户名"
              />
            </Field>
            <Field label="密码或取回方式" hint="示例数据请勿填入真实密码">
              <TextInput
                value={draft.password}
                onChange={(e) => setDraft({ ...draft, password: e.target.value })}
                placeholder="可填写密码，也可描述取回路径"
              />
            </Field>
            <Field label="网址">
              <TextInput
                value={draft.url}
                onChange={(e) => setDraft({ ...draft, url: e.target.value })}
                placeholder="example.com"
              />
            </Field>
            <div className="sm:col-span-2">
              <Field label="交接备注" hint="给受托人看的说明">
                <TextArea
                  rows={3}
                  value={draft.notes}
                  onChange={(e) => setDraft({ ...draft, notes: e.target.value })}
                  placeholder="例如：先解绑自动扣款，再处理余额。"
                />
              </Field>
            </div>
            <div className="sm:col-span-2">
              <Field label="重要度" hint="5 为最高，决定交付顺序">
                <div className="flex gap-1.5">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setDraft({ ...draft, importance: n })}
                      className={`focus-ring h-9 w-9 rounded-full border text-[12px] transition-colors ${
                        draft.importance === n
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-line text-muted hover:border-ink/40'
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
        eyebrow="删除确认"
        title={`删除「${deleteTarget?.name ?? ''}」？`}
        footer={
          <>
            <Btn variant="line" onClick={() => setDeleteTarget(null)}>
              保留
            </Btn>
            <Btn
              variant="coral"
              onClick={() => {
                if (deleteTarget) removeAsset(deleteTarget.id);
                setDeleteTarget(null);
              }}
            >
              确认删除
            </Btn>
          </>
        }
      >
        <p className="text-[13px] leading-relaxed text-ink-soft">
          这条记录会从资产库中移除，并解除它在所有遗嘱中的绑定。此操作不可撤销。
        </p>
      </Modal>
    </div>
  );
}
