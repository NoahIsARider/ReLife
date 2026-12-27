import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import { KeyRound, LayoutGrid, ScrollText, Settings as SettingsIcon, ShieldCheck, Users } from 'lucide-react';
import { useApp } from '@/lib/store';
import { daysSince } from '@/lib/format';
import { Spark } from '@/components/ui';

const nav = [
  { to: '/app', label: 'Overview', icon: LayoutGrid, end: true },
  { to: '/app/vault', label: 'Vault', icon: KeyRound, end: false },
  { to: '/app/wills', label: 'Wills & handover', icon: ScrollText, end: false },
  { to: '/app/circle', label: 'Circle', icon: Users, end: false },
  { to: '/app/settings', label: 'Settings', icon: SettingsIcon, end: false },
];

export default function Workbench() {
  const { state, checkIn } = useApp();
  const location = useLocation();
  const silentDays = daysSince(state.profile.lastCheckInAt);
  const cycle = state.wills.find((w) => w.status === 'active' && w.inactiveDays === 30)?.inactiveDays ?? 30;
  const remaining = Math.max(cycle - silentDays, 0);

  return (
    <div className="min-h-screen">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[248px] flex-col border-r border-line bg-paper/60 px-6 py-7 backdrop-blur-sm lg:flex">
        <Link to="/" className="focus-ring block">
          <span className="wordmark text-[26px] leading-none">Re: Life</span>
          <span className="mt-1.5 block text-[9px] tracking-[0.24em] text-muted">DIGITAL LEGACY</span>
        </Link>

        <nav className="mt-11 space-y-1">
          {nav.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `focus-ring group flex items-center gap-3 rounded-sm px-3 py-2.5 text-[13px] tracking-wide transition-colors duration-200 ${
                    isActive
                      ? 'bg-ink text-ivory'
                      : 'text-ink-soft hover:bg-ink/5 hover:text-ink'
                  }`
                }
              >
                {({ isActive }) => (
                  <>
                    <Icon size={15} strokeWidth={1.8} className={isActive ? 'text-coral' : 'text-faint group-hover:text-ink-soft'} />
                    {item.label}
                  </>
                )}
              </NavLink>
            );
          })}
        </nav>

        <div className="mt-auto space-y-5">
          <div className="border border-line bg-ivory/70 p-4">
            <div className="flex items-center gap-2 text-[11px] tracking-wide text-[#6f7d5f]">
              <ShieldCheck size={13} strokeWidth={1.8} /> In custody
            </div>
            <p className="mt-2 text-[11px] leading-relaxed text-muted">
              No check-in for {silentDays} days. Trigger in <span className="tnum text-ink">{remaining}</span> days.
            </p>
            <button
              onClick={checkIn}
              className="focus-ring mt-3 w-full rounded-full border border-ink/20 py-1.5 text-[11px] tracking-wide transition-colors hover:border-ink hover:bg-ink hover:text-ivory"
            >
              I'm here
            </button>
          </div>
          <div className="flex items-center gap-2 text-[10px] tracking-[0.14em] text-faint">
            <Spark className="text-[9px] text-coral" /> Sample data
          </div>
          <Link to="/" className="block text-[11px] text-muted transition-colors hover:text-coral-deep">
            ← Back to showcase
          </Link>
        </div>
      </aside>

      <div className="lg:pl-[248px]">
        <div className="sticky top-0 z-20 border-b border-line bg-ivory/85 backdrop-blur-md lg:hidden">
          <div className="flex items-center justify-between px-5 py-3">
            <Link to="/" className="wordmark text-[21px]">Re: Life</Link>
            <button onClick={checkIn} className="rounded-full border border-ink/20 px-3 py-1 text-[11px] text-ink-soft">
              Check in
            </button>
          </div>
          <nav className="flex gap-1 overflow-x-auto px-4 pb-2">
            {nav.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  `whitespace-nowrap rounded-full px-3.5 py-1.5 text-[12px] tracking-wide ${
                    isActive ? 'bg-ink text-ivory' : 'text-muted'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <main key={location.pathname} className="fade mx-auto max-w-[1120px] px-5 py-10 sm:px-8 lg:px-12 lg:py-14">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
