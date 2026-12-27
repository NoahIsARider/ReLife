import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Btn, Spark } from '@/components/ui';

const agenda = [
  { no: '01', title: 'Background: the digital estate gap is a new market', hint: 'PEST · demand and supply' },
  { no: '02', title: 'Solution: a digital asset management system', hint: 'Product structure and handover' },
  { no: '03', title: 'Landscape: know the rivals, build the moat', hint: 'Four alternatives compared' },
  { no: '04', title: 'Roadmap: milestones and the financial path', hint: 'Three phases' },
];

const pest = [
  {
    tag: 'P',
    title: 'Policy',
    body: 'Data protection law has drawn the boundary of account inheritance. Platforms now open “legacy contact” doors — but they are scattered, inconsistent and rarely tested.',
  },
  {
    tag: 'E',
    title: 'Economy',
    body: 'Digital assets in China exceed ¥40 trillion. The average person holds 168 online accounts, and more than 20 of them carry real monetary value.',
  },
  {
    tag: 'S',
    title: 'Society',
    body: 'The first internet-native generation is turning fifty. Wills are shifting from taboo to planning: families want a list a trusted person can act on.',
  },
  {
    tag: 'T',
    title: 'Technology',
    body: 'End-to-end encryption, silence detection and threshold signatures are mature enough to make directed, timed and verifiable delivery an engineering reality.',
  },
];

const modules = [
  {
    no: '01',
    title: 'Vault',
    body: 'Bring the accounts, balances, wallets and unpublished work scattered across 168 platforms into one encrypted, ranked list.',
    points: ['Seven categories · five levels', 'Passwords unlock only for trustees', 'One-click encrypted handover pack'],
  },
  {
    no: '02',
    title: 'Will & handover',
    body: 'Write down what you want to say, and the conditions for saying it: how long without a reply, to whom, in what order.',
    points: ['Custom silence window', 'Per-item recipient binding', 'Every custody change logged'],
  },
  {
    no: '03',
    title: 'Circle',
    body: 'Invite only the people who truly need access. Each trustee verifies independently and sees only their own part.',
    points: ['Primary trustee confirmation', 'Least-privilege visibility', 'Instant change notifications'],
  },
];

const flow = [
  { step: 'I', title: 'Register', body: 'Map assets and relationships; rank importance and recipients.' },
  { step: 'II', title: 'Custody', body: 'Encrypt locally, split the key. The platform never reads plaintext.' },
  { step: 'III', title: 'Silence check', body: 'Escalating reminders after a missed check-in; a trustee can confirm.' },
  { step: 'IV', title: 'Directed release', body: 'Release item by item, fully auditable and traceable.' },
];

const compareRows = [
  { label: 'Covers digital accounts', values: [1, 4, 3, 5] },
  { label: 'End-to-end encryption', values: [1, 5, 2, 5] },
  { label: 'Triggers on silence', values: [1, 0, 0, 5] },
  { label: 'Release per person', values: [3, 0, 1, 5] },
  { label: 'No notary required', values: [0, 5, 4, 4] },
];

const competitors = ['Law firm', 'Password manager', 'Cloud notes', 'Re: Life'];

