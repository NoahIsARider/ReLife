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
      <div className="eyebrow mb-3">Settings · 设置</div>
      <h1 className="text-[32px] font-extrabold tracking-tight sm:text-[38px]">
        你的规则，
        <span className="serif-italic text-coral"> 你说了算</span>
      </h1>
      <p className="mt-3 max-w-[560px] text-[13px] leading-relaxed text-muted">
        所有内容默认只保存在这台设备的浏览器里。接入自己的后端后，数据可以托管到你自己的数据库。
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <section>
          <h2 className="text-[15px] font-bold tracking-wide">身份信息</h2>
          <div className="mt-4 space-y-4 border border-line bg-paper/60 p-6">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="称呼">
                <TextInput value={state.profile.name} onChange={(e) => saveProfile({ name: e.target.value })} />
              </Field>
              <Field label="所在城市">
                <TextInput value={state.profile.city} onChange={(e) => saveProfile({ city: e.target.value })} />
              </Field>
            </div>
            <Field label="留给世界的一句话">
              <TextArea rows={3} value={state.profile.tagline} onChange={(e) => saveProfile({ tagline: e.target.value })} />
            </Field>
            <div className="flex items-center justify-between border-t border-line pt-4">
              <div>
                <div className="text-[12.5px] font-medium">托管计时</div>
                <div className="mt-0.5 text-[11px] text-faint">
                  上次签到 {formatDate(state.profile.lastCheckInAt)} · {state.profile.guardianMode ? '已开启' : '已暂停'}
                </div>
              </div>
              <button
                onClick={() => saveProfile({ guardianMode: !state.profile.guardianMode })}
                className={`relative h-6 w-11 rounded-full transition-colors ${state.profile.guardianMode ? 'bg-sage' : 'bg-ink/15'}`}
                aria-label="切换托管计时"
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
          <h2 className="text-[15px] font-bold tracking-wide">连接真实后端</h2>
          <div className="mt-4 border border-line bg-paper/60 p-6">
            <p className="text-[12px] leading-relaxed text-muted">
              填入本仓库 Express 服务的地址即可同步资产、遗嘱与受托人。接口需为
              <code className="mx-1 rounded bg-ink/5 px-1.5 py-0.5 text-[11px]">/api/v1/*</code>
              且已连接数据库。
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
                <CloudDownload size={14} /> {syncing ? '同步中…' : '同步'}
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
          <h2 className="text-[15px] font-bold tracking-wide">数据</h2>
          <div className="mt-4 space-y-px border border-line bg-line">
            <div className="flex items-center justify-between gap-4 bg-paper/70 px-5 py-4">
              <div>
                <div className="text-[12.5px] font-medium">导出全部数据</div>
                <div className="mt-0.5 text-[11px] text-faint">JSON 格式，可直接备份或迁移</div>
              </div>
              <Btn variant="line" className="shrink-0 px-4 py-2" onClick={exportJson}>
                <Download size={13} /> 导出
              </Btn>
            </div>
            <div className="flex items-center justify-between gap-4 bg-paper/70 px-5 py-4">
              <div>
                <div className="text-[12.5px] font-medium">恢复示例数据</div>
                <div className="mt-0.5 text-[11px] text-faint">清空当前修改，回到初始示例</div>
              </div>
              <Btn
                variant="line"
                className="shrink-0 px-4 py-2"
                onClick={() => {
                  resetDemo();
                  setMessage({ ok: true, text: '已恢复为示例数据。' });
                }}
              >
                <RotateCcw size={13} /> 恢复
              </Btn>
            </div>
          </div>
          <p className="mt-3 text-[10.5px] leading-relaxed text-faint">
            存储位置：浏览器 localStorage（键名 relife.web.v1）。清除浏览器数据会一并清除这些记录。
          </p>
        </section>

        <section>
          <h2 className="text-[15px] font-bold tracking-wide">关于</h2>
          <div className="mt-4 border border-line bg-paper/60 p-6">
            <div className="serif-italic text-[24px]">Re: Life</div>
            <p className="mt-2 text-[12px] leading-[1.9] text-muted">
              数字遗产管理系统。登记、托管、沉默检测、定向交付——把一个人的数字生活，完整地交到另一个人手里。
            </p>
            <div className="mt-4 grid grid-cols-2 gap-3 border-t border-line pt-4 text-[11px]">
              <div>
                <div className="text-faint">前端</div>
                <div className="mt-0.5 text-ink-soft">Vite · React · Tailwind</div>
              </div>
              <div>
                <div className="text-faint">后端</div>
                <div className="mt-0.5 text-ink-soft">Express · Supabase</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
