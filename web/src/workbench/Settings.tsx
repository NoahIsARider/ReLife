import { useState } from 'react';
import { Check, CloudDownload, Download, RotateCcw } from 'lucide-react';
import { useApp } from '@/lib/store';
import { Btn, Field, Tag, TextArea, TextInput } from '@/components/ui';
import { formatDate } from '@/lib/format';

export default function Settings() {
  const { state, saveProfile, setApiBase, syncFromApi, exportJson, resetDemo } = useApp();
  const [base, setBase] = useState(state.apiBase);
  const [syncing, setSyncing] = useState(false);
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  return (
    <div>
      <div className="eyebrow mb-3">Settings</div>
      <h1 className="text-[32px] font-extrabold tracking-[-0.035em] sm:text-[40px]">
        Your rules,
        <span className="serif-italic text-coral"> your call</span>
      </h1>
      <p className="mt-3 max-w-[580px] text-[13px] leading-relaxed text-muted">
        Everything stays in this browser by default. Connect your own backend when you want the data hosted in your
        own database.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-[15px] font-bold tracking-wide">Identity</h2>
          <div className="mt-4 space-y-4 border border-line bg-paper/60 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Name">
                <TextInput value={state.profile.name} onChange={(e) => saveProfile({ name: e.target.value })} />
              </Field>
              <Field label="City">
                <TextInput value={state.profile.city} onChange={(e) => saveProfile({ city: e.target.value })} />
              </Field>
            </div>
            <Field label="One line for the world">
              <TextArea rows={3} value={state.profile.tagline} onChange={(e) => saveProfile({ tagline: e.target.value })} />
            </Field>
            <div className="flex items-center justify-between border-t border-line pt-4">
              <div>
                <div className="text-[12.5px] font-medium">Custody timer</div>
                <div className="mt-0.5 text-[11px] text-faint">
                  Last check-in {formatDate(state.profile.lastCheckInAt)} · {state.profile.guardianMode ? 'active' : 'paused'}
                </div>
              </div>
              <button
                onClick={() => saveProfile({ guardianMode: !state.profile.guardianMode })}
                className={`relative h-6 w-11 rounded-full transition-colors ${state.profile.guardianMode ? 'bg-sage' : 'bg-ink/15'}`}
                aria-label="Toggle custody timer"
              >
                <span
                  className={`absolute top-0.5 h-5 w-5 rounded-full bg-paper shadow transition-all ${
                    state.profile.guardianMode ? 'left-[22px]' : 'left-0.5'
                  }`}
                />
              </button>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-[15px] font-bold tracking-wide">Connect a real backend</h2>
          <div className="mt-4 border border-line bg-paper/60 p-6">
            <p className="text-[12px] leading-relaxed text-muted">
              Point this at the Express service in this repo to sync assets, wills and trustees. The API must expose
              <code className="mx-1 rounded bg-ink/5 px-1.5 py-0.5 text-[11px]">/api/v1/*</code>
              and be connected to a database.
            </p>
            <div className="mt-4 flex flex-col gap-2 sm:flex-row">
              <TextInput value={base} onChange={(e) => setBase(e.target.value)} placeholder="http://localhost:9091" />
              <Btn
                variant="ink"
                className="shrink-0 px-5 py-2.5"
                disabled={syncing}
                onClick={async () => {
                  setApiBase(base);
                  setSyncing(true);
                  setMessage(null);
                  const result = await syncFromApi();
                  setSyncing(false);
                  setMessage({ ok: result.ok, text: result.message });
                }}
              >
                <CloudDownload size={14} /> {syncing ? 'Syncing…' : 'Sync'}
              </Btn>
            </div>
            {message && (
              <div
                className={`mt-3 flex items-start gap-2 border px-3 py-2 text-[11.5px] ${
                  message.ok ? 'border-sage/40 bg-sage/10 text-[#5f6f50]' : 'border-coral/30 bg-coral/10 text-coral-deep'
                }`}
              >
                {message.ok ? <Check size={13} className="mt-0.5" /> : <span className="mt-0.5">!</span>}
                {message.text}
              </div>
            )}
            <div className="mt-4 flex flex-wrap gap-2 text-[10.5px] text-faint">
              <Tag tone="slate">GET /assets</Tag>
              <Tag tone="slate">GET /wills</Tag>
              <Tag tone="slate">GET /contacts</Tag>
            </div>
          </div>
        </section>

        <section>
          <h2 className="text-[15px] font-bold tracking-wide">Data</h2>
          <div className="mt-4 space-y-px border border-line bg-line">
            <div className="flex items-center justify-between gap-4 bg-paper/70 px-5 py-4">
              <div>
                <div className="text-[12.5px] font-medium">Export everything</div>
                <div className="mt-0.5 text-[11px] text-faint">JSON, ready to back up or migrate</div>
              </div>
              <Btn variant="line" className="shrink-0 px-4 py-2" onClick={exportJson}>
                <Download size={13} /> Export
              </Btn>
            </div>
            <div className="flex items-center justify-between gap-4 bg-paper/70 px-5 py-4">
              <div>
                <div className="text-[12.5px] font-medium">Restore sample data</div>
                <div className="mt-0.5 text-[11px] text-faint">Drop your edits and start from the demo again</div>
              </div>
              <Btn
                variant="line"
                className="shrink-0 px-4 py-2"
                onClick={() => {
                  resetDemo();
                  setMessage({ ok: true, text: 'Sample data restored.' });
                }}
              >
                <RotateCcw size={13} /> Restore
              </Btn>
            </div>
          </div>
          <p className="mt-3 text-[10.5px] leading-relaxed text-faint">
            Stored in browser localStorage under <span className="text-ink-soft">relife.web.v1</span>. Clearing site
            data clears these records too.
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-bold tracking-wide">About</h2>
          <div className="mt-4 border border-line bg-paper/60 p-6">
            <div className="wordmark text-[26px]">Re: Life</div>
            <p className="mt-2 text-[12px] leading-[1.85] text-muted">
              A digital legacy system: register, hold in custody, detect silence, release with direction — so one
              person’s digital life can be handed to another, intact.
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 text-[11px]">
              <div>
                <div className="text-faint">Frontend</div>
                <div className="mt-0.5 text-ink-soft">Vite · React · Tailwind</div>
              </div>
              <div>
                <div className="text-faint">Backend</div>
                <div className="mt-0.5 text-ink-soft">Express · Supabase</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