const phases = [
  {
    period: 'Phase 01 · 0—6 months',
    title: 'Make the list solid',
    body: 'Ship the vault and the will editor, close the register–custody–release loop, and serve the first 1,000 households.',
    metric: '1,000',
    unit: 'households',
  },
  {
    period: 'Phase 02 · 6—18 months',
    title: 'Build the trust layer',
    body: 'Connect platform legacy-contact APIs, bring in lawyers and notaries, and complete an independent security audit.',
    metric: '12',
    unit: 'partner institutions',
  },
  {
    period: 'Phase 03 · 18—36 months',
    title: 'Become household infrastructure',
    body: 'Move to household subscriptions, extend into insurance, trusts and employee benefits, and let the delivery network compound.',
    metric: '5%',
    unit: 'target penetration',
  },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        scrolled ? 'border-b border-line bg-ivory/85 backdrop-blur-md' : 'border-b border-transparent'
      }`}
    >
      <div className="mx-auto flex h-[74px] max-w-[1180px] items-center justify-between px-6 lg:px-10">
        <Link to="/" className="focus-ring flex items-baseline gap-2.5">
          <span className="wordmark text-[28px]">Re: Life</span>
          <span className="hidden text-[9.5px] tracking-[0.26em] text-muted sm:inline">DIGITAL LEGACY</span>
        </Link>
        <nav className="hidden items-center gap-9 text-[13px] text-ink-soft md:flex">
          <a className="transition-colors hover:text-coral-deep" href="#agenda">Contents</a>
          <a className="transition-colors hover:text-coral-deep" href="#background">Context</a>
          <a className="transition-colors hover:text-coral-deep" href="#solution">Solution</a>
          <a className="transition-colors hover:text-coral-deep" href="#landscape">Landscape</a>
          <a className="transition-colors hover:text-coral-deep" href="#roadmap">Roadmap</a>
        </nav>
        <Link
          to="/app"
          className="focus-ring group inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2 text-[12px] tracking-wide transition-colors duration-300 hover:bg-ink hover:text-ivory"
        >
          Open the workbench
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-[150px] pb-24 lg:pt-[180px] lg:pb-28">
      <div className="mx-auto grid max-w-[1180px] gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-12 lg:px-10">
        <div className="rise">
          <div className="mb-7 flex items-center gap-3">
            <Spark className="text-[12px] text-coral" />
            <span className="eyebrow">Digital legacy system · 2026</span>
          </div>
          <h1 className="text-[46px] leading-[0.94] tracking-[-0.045em] sm:text-[68px] lg:text-[82px] xl:text-[94px]">
            Everything
            <br className="sm:hidden" /> that matters,
            <br />
            <span className="serif-italic text-coral">said properly.</span>
          </h1>
          <p className="mt-8 max-w-[470px] text-[15px] leading-[1.85] text-ink-soft">
            Re: Life gathers the accounts, balances, drafts and last words scattered across dozens of platforms
            into one list <span className="text-ink">the right person can actually inherit</span>.
            Not a farewell — a plan made with care.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/app">
              <Btn variant="ink" className="px-7 py-3.5">
                Open the workbench <span className="text-coral-soft">→</span>
              </Btn>
            </Link>
            <a href="#agenda">
              <Btn variant="line" className="px-7 py-3.5">
                Read the proposal
              </Btn>
            </a>
          </div>
          <p className="mt-5 text-[11px] tracking-wide text-faint">
            Sample data included · connect your own backend · everything stays in your browser by default
          </p>
        </div>

        <div className="fade relative mx-auto w-full max-w-[400px] lg:mx-0">
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-line bg-paper/50" aria-hidden />
            <div className="relative border border-line bg-paper/95 p-6 shadow-[0_24px_60px_-40px_rgba(23,19,15,0.5)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-[10px] tracking-[0.22em] text-muted">HANDOVER LIST</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6f7d5f]">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" /> In custody
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { name: 'Primary inbox', meta: 'NetEase Mail · master key', level: 5 },
                  { name: 'Alipay', meta: 'Finance · balance & debits', level: 5 },
                  { name: 'Cold wallet', meta: 'Crypto · two-person release', level: 5 },
                  { name: 'A letter for Jianyue', meta: 'Will · delivered in 30 days', level: 4 },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-semibold tracking-wide">{row.name}</div>
                      <div className="mt-0.5 text-[11px] text-faint">{row.meta}</div>
                    </div>
                    <div className="flex gap-[3px]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span key={i} className={`h-[6px] w-[6px] rounded-full ${i < row.level ? 'bg-coral' : 'bg-ink/10'}`} />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-end justify-between border-t border-line pt-4">
                <div>
                  <div className="tnum text-[30px] font-extrabold leading-none">12</div>
                  <div className="mt-1 text-[11px] text-muted">assets · 3 trustees</div>
                </div>
                <span className="serif-italic text-[17px] text-coral-deep">all arranged.</span>
              </div>
            </div>
          </div>
          <Spark className="absolute -right-2 -top-5 text-[16px] text-coral/70" />
          <Spark className="absolute -bottom-4 left-2 text-[11px] text-coral/40" />
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1180px] flex-col items-start justify-between gap-3 border-t border-line px-6 pt-5 text-[11px] tracking-wide text-muted sm:flex-row sm:items-center lg:px-10">
        <span>“Death is not the end of life; forgetting is.” — Coco</span>
        <span className="tnum">EST. 2026 · HANGZHOU</span>
      </div>
    </section>
  );
}

function Agenda() {
  return (
    <section id="agenda" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-24 lg:px-10">
      <div className="grid gap-14 lg:grid-cols-[0.36fr_0.64fr]">
        <div>
          <div className="serif-italic text-[44px] leading-none text-faint">content</div>
          <div className="mt-2 text-[32px] font-extrabold tracking-tight">Contents</div>
          <p className="mt-6 max-w-[250px] text-[13px] leading-relaxed text-muted">
            A proposal on how to hand one person’s digital life, intact, to another.
          </p>
        </div>
        <div>
          {agenda.map((item) => (
            <a
              key={item.no}
              href={`#${['background', 'solution', 'landscape', 'roadmap'][Number(item.no) - 1]}`}
              className="group flex items-baseline gap-6 border-t border-line py-5 transition-colors last:border-b hover:bg-paper/60"
            >
              <span className="tnum w-8 shrink-0 text-[15px] font-semibold text-coral">{item.no}</span>
              <span className="flex-1">
                <span className="block text-[18px] font-bold tracking-tight transition-colors group-hover:text-coral-deep sm:text-[19px]">
                  {item.title}
                </span>
                <span className="mt-1 block text-[11px] tracking-wide text-faint">{item.hint}</span>
              </span>
              <span className="shrink-0 text-[13px] text-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-coral">
                →
              </span>
            </a>
          ))}
          <div className="mt-9 space-y-3">
            {['MVP demo · the workbench is live and editable', 'Appendix · market sizing and compliance report'].map((t) => (
              <div key={t} className="flex items-center gap-3 text-[13px] text-ink-soft">
                <Spark className="text-[10px] text-coral" />
                {t}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Background() {
  return (
    <section id="background" className="relative scroll-mt-24 overflow-hidden border-y border-line bg-paper/40">
      <div className="mx-auto max-w-[1180px] px-6 py-24 lg:px-10">
        <div className="relative">
          <div
            className="pointer-events-none absolute -right-4 -top-16 select-none font-display text-[190px] leading-none text-coral/10 sm:text-[260px]"
            aria-hidden
          >
            01
          </div>
          <div className="relative grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
            <div>
              <div className="eyebrow mb-4">01 · Background</div>
              <h2 className="text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[46px]">
                The digital
                <br />
                estate gap
                <br />
                is a new market
              </h2>
              <p className="mt-6 max-w-[380px] text-[14px] leading-[1.85] text-ink-soft">
                What someone leaves behind is no longer just savings and a flat. There are inboxes, payment apps,
                photo libraries, social accounts, cloud manuscripts — and the things only they knew where to find.
                Today, most of it goes silent with them.
              </p>
              <div className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-5 border-t border-line pt-6">
                <div>
                  <div className="tnum text-[38px] font-extrabold leading-none text-coral">168</div>
                  <div className="mt-1.5 text-[11px] text-muted">accounts per person</div>
                </div>
                <div>
                  <div className="tnum text-[38px] font-extrabold leading-none text-coral">23%</div>
                  <div className="mt-1.5 text-[11px] text-muted">families can recover</div>
                </div>
                <div>
                  <div className="tnum text-[38px] font-extrabold leading-none text-coral">70%</div>
                  <div className="mt-1.5 text-[11px] text-muted">platforms lack a flow</div>
                </div>
              </div>
            </div>
            <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
              {pest.map((item) => (
                <div key={item.tag} className="group bg-ivory p-6 transition-colors duration-300 hover:bg-paper">
                  <div className="flex items-baseline gap-3">
                    <span className="serif-italic text-[30px] leading-none text-coral">{item.tag}</span>
                    <span className="text-[13px] font-semibold tracking-wide">{item.title}</span>
                  </div>
                  <p className="mt-3 text-[12.5px] leading-[1.8] text-muted">{item.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Solution() {
  return (
    <section id="solution" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-24 lg:px-10">
      <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_0.45fr] lg:items-end">
        <div>
          <div className="eyebrow mb-4">02 · Solution</div>
          <h2 className="text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[46px]">
            One list,
            <br />
            three interlocking parts
          </h2>
        </div>
        <p className="max-w-[400px] text-[14px] leading-[1.85] text-muted lg:justify-self-end">
          The vault answers what exists. The will answers who gets it, and when. The circle answers who is allowed to
          know. Only together do they make a handover executable.
        </p>
      </div>

      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {modules.map((m) => (
          <div key={m.no} className="group relative bg-paper/70 p-7 transition-colors duration-500 hover:bg-paper">
            <div className="numeral text-[46px] opacity-80">{m.no}</div>
            <h3 className="mt-3 text-[21px] font-bold tracking-tight">{m.title}</h3>
            <p className="mt-3 text-[13px] leading-[1.8] text-muted">{m.body}</p>
            <ul className="mt-5 space-y-2 border-t border-line pt-4">
              {m.points.map((p) => (
                <li key={p} className="flex items-center gap-2 text-[12px] text-ink-soft">
                  <span className="h-[3px] w-[3px] rounded-full bg-coral" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="mt-16">
        <div className="mb-6 flex items-center gap-3">
          <Spark className="text-[10px] text-coral" />
          <span className="eyebrow">Handover protocol</span>
        </div>
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {flow.map((f, i) => (
            <div key={f.step} className="relative">
              <div className="flex items-center gap-3">
                <span className="serif-italic text-[22px] text-coral">{f.step}</span>
                <span className="h-px flex-1 bg-line" />
                {i < flow.length - 1 && <span className="hidden text-[11px] text-faint lg:block">→</span>}
              </div>
              <h4 className="mt-3 text-[15px] font-bold tracking-wide">{f.title}</h4>
              <p className="mt-2 text-[12px] leading-[1.8] text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Landscape() {
  return (
    <section id="landscape" className="scroll-mt-24 border-y border-line bg-paper/40">
      <div className="mx-auto max-w-[1180px] px-6 py-24 lg:px-10">
        <div className="mb-12 grid gap-8 lg:grid-cols-[0.55fr_0.45fr] lg:items-end">
          <div>
            <div className="eyebrow mb-4">03 · Landscape</div>
            <h2 className="text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[46px]">
              Know the rivals,
              <br />
              build the moat
            </h2>
          </div>
          <p className="max-w-[400px] text-[14px] leading-[1.85] text-muted lg:justify-self-end">
            Nobody does the same thing. Law firms know the law but not the accounts. Password managers know accounts
            but not delivery. Cloud notes know neither. The moat is trust, triggers and delivery, combined.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[28%] border-b border-ink/20 pb-4 text-[10.5px] font-semibold tracking-[0.16em] text-muted">
                  CAPABILITY
                </th>
                {competitors.map((c, i) => (
                  <th
                    key={c}
                    className={`border-b pb-4 text-center text-[12px] tracking-wide ${
                      i === competitors.length - 1
                        ? 'border-coral/40 font-bold text-coral-deep'
                        : 'border-line font-medium text-muted'
                    }`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {compareRows.map((row) => (
                <tr key={row.label} className="group">
                  <td className="border-b border-line py-4 text-[13px] text-ink-soft">{row.label}</td>
                  {row.values.map((v, i) => (
                    <td key={i} className={`border-b border-line py-4 text-center ${i === 3 ? 'bg-coral/[0.04]' : ''}`}>
                      <span className="inline-flex gap-[3px] align-middle">
                        {Array.from({ length: 5 }).map((_, d) => (
                          <span
                            key={d}
                            className={`h-[6px] w-[6px] rounded-full ${d < v ? (i === 3 ? 'bg-coral' : 'bg-ink/35') : 'bg-ink/10'}`}
                          />
                        ))}
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-5 text-[11px] tracking-wide text-faint">
          Self-assessed, 5 = best in category · source: public data and 42 user interviews
        </p>
      </div>
    </section>
  );
}

function Roadmap() {
  return (
    <section id="roadmap" className="mx-auto max-w-[1180px] scroll-mt-24 px-6 py-24 lg:px-10">
      <div className="mb-14 grid gap-8 lg:grid-cols-[0.55fr_0.45fr] lg:items-end">
        <div>
          <div className="eyebrow mb-4">04 · Roadmap</div>
          <h2 className="text-[34px] font-extrabold leading-[1.02] tracking-[-0.035em] sm:text-[46px]">
            Trusted first,
            <br />
            needed second
          </h2>
        </div>
        <p className="max-w-[400px] text-[14px] leading-[1.85] text-muted lg:justify-self-end">
          A digital estate business cannot be grown with growth hacks. Every step rests on people trusting you with
          the most private things they own.
        </p>
      </div>

      <div className="space-y-px border border-line bg-line">
        {phases.map((p) => (
          <div
            key={p.period}
            className="group grid gap-6 bg-paper/70 p-7 transition-colors hover:bg-paper lg:grid-cols-[0.28fr_0.5fr_0.22fr] lg:items-center"
          >
            <div>
              <div className="text-[11px] tracking-[0.16em] text-coral">{p.period.split(' · ')[0].toUpperCase()}</div>
              <div className="mt-1 text-[12px] text-faint">{p.period.split(' · ')[1]}</div>
            </div>
            <div>
              <h3 className="text-[19px] font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.8] text-muted">{p.body}</p>
            </div>
            <div className="lg:text-right">
              <div className="tnum text-[34px] font-extrabold leading-none text-ink">{p.metric}</div>
              <div className="mt-1 text-[11px] text-muted">{p.unit}</div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="border-t border-line">
      <div className="mx-auto max-w-[1180px] px-6 py-28 text-center lg:px-10">
        <Spark className="text-[14px] text-coral" />
        <h2 className="mx-auto mt-6 max-w-[760px] text-[38px] font-extrabold leading-[1.05] tracking-[-0.04em] sm:text-[58px]">
          Try it
          <span className="serif-italic text-coral"> right now</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[470px] text-[14px] leading-[1.85] text-muted">
          The workbench ships with a complete household of sample data. Every edit is saved for real — and you can
          replace all of it with your own.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/app">
            <Btn variant="coral" className="px-8 py-3.5">
              Enter the workbench →
            </Btn>
          </Link>
          <Link to="/app/vault">
            <Btn variant="line" className="px-8 py-3.5">
              Go straight to the vault
            </Btn>
          </Link>
        </div>
        <div className="mx-auto mt-14 grid max-w-[760px] gap-px border border-line bg-line text-left sm:grid-cols-3">
          {[
            { k: 'SAMPLE DATA', v: '12 assets / 3 wills / 4 trustees' },
            { k: 'LOCAL PERSISTENCE', v: 'localStorage — survives refresh' },
            { k: 'REAL BACKEND', v: 'One-click sync with Express' },
          ].map((x) => (
            <div key={x.k} className="bg-paper/70 px-5 py-4">
              <div className="text-[10px] tracking-[0.18em] text-muted">{x.k}</div>
              <div className="mt-1.5 text-[12.5px] text-ink-soft">{x.v}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Landing() {
  return (
    <div>
      <Nav />
      <main>
        <Hero />
        <Agenda />
        <Background />
        <Solution />
        <Landscape />
        <Roadmap />
        <Closing />
      </main>
      <footer className="border-t border-line">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-6 px-6 py-10 sm:flex-row sm:items-center sm:justify-between lg:px-10">
          <div className="flex items-baseline gap-3">
            <span className="wordmark text-[23px]">Re: Life</span>
            <span className="text-[9.5px] tracking-[0.24em] text-faint">DIGITAL LEGACY</span>
          </div>
          <p className="text-[11px] tracking-wide text-faint">Everything that matters, said properly.</p>
          <div className="flex gap-6 text-[12px] text-muted">
            <a href="#agenda" className="transition-colors hover:text-coral-deep">Contents</a>
            <Link to="/app" className="transition-colors hover:text-coral-deep">Workbench</Link>
            <a href="#roadmap" className="transition-colors hover:text-coral-deep">Roadmap</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
