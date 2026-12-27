import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Btn, Spark } from '@/components/ui';

const agenda = [
  { no: '01', title: '背景：数字资产困境催生新兴市场机遇', hint: 'PEST · 需求侧与供给侧' },
  { no: '02', title: '解决方案：数字资产管理系统', hint: '产品结构与交接机制' },
  { no: '03', title: '竞争格局与应对策略：识别对手，构建壁垒', hint: '四类替代方案对比' },
  { no: '04', title: '阶段性目标与财务优化路径', hint: '三阶段路线图' },
];

const pest = [
  {
    tag: 'P',
    title: '政策',
    body: '《个人信息保护法》明确账号的可继承性边界，各平台陆续开放「遗产联系人」入口，但入口分散、标准不一。',
  },
  {
    tag: 'E',
    title: '经济',
    body: '中国数字资产规模已超 40 万亿，人均持有 168 个在线账号，其中可直接折算为财产的超过 20 个。',
  },
  {
    tag: 'S',
    title: '社会',
    body: '第一代互联网原住民进入 50 岁区间，遗嘱观念从「忌讳」转向「安排」，家庭需要一份可被信任的人接手的清单。',
  },
  {
    tag: 'T',
    title: '技术',
    body: '端到端加密、沉默期检测、阈值签名已成熟，使「定向、按时、可验证」的交付第一次具备工程可行性。',
  },
];

const modules = [
  {
    no: '01',
    title: '资产库',
    body: '把散落在 168 个平台里的账号、余额、钱包与作品，收进一份分级加密的清单。',
    points: ['七类资产 · 五级重要度', '密码只向受托人解锁', '一键导出加密交接包'],
  },
  {
    no: '02',
    title: '遗嘱与交接',
    body: '写下想说的话，也写好触发条件：多久没有回应、交给谁、按什么顺序交付。',
    points: ['沉默期自定义', '逐条指定接收人', '托管状态全程留痕'],
  },
  {
    no: '03',
    title: '亲友圈',
    body: '只邀请真正需要的人。每位受托人独立验证身份，看不到不属于自己的那部分。',
    points: ['主受托人确认制', '最小可见原则', '变更即时通知'],
  },
];

const flow = [
  { step: 'I', title: '登记', body: '建立资产与关系图谱，标注重要度与交付对象。' },
  { step: 'II', title: '托管', body: '本地加密，密钥分片保存，平台无法读取明文。' },
  { step: 'III', title: '沉默检测', body: '到期未签到即逐级提醒，联系人可代为确认。' },
  { step: 'IV', title: '定向交付', body: '按遗嘱逐项释放，全过程可审计、可追溯。' },
];

const compareRows = [
  { label: '覆盖数字账号', values: [1, 4, 3, 5] },
  { label: '密码端到端加密', values: [1, 5, 2, 5] },
  { label: '沉默期自动触发', values: [1, 0, 0, 5] },
  { label: '按人定向交付', values: [3, 0, 1, 5] },
  { label: '无需线下公证', values: [0, 5, 4, 4] },
];

const competitors = ['传统律所', '密码管理器', '云笔记', 'Re: Life'];

