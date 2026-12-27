import { Link } from 'react-router-dom';
import { ArrowUpRight, KeyRound, ScrollText, Users } from 'lucide-react';
import { useApp } from '@/lib/store';
import { daysSince, relativeTime } from '@/lib/format';
import { Spark, Tag } from '@/components/ui';
import { CATEGORY_META, WILL_STATUS_META } from '@/data/types';

const steps = [
  { key: 'assets', label: '资产登记', hint: '至少 5 项' },
  { key: 'wills', label: '遗嘱撰写', hint: '至少 1 份生效' },
  { key: 'contacts', label: '受托人验证', hint: '至少 2 位' },
  { key: 'assign', label: '交付绑定', hint: '高重要度全覆盖' },
] as const;

export default function Overview() {
  const { state } = useApp();
  const { profile, assets, wills, contacts, activity } = state;

  const silentDays = daysSince(profile.lastCheckInAt);
  const highValue = assets.filter((a) => a.importance >= 4);
  const assignedAssetIds = new Set(wills.flatMap((w) => w.assetIds));
  const uncovered = highValue.filter((a) => !assignedAssetIds.has(a.id));
  const activeWills = wills.filter((w) => w.status === 'active');
  const hasPrimary = contacts.some((c) => c.isPrimary);

  const checks = [
    assets.length >= 5,
    activeWills.length >= 1,
    contacts.length >= 2,
    uncovered.length === 0,
  ];
  const progress = Math.round((checks.filter(Boolean).length / checks.length) * 100);

  const insights = [
    uncovered.length > 0
      ? { text: `${uncovered.length} 项高重要度资产尚未绑定给任何受托人`, to: '/app/wills', tone: 'coral' as const }
      : { text: '所有高重要度资产都已有明确接收人', to: '/app/wills', tone: 'sage' as const },
    hasPrimary
      ? { text: `主受托人：${contacts.find((c) => c.isPrimary)?.name}，已通过身份验证`, to: '/app/circle', tone: 'sage' as const }
      : { text: '尚未指定主受托人，触发后将无人确认', to: '/app/circle', tone: 'coral' as const },
    {
      text: `距上次签到 ${silentDays} 天，托管周期为 30 天`,
      to: '/app/wills',
      tone: silentDays > 20 ? ('coral' as const) : ('slate' as const),
    },
  ];

  const date = new Intl.DateTimeFormat('zh-CN', { year: 'numeric', month: 'long', day: 'numeric', weekday: 'long' }).format(
    new Date('2026-12-27T09:00:00+08:00')
  );

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="eyebrow mb-3">Overview · 概览</div>
          <h1 className="text-[34px] font-extrabold tracking-tight sm:text-[42px]">
            {silentDays === 0 ? '今天也在，' : '早安，'}
            {profile.name}
            <span className="serif-italic text-coral">。</span>
          </h1>
          <p className="mt-3 text-[13px] text-muted">
            {date} · 交接清单完成度 <span className="tnum font-semibold text-ink">{progress}%</span>
          </p>
        </div>
        <div className="flex items-center gap-2 text-[11px] tracking-wide text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-sage" /> 托管中 · 剩余 {Math.max(30 - silentDays, 0)} 天触发
        </div>
      </div>

      <div className="mt-9 grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-4">
        {[
          { label: '已登记资产', value: assets.length, hint: `${highValue.length} 项高重要度` },
          { label: '生效遗嘱', value: activeWills.length, hint: `共 ${wills.length} 份` },
          { label: '受托人', value: contacts.length, hint: hasPrimary ? '主受托人已确认' : '待指定主受托人' },
          { label: '待处理提示', value: insights.filter((i) => i.tone === 'coral').length, hint: '需要你确认' },
        ].map((s) => (
          <div key={s.label} className="bg-paper/70 px-5 py-6">
            <div className="tnum text-[34px] font-extrabold leading-none tracking-tight">{s.value}</div>
            <div className="mt-2.5 text-[12px] tracking-wide text-ink-soft">{s.label}</div>
            <div className="mt-0.5 text-[11px] text-faint">{s.hint}</div>
          </div>
        ))}
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[1.35fr_0.85fr]">
        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="text-[17px] font-bold tracking-tight">交接清单进度</h2>
            <span className="tnum text-[12px] text-muted">{progress}%</span>
          </div>
          <div className="mt-4 h-[3px] w-full bg-ink/10">
            <div className="h-full bg-coral transition-all duration-700" style={{ width: `${progress}%` }} />
          </div>

          <div className="mt-8 grid gap-px border border-line bg-line sm:grid-cols-2">
            {steps.map((step, i) => {
              const done = checks[i];
              return (
                <div key={step.key} className="flex items-start gap-3 bg-paper/70 px-5 py-4">
                  <span
                    className={`mt-[3px] flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
                      done ? 'border-sage bg-sage/20 text-[#6f7d5f]' : 'border-line text-[9px] text-faint'
                    }`}
                  >
                    {done ? (
                      <svg viewBox="0 0 24 24" width="9" height="9" fill="none" stroke="currentColor" strokeWidth="3" aria-hidden>
                        <path d="M4 12.5l5.5 5.5L20 6.5" />
                      </svg>
                    ) : (
                      i + 1
                    )}
                  </span>
                  <div>
                    <div className={`text-[13px] font-medium tracking-wide ${done ? 'text-ink' : 'text-ink-soft'}`}>
                      {step.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-faint">{step.hint}</div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-9">
            <div className="mb-3 flex items-center gap-2">
              <Spark className="text-[10px] text-coral" />
              <span className="eyebrow">需要你看一眼</span>
            </div>
            <div className="space-y-px border border-line bg-line">
              {insights.map((ins) => (
                <Link
                  key={ins.text}
                  to={ins.to}
                  className="group flex items-center justify-between gap-4 bg-paper/70 px-5 py-3.5 transition-colors hover:bg-paper"
                >
                  <span className="flex items-center gap-3 text-[12.5px] text-ink-soft">
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        ins.tone === 'coral' ? 'bg-coral' : ins.tone === 'sage' ? 'bg-sage' : 'bg-slate'
                      }`}
                    />
                    {ins.text}
                  </span>
                  <ArrowUpRight size={13} className="shrink-0 text-faint transition-all group-hover:-translate-y-0.5 group-hover:text-coral" />
                </Link>
              ))}
            </div>
          </div>

          <div className="mt-9 grid gap-px border border-line bg-line sm:grid-cols-3">
            {[
              { to: '/app/vault', label: '登记新资产', hint: `${assets.length} 项已录入`, icon: KeyRound },
              { to: '/app/wills', label: '修改遗嘱', hint: `${wills.length} 份草稿与生效`, icon: ScrollText },
              { to: '/app/circle', label: '邀请受托人', hint: `${contacts.length} 位在场`, icon: Users },
            ].map((q) => {
              const Icon = q.icon;
              return (
                <Link key={q.to} to={q.to} className="group bg-paper/70 px-5 py-5 transition-colors hover:bg-paper">
                  <Icon size={16} strokeWidth={1.6} className="text-coral" />
                  <div className="mt-3 text-[13px] font-semibold tracking-wide">{q.label}</div>
                  <div className="mt-0.5 text-[11px] text-faint">{q.hint}</div>
                </Link>
              );
            })}
          </div>
        </div>

        <div>
          <div className="flex items-baseline justify-between">
            <h2 className="text-[17px] font-bold tracking-tight">最近活动</h2>
            <span className="text-[11px] text-faint">{activity.length} 条</span>
          </div>
          <div className="mt-6 space-y-0">
            {activity.slice(0, 7).map((item, i) => (
              <div key={item.id} className="relative flex gap-4 pb-6">
                {i < Math.min(activity.length, 7) - 1 && <span className="absolute left-[3px] top-3 h-full w-px bg-line" />}
                <span className="relative mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full border border-coral/50 bg-ivory" />
                <div className="min-w-0">
                  <p className="text-[12.5px] leading-relaxed text-ink-soft">{item.text}</p>
                  <p className="mt-0.5 text-[10.5px] tracking-wide text-faint">{relativeTime(item.at)}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-4 border border-line bg-paper/60 p-5">
            <div className="eyebrow mb-3">当前生效的守候</div>
            {activeWills.length === 0 ? (
              <p className="text-[12px] text-muted">暂无生效中的遗嘱。</p>
            ) : (
              activeWills.map((w) => (
                <div key={w.id} className="mb-3 last:mb-0">
                  <div className="flex items-center justify-between gap-3">
                    <span className="truncate text-[12.5px] font-medium">{w.title}</span>
                    <Tag tone={w.inactiveDays <= 15 ? 'coral' : 'sage'}>{WILL_STATUS_META[w.status].label}</Tag>
                  </div>
                  <p className="mt-1 text-[11px] text-faint">
                    沉默 {w.inactiveDays} 天触发 · 关联 {w.assetIds.length} 项资产
                  </p>
                </div>
              ))
            )}
            <div className="mt-4 border-t border-line pt-3 text-[10.5px] text-faint">
              资产覆盖：{Array.from(new Set(wills.flatMap((w) => w.assetIds))).length}/{assets.length} 项 · 分类{' '}
              {new Set(assets.map((a) => CATEGORY_META[a.category].label)).size} 种
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