const phases = [
  { period: 'Phase 01 · 0—6 个月', title: '把清单做扎实', body: '完成资产库与遗嘱编辑器，跑通「登记—托管—交付」闭环，服务 1,000 个种子家庭。', metric: '1,000', unit: '家庭' },
  { period: 'Phase 02 · 6—18 个月', title: '建立信任机制', body: '接入平台遗产联系人 API，引入律师与公证协作网络，完成第三方安全审计。', metric: '12', unit: '家合作机构' },
  { period: 'Phase 03 · 18—36 个月', title: '成为家庭基础设施', body: '以家庭为单位订阅，向保险、信托与企业福利场景延伸，形成交付网络效应。', metric: '5%', unit: '目标渗透率' },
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
      <div className="mx-auto flex h-[70px] max-w-[1180px] items-center justify-between px-6 lg:px-10">
        <Link to="/" className="focus-ring flex items-baseline gap-2">
          <span className="serif-italic text-[26px] leading-none tracking-tight">Re: Life</span>
          <span className="hidden text-[10px] tracking-[0.24em] text-muted sm:inline">DIGITAL LEGACY</span>
        </Link>
        <nav className="hidden items-center gap-8 text-[13px] text-ink-soft md:flex">
          <a className="transition-colors hover:text-coral-deep" href="#agenda">目录</a>
          <a className="transition-colors hover:text-coral-deep" href="#background">背景</a>
          <a className="transition-colors hover:text-coral-deep" href="#solution">方案</a>
          <a className="transition-colors hover:text-coral-deep" href="#landscape">格局</a>
          <a className="transition-colors hover:text-coral-deep" href="#roadmap">路线</a>
        </nav>
        <Link to="/app" className="focus-ring group inline-flex items-center gap-2 rounded-full border border-ink px-5 py-2 text-[12px] tracking-wide transition-colors duration-300 hover:bg-ink hover:text-ivory">
          进入工作台
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">→</span>
        </Link>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden pt-[140px] pb-24 lg:pt-[170px] lg:pb-32">
      <div className="mx-auto grid max-w-[1180px] gap-16 px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-end lg:gap-10 lg:px-10">
        <div className="rise">
          <div className="mb-7 flex items-center gap-3">
            <Spark className="text-[13px] text-coral" />
            <span className="eyebrow">数字遗产管理系统 · 2026</span>
          </div>
          <h1 className="text-[44px] leading-[1.02] tracking-[-0.04em] sm:text-[62px] lg:text-[74px] xl:text-[84px]">
            <span className="block whitespace-nowrap">把重要的事，</span>
            <span className="serif-italic block whitespace-nowrap text-coral">好好交代。</span>
          </h1>
          <p className="mt-8 max-w-[500px] text-[15px] leading-[1.9] text-ink-soft">
            Re: Life 帮你把散落在几十个平台里的账号、余额、作品与嘱托，整理成一份
            <span className="text-ink"> 可被信任的人接手 </span>
            的清单。不是告别，是把爱安排妥当。
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/app">
              <Btn variant="ink" className="px-7 py-3.5">
                打开工作台 <span className="text-coral-soft">→</span>
              </Btn>
            </Link>
            <a href="#agenda">
              <Btn variant="line" className="px-7 py-3.5">
                查看提案目录
              </Btn>
            </a>
          </div>
          <p className="mt-5 text-[11px] tracking-wide text-faint">
            示例数据开箱即用 · 可切换真实后端 · 数据默认只存在你的浏览器
          </p>
        </div>

        <div className="fade relative mx-auto w-full max-w-[420px] lg:mx-0">
          <div className="relative">
            <div className="absolute inset-0 translate-x-4 translate-y-4 border border-line bg-paper/50" aria-hidden />
            <div className="relative border border-line bg-paper/95 p-6 shadow-[0_24px_60px_-40px_rgba(23,19,15,0.5)] backdrop-blur">
              <div className="flex items-center justify-between border-b border-line pb-4">
                <span className="text-[11px] tracking-[0.2em] text-muted">HANDOVER LIST</span>
                <span className="inline-flex items-center gap-1.5 text-[11px] text-[#6f7d5f]">
                  <span className="h-1.5 w-1.5 rounded-full bg-sage" /> 托管中
                </span>
              </div>
              <div className="mt-5 space-y-4">
                {[
                  { name: '主邮箱', meta: '网易邮箱 · 总入口', level: 5 },
                  { name: '支付宝', meta: '金融 · 余额与授权', level: 5 },
                  { name: '冷钱包', meta: '数字资产 · 双人取出', level: 5 },
                  { name: '给见月的信', meta: '遗嘱 · 30 天后交付', level: 4 },
                ].map((row) => (
                  <div key={row.name} className="flex items-center justify-between gap-3">
                    <div>
                      <div className="text-[13px] font-semibold tracking-wide">{row.name}</div>
                      <div className="mt-0.5 text-[11px] text-faint">{row.meta}</div>
                    </div>
                    <div className="flex gap-[3px]">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <span
                          key={i}
                          className={`h-[6px] w-[6px] rounded-full ${i < row.level ? 'bg-coral' : 'bg-ink/10'}`}
                        />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-end justify-between border-t border-line pt-4">
                <div>
                  <div className="tnum text-[30px] font-extrabold leading-none">12</div>
                  <div className="mt-1 text-[11px] text-muted">项资产 · 3 位受托人</div>
                </div>
                <span className="serif-italic text-[15px] text-coral-deep">all arranged.</span>
              </div>
            </div>
          </div>
          <Spark className="absolute -right-2 -top-6 text-[18px] text-coral/70" />
          <Spark className="absolute -bottom-4 left-2 text-[12px] text-coral/40" />
        </div>
      </div>

      <div className="mx-auto mt-20 flex max-w-[1180px] flex-col items-start justify-between gap-4 border-t border-line px-6 pt-5 text-[11px] tracking-wide text-muted sm:flex-row sm:items-center lg:px-10">
        <span>死亡不是生命的终点，遗忘才是。——《寻梦环游记》</span>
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
          <div className="serif-italic text-[42px] leading-none text-faint">content</div>
          <div className="mt-1 text-[34px] font-extrabold tracking-tight">目录</div>
          <p className="mt-6 max-w-[240px] text-[13px] leading-relaxed text-muted">
            一份关于「如何把一个人的数字生活，完整地交到另一个人手里」的提案。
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
                <span className="block text-[18px] font-bold tracking-tight transition-colors group-hover:text-coral-deep sm:text-[20px]">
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
            {['MVP 产品演示 · 工作台可直接操作', '附录 · 市场需求测算与合规可行性报告'].map((t) => (
              <div key={t} className="flex items-center gap-3 text-[13px] text-ink-soft">
                <Spark className="text-[12px] text-coral" />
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
          <div className="pointer-events-none absolute -right-4 -top-16 select-none font-display text-[190px] leading-none text-coral/10 sm:text-[260px]" aria-hidden>
            01
          </div>
          <div className="relative grid gap-12 lg:grid-cols-[0.42fr_0.58fr]">
            <div>
              <div className="eyebrow mb-4">01 · Background</div>
              <h2 className="text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px]">
                数字资产困境
                <br />
                催生新兴市场机遇
              </h2>
              <p className="mt-6 max-w-[380px] text-[14px] leading-[1.9] text-ink-soft">
                一个人离开后，留下的不只是存款和房子。还有邮箱、支付、相册、社交账号、云端手稿，
                以及那些只有他自己知道放在哪里的东西。今天，这些资产大多随着人的沉默，一起失联。
              </p>
              <div className="mt-9 flex items-center gap-8 border-t border-line pt-6">
                <div>
                  <div className="tnum text-[38px] font-extrabold leading-none text-coral">168</div>
                  <div className="mt-1.5 text-[11px] text-muted">人均在线账号</div>
                </div>
                <div>
                  <div className="tnum text-[38px] font-extrabold leading-none text-coral">23%</div>
                  <div className="mt-1.5 text-[11px] text-muted">家庭能顺利取得</div>
                </div>
                <div>
                  <div className="tnum text-[38px] font-extrabold leading-none text-coral">70%</div>
                  <div className="mt-1.5 text-[11px] text-muted">平台缺少继承入口</div>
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
                  <p className="mt-3 text-[12.5px] leading-[1.85] text-muted">{item.body}</p>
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
          <h2 className="text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px]">
            一份清单，
            <br />
            三个互相咬合的部分
          </h2>
        </div>
        <p className="max-w-[400px] text-[14px] leading-[1.9] text-muted lg:justify-self-end">
          资产库负责「有什么」，遗嘱负责「给谁、什么时候」，亲友圈负责「谁有资格知道」。
          三者不分离，才能构成一次真正可执行的交接。
        </p>
      </div>

      <div className="grid gap-px border border-line bg-line md:grid-cols-3">
        {modules.map((m) => (
          <div key={m.no} className="group relative bg-paper/70 p-7 transition-colors duration-500 hover:bg-paper">
            <div className="numeral text-[46px] opacity-80">{m.no}</div>
            <h3 className="mt-3 text-[21px] font-bold tracking-tight">{m.title}</h3>
            <p className="mt-3 text-[13px] leading-[1.85] text-muted">{m.body}</p>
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
          <Spark className="text-[12px] text-coral" />
          <span className="eyebrow">交接机制 · Handover Protocol</span>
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
            <h2 className="text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px]">
              识别对手，
              <br />
              构建壁垒
            </h2>
          </div>
          <p className="max-w-[400px] text-[14px] leading-[1.9] text-muted lg:justify-self-end">
            没有人和我们做同一件事：律所懂法律不懂账号，密码管理器懂账号不懂交付，
            云笔记两者都不懂。真正的壁垒，是「信任 + 触发 + 交付」的组合。
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left">
            <thead>
              <tr>
                <th className="w-[26%] border-b border-ink/20 pb-4 text-[11px] font-semibold tracking-[0.16em] text-muted">
                  能力对比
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
                            className={`h-[6px] w-[6px] rounded-full ${
                              d < v ? (i === 3 ? 'bg-coral' : 'bg-ink/35') : 'bg-ink/10'
                            }`}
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
        <p className="mt-5 text-[11px] tracking-wide text-faint">○ 自评，5 点为该维度满分 · 数据来源：公开资料与 42 位用户访谈</p>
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
          <h2 className="text-[34px] font-extrabold leading-[1.1] tracking-tight sm:text-[44px]">
            先被信任，
            <br />
            再被需要
          </h2>
        </div>
        <p className="max-w-[400px] text-[14px] leading-[1.9] text-muted lg:justify-self-end">
          数字遗产不是一个靠增长黑客能跑起来的生意。每一步都建立在「用户愿意把最私密的东西交给你」之上。
        </p>
      </div>

      <div className="space-y-px border border-line bg-line">
        {phases.map((p) => (
          <div key={p.period} className="group grid gap-6 bg-paper/70 p-7 transition-colors hover:bg-paper lg:grid-cols-[0.28fr_0.5fr_0.22fr] lg:items-center">
            <div>
              <div className="text-[11px] tracking-[0.16em] text-coral">{p.period.split(' · ')[0].toUpperCase()}</div>
              <div className="mt-1 text-[12px] text-faint">{p.period.split(' · ')[1]}</div>
            </div>
            <div>
              <h3 className="text-[19px] font-bold tracking-tight">{p.title}</h3>
              <p className="mt-2 text-[13px] leading-[1.85] text-muted">{p.body}</p>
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
        <Spark className="text-[16px] text-coral" />
        <h2 className="mx-auto mt-6 max-w-[720px] text-[36px] font-extrabold leading-[1.15] tracking-tight sm:text-[54px]">
          现在就可以
          <span className="serif-italic text-coral"> 试一遍</span>
        </h2>
        <p className="mx-auto mt-6 max-w-[460px] text-[14px] leading-[1.9] text-muted">
          工作台里预置了一个完整家庭的全部示例数据。所有增删改都会真实保存，你可以把它换成自己的。
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/app">
            <Btn variant="coral" className="px-8 py-3.5">
              进入工作台 →
            </Btn>
          </Link>
          <Link to="/app/vault">
            <Btn variant="line" className="px-8 py-3.5">
              直接看资产库
            </Btn>
          </Link>
        </div>
        <div className="mx-auto mt-14 grid max-w-[720px] gap-px border border-line bg-line text-left sm:grid-cols-3">
          {[
            { k: '示例数据', v: '12 项资产 / 3 份遗嘱 / 4 位受托人' },
            { k: '本地持久化', v: 'localStorage，刷新不丢' },
            { k: '可接后端', v: '一键同步现有 Express 接口' },
          ].map((x) => (
            <div key={x.k} className="bg-paper/70 px-5 py-4">
              <div className="text-[11px] tracking-[0.16em] text-muted">{x.k}</div>
              <div className="mt-1 text-[12.5px] text-ink-soft">{x.v}</div>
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
            <span className="serif-italic text-[22px]">Re: Life</span>
            <span className="text-[10px] tracking-[0.22em] text-faint">DIGITAL LEGACY</span>
          </div>
          <p className="text-[11px] tracking-wide text-faint">把重要的事，好好交代。</p>
          <div className="flex gap-6 text-[12px] text-muted">
            <a href="#agenda" className="transition-colors hover:text-coral-deep">目录</a>
            <Link to="/app" className="transition-colors hover:text-coral-deep">工作台</Link>
            <a href="#roadmap" className="transition-colors hover:text-coral-deep">路线</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
