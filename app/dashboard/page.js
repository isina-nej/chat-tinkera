'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import {
  brandName,
  createDemoApiKey,
  createPlaygroundResponse,
  dashboardNav,
  getPanelLabel,
  invoices,
  overviewMetrics,
  projects,
  recentActivity,
  resolveInitialPanel,
  settingsCards,
  tickets,
  usageRows,
  usageSummary,
  walletTransactions,
} from '../../lib/site';

const mobileNav = ['overview', 'keys', 'playground', 'usage'];

function Badge({ variant = 'success', children }) {
  return <span className={`badge ${variant}`}>{children}</span>;
}

function PanelHeader({ title, description, actions }) {
  return (
    <header className="panel-header">
      <div>
        <h1>{title}</h1>
        {description ? <p>{description}</p> : null}
      </div>
      {actions ? <div className="button-row">{actions}</div> : null}
    </header>
  );
}

function OverviewPanel({ onPanelChange }) {
  return (
    <>
      <PanelHeader
        title="نمای کلی"
        description="خوش آمدید. وضعیت حساب و مصرف پروژه‌ها در یک نگاه."
        actions={
          <>
            <button className="btn" onClick={() => onPanelChange('playground')}>
              تست مدل
            </button>
            <button className="btn primary" onClick={() => onPanelChange('keys')}>
              ساخت API Key
            </button>
          </>
        }
      />

      <div className="warning">موجودی کیف پول پایین است. برای جلوگیری از توقف سرویس، اعتبار حساب را افزایش دهید.</div>

      <section className="metrics">
        {overviewMetrics.map((metric) => (
          <article className="card metric-card" key={metric.label}>
            <div className="label">{metric.label}</div>
            <div className={`value ${metric.ltr ? 'ltr' : 'rtl-number'}`}>{metric.value}</div>
            <div className="delta">{metric.delta}</div>
          </article>
        ))}
      </section>

      <section className="dashboard-grid">
        <article className="card">
          <div className="inline">
            <strong>روند هزینه</strong>
            <span className="label">۷ روز اخیر</span>
          </div>
          <div className="chart" aria-label="نمودار هزینه">
            <svg viewBox="0 0 600 180" preserveAspectRatio="none" role="img" aria-label="روند هزینه">
              <path d="M0,160 L0,130 C40,126 60,100 100,112 S155,70 200,92 S260,62 300,80 S360,32 410,65 S470,40 520,45 S565,22 600,20 L600,180 L0,180Z" />
            </svg>
          </div>
        </article>

        <article className="card">
          <div className="inline">
            <strong>فعالیت اخیر API</strong>
            <Badge>عادی</Badge>
          </div>

          <div className="table-wrap" style={{ marginTop: 16 }}>
            <table className="table">
              <thead>
                <tr>
                  <th>مدل</th>
                  <th>هزینه</th>
                  <th>وضعیت</th>
                </tr>
              </thead>
              <tbody>
                {recentActivity.map((item) => (
                  <tr key={`${item.model}-${item.cost}`}>
                    <td className="ltr">{item.model}</td>
                    <td>{item.cost}</td>
                    <td>
                      <Badge>{item.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </>
  );
}

function KeysPanel({ onCreateKey }) {
  const [budget, setBudget] = useState('۵۰۰٬۰۰۰');
  const [rpm, setRpm] = useState('60');
  const [tpm, setTpm] = useState('80,000');
  const [expiry, setExpiry] = useState('');

  return (
    <>
      <PanelHeader title="ساخت API Key" description="دسترسی و محدودیت را برای پروژهٔ خود تعریف کنید." />

      <section className="onboard">
        <aside className="card checklist">
          <button className="check-item done" type="button">
            <span className="check">✓</span>
            نام و پروژه
          </button>
          <button className="check-item done" type="button">
            <span className="check">✓</span>
            مدل‌های مجاز
          </button>
          <button className="check-item" type="button">
            <span className="check">3</span>
            محدودیت مصرف
          </button>
          <button className="check-item" type="button">
            <span className="check">4</span>
            تأیید و دریافت کلید
          </button>
        </aside>

        <section className="card">
          <h2 style={{ fontSize: 24, margin: '0 0 7px' }}>محدودیت‌های مصرف</h2>
          <p className="muted" style={{ maxWidth: '52ch', marginTop: 0 }}>
            این محدودیت‌ها برای هر کلید اعمال می‌شوند و از کنترل ناخواستهٔ هزینه جلوگیری می‌کنند.
          </p>

          <div className="field">
            <label htmlFor="budget">حداکثر بودجهٔ ماهانه (تومان)</label>
            <input id="budget" className="input" value={budget} onChange={(event) => setBudget(event.target.value)} inputMode="numeric" />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
            <div className="field">
              <label htmlFor="rpm" className="ltr">
                RPM limit
              </label>
              <input id="rpm" className="input ltr" value={rpm} onChange={(event) => setRpm(event.target.value)} inputMode="numeric" />
            </div>
            <div className="field">
              <label htmlFor="tpm" className="ltr">
                TPM limit
              </label>
              <input id="tpm" className="input ltr" value={tpm} onChange={(event) => setTpm(event.target.value)} inputMode="numeric" />
            </div>
          </div>

          <div className="field">
            <label htmlFor="expiry">تاریخ انقضا</label>
            <input id="expiry" className="input" type="date" value={expiry} onChange={(event) => setExpiry(event.target.value)} />
          </div>

          <button className="btn primary" onClick={onCreateKey}>
            تأیید و ساخت کلید
          </button>
        </section>
      </section>
    </>
  );
}

function PlaygroundPanel({ toast }) {
  const [model, setModel] = useState('gpt-4.1-mini');
  const [systemPrompt, setSystemPrompt] = useState('You are a concise assistant.');
  const [prompt, setPrompt] = useState('');
  const [temperature, setTemperature] = useState(0.7);
  const [maxTokens, setMaxTokens] = useState(2048);
  const [latency, setLatency] = useState('— ms');
  const [response, setResponse] = useState('یک پیام بنویسید و درخواست را ارسال کنید.');
  const [running, setRunning] = useState(false);

  function runPlayground() {
    if (!prompt.trim()) {
      toast('برای آزمایش، یک پیام وارد کنید');
      return;
    }

    setRunning(true);
    setResponse('در حال ارسال درخواست…');

    window.setTimeout(() => {
      setResponse(createPlaygroundResponse(prompt, model));
      setLatency('684 ms');
      setRunning(false);
      toast('درخواست با موفقیت انجام شد');
    }, 180);
  }

  return (
    <>
      <PanelHeader title="Playground" description="درخواست را پیش از اتصال به محصول خود آزمایش کنید." />

      <section className="playground-grid">
        <aside className="card playground-card">
          <div className="field">
            <label htmlFor="model">مدل</label>
            <select id="model" className="select ltr" value={model} onChange={(event) => setModel(event.target.value)}>
              <option>gpt-4.1-mini</option>
              <option>claude-3.5-haiku</option>
              <option>gemini-1.5-pro</option>
            </select>
          </div>

          <div className="field">
            <label htmlFor="system">System prompt</label>
            <textarea id="system" className="textarea ltr" rows={3} value={systemPrompt} onChange={(event) => setSystemPrompt(event.target.value)} />
          </div>

          <div className="field">
            <label htmlFor="prompt">پیام شما</label>
            <textarea
              id="prompt"
              className="textarea"
              rows={4}
              value={prompt}
              onChange={(event) => setPrompt(event.target.value)}
              placeholder="مثلاً: یک پاسخ کوتاه دربارهٔ نرخ درخواست بنویسید."
            />
          </div>

          <div className="field">
            <div className="range-row">
              <label htmlFor="temperature" className="ltr">
                Temperature
              </label>
              <span>{temperature.toFixed(1)}</span>
            </div>
            <input
              id="temperature"
              className="range"
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={temperature}
              onChange={(event) => setTemperature(Number(event.target.value))}
            />
          </div>

          <div className="field">
            <div className="range-row">
              <label htmlFor="maxTokens" className="ltr">
                Max tokens
              </label>
              <span>{maxTokens}</span>
            </div>
            <input
              id="maxTokens"
              className="range"
              type="range"
              min="256"
              max="4096"
              step="256"
              value={maxTokens}
              onChange={(event) => setMaxTokens(Number(event.target.value))}
            />
          </div>

          <button className="btn primary" id="run-button" disabled={running} onClick={runPlayground}>
            {running ? 'در حال اجرا…' : 'ارسال درخواست'}
          </button>
        </aside>

        <section className="card playground-card">
          <div className="inline">
            <strong>پاسخ</strong>
            <span className="label ltr">{latency}</span>
          </div>

          <pre className={`response ${running ? 'loading' : ''}`}>{response}</pre>
        </section>
      </section>
    </>
  );
}

function UsagePanel({ toast }) {
  return (
    <>
      <PanelHeader
        title="مصرف و هزینه"
        description="تحلیل درخواست‌ها و هزینهٔ مدل‌ها."
        actions={
          <button className="btn" onClick={() => toast('فایل CSV برای دانلود آماده شد')}>
            خروجی CSV
          </button>
        }
      />

      <section className="metrics">
        {usageSummary.map((metric) => (
          <article className="card metric-card" key={metric.label}>
            <div className="label">{metric.label}</div>
            <div className={`value ${metric.ltr ? 'ltr' : 'rtl-number'}`}>{metric.value}</div>
          </article>
        ))}
      </section>

      <section className="card" style={{ marginTop: 14 }}>
        <div className="inline">
          <strong>ریز مصرف</strong>
          <span className="label">دادهٔ نمونهٔ قابل جایگزینی</span>
        </div>

        <div className="table-wrap" style={{ marginTop: 16 }}>
          <table className="table">
            <thead>
              <tr>
                <th>زمان</th>
                <th>مدل</th>
                <th>توکن</th>
                <th>هزینه</th>
                <th>وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {usageRows.map((row) => (
                <tr key={`${row.time}-${row.model}`}>
                  <td>{row.time}</td>
                  <td className="ltr">{row.model}</td>
                  <td className="ltr">{row.tokens}</td>
                  <td>{row.cost}</td>
                  <td>
                    <Badge>{row.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function WalletPanel({ toast }) {
  const [autoCharge, setAutoCharge] = useState(false);

  return (
    <>
      <PanelHeader title="کیف پول و مالی" description="موجودی و تاریخچه تراکنش‌های خود را مدیریت کنید." />

      <section className="project-grid">
        <article className="card" style={{ alignSelf: 'start' }}>
          <div className="muted" style={{ marginBottom: 8 }}>موجودی فعلی</div>
          <div className="value ltr" style={{ fontSize: 36 }}>
            125,000 <span className="muted" style={{ fontSize: 16 }}>تومان</span>
          </div>

          <button className="btn primary" style={{ width: '100%', marginTop: 22 }} onClick={() => toast('درگاه پرداخت نمونه باز می‌شود')}>
            شارژ کیف پول
          </button>

          <div style={{ paddingTop: 16, borderTop: '1px solid var(--border)', marginTop: 18 }}>
            <label style={{ display: 'flex', justifyContent: 'space-between', gap: 12, alignItems: 'center' }}>
              <span>شارژ خودکار</span>
              <input type="checkbox" checked={autoCharge} onChange={() => setAutoCharge((current) => !current)} />
            </label>
            <p className="muted" style={{ fontSize: 13, marginBottom: 0 }}>
              زمانی که موجودی به کمتر از ۵۰,۰۰۰ تومان رسید، کیف پول به صورت خودکار ۵۰۰,۰۰۰ تومان شارژ شود.
            </p>
          </div>
        </article>

        <article className="card">
          <h2 style={{ marginTop: 0 }}>تاریخچه تراکنش‌ها</h2>
          <div className="table-wrap">
            <table className="table">
              <thead>
                <tr>
                  <th>تاریخ</th>
                  <th>نوع</th>
                  <th>مبلغ</th>
                  <th>وضعیت</th>
                  <th>صورتحساب</th>
                </tr>
              </thead>
              <tbody>
                {walletTransactions.map((transaction) => (
                  <tr key={`${transaction.date}-${transaction.type}`}>
                    <td>{transaction.date}</td>
                    <td>{transaction.type}</td>
                    <td>{transaction.amount}</td>
                    <td>
                      <Badge variant={transaction.status === 'ناموفق' ? 'danger' : 'success'}>{transaction.status}</Badge>
                    </td>
                    <td>
                      {transaction.invoice !== '-' ? (
                        <button className="btn small" onClick={() => toast(`دانلود ${transaction.invoice} آماده شد`)}>
                          دانلود
                        </button>
                      ) : (
                        <span className="muted">-</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </article>
      </section>
    </>
  );
}

function InvoicesPanel({ toast }) {
  return (
    <>
      <PanelHeader
        title="صورتحساب‌ها"
        description="لیست صورتحساب‌های ماهانه و دسترسی سریع برای دانلود."
        actions={
          <button className="btn" onClick={() => toast('خروجی اکسل آماده شد')}>
            دریافت خروجی Excel
          </button>
        }
      />

      <section className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>شماره صورتحساب</th>
                <th>دوره زمانی</th>
                <th>مبلغ کل</th>
                <th>وضعیت</th>
                <th>عملیات</th>
              </tr>
            </thead>
            <tbody>
              {invoices.map((invoice) => (
                <tr key={invoice.id}>
                  <td className="ltr">{invoice.id}</td>
                  <td className="ltr">{invoice.period}</td>
                  <td>{invoice.amount}</td>
                  <td>
                    <Badge>{invoice.status}</Badge>
                  </td>
                  <td>
                    <button className="btn small" onClick={() => toast(`دانلود ${invoice.id} آماده شد`)}>
                      دانلود PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function ProjectsPanel({ toast }) {
  return (
    <>
      <PanelHeader
        title="پروژه‌ها"
        description="محیط‌ها و دسترسی‌های پروژه‌های خود را سازماندهی کنید."
        actions={
          <button className="btn primary" onClick={() => toast('فرم ساخت پروژه در نسخه بعدی متصل می‌شود')}>
            ساخت پروژه جدید
          </button>
        }
      />

      <section className="project-grid">
        {projects.map((project) => (
          <article className="card" key={project.name}>
            <div className="inline">
              <div>
                <strong>{project.name}</strong>
                <div className="muted" style={{ fontSize: 13, marginTop: 6 }}>
                  محیط: {project.env}
                </div>
              </div>
              <Badge variant="neutral">{project.members} عضو</Badge>
            </div>

            <div style={{ marginTop: 16 }}>
              <div className="inline" style={{ marginBottom: 8 }}>
                <span className="muted">مصرف این ماه</span>
                <span className="ltr">{project.spend} / {project.budget}</span>
              </div>
              <div className="progress-track">
                <div className="progress-bar" style={{ width: `${project.progress}%` }} />
              </div>
            </div>

            <div style={{ display: 'flex', gap: 18, marginTop: 18, color: 'var(--muted)', fontSize: 13 }}>
              <span>{project.keys} کلید فعال</span>
              <span>{project.env}</span>
            </div>
          </article>
        ))}
      </section>
    </>
  );
}

function TicketsPanel({ toast }) {
  return (
    <>
      <PanelHeader
        title="تیکت‌های پشتیبانی"
        description="لیست درخواست‌ها و پیگیری وضعیت آن‌ها در یک نما."
        actions={
          <button className="btn primary" onClick={() => toast('فرم ثبت تیکت نمونه باز می‌شود')}>
            ثبت تیکت جدید
          </button>
        }
      />

      <section className="card">
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>شناسه</th>
                <th>موضوع</th>
                <th>دسته‌بندی</th>
                <th>آخرین بروزرسانی</th>
                <th>وضعیت</th>
              </tr>
            </thead>
            <tbody>
              {tickets.map((ticket) => (
                <tr key={ticket.id}>
                  <td className="ltr">{ticket.id}</td>
                  <td>{ticket.subject}</td>
                  <td>{ticket.category}</td>
                  <td className="ltr">{ticket.updatedAt}</td>
                  <td>
                    <Badge variant={ticket.status === 'بسته شده' ? 'neutral' : 'warning'}>{ticket.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

function SettingsPanel({ toast }) {
  return (
    <>
      <PanelHeader title="تنظیمات" description="پروفایل، امنیت و ترجیحات حساب را در همین صفحه مدیریت کنید." />

      <section className="settings-grid">
        {settingsCards.map((card) => (
          <article className="card" key={card.title}>
            <h2 style={{ marginTop: 0 }}>{card.title}</h2>
            <p className="muted">{card.description}</p>
            <button className="btn primary" onClick={() => toast(`${card.action} هنوز به بک‌اند متصل نشده است`)}>
              {card.action}
            </button>
          </article>
        ))}
      </section>
    </>
  );
}

function PlaceholderPanel({ title, description }) {
  return (
    <>
      <PanelHeader title={title} description={description} />
      <section className="empty-state">این بخش به‌صورت نمای قابل اجرا آماده است و می‌تواند به داده‌های واقعی متصل شود.</section>
    </>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const initialPanel = useMemo(() => resolveInitialPanel(searchParams.get('panel')), [searchParams]);
  const [activePanel, setActivePanel] = useState(initialPanel);
  const [secretKey, setSecretKey] = useState('');
  const [toastMessage, setToastMessage] = useState('');

  useEffect(() => {
    setActivePanel(initialPanel);
  }, [initialPanel]);

  useEffect(() => {
    if (!secretKey) {
      return undefined;
    }

    function onKeyDown(event) {
      if (event.key === 'Escape') {
        setSecretKey('');
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [secretKey]);

  useEffect(() => {
    if (!toastMessage) {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => setToastMessage(''), 2400);
    return () => window.clearTimeout(timeoutId);
  }, [toastMessage]);

  function changePanel(panel) {
    const nextPanel = resolveInitialPanel(panel);
    setActivePanel(nextPanel);
    router.replace(`/dashboard?panel=${encodeURIComponent(nextPanel)}`, { scroll: false });
  }

  function toast(message) {
    setToastMessage(message);
  }

  function createKey() {
    setSecretKey(createDemoApiKey());
  }

  async function copyKey() {
    if (!secretKey) {
      return;
    }

    try {
      await navigator.clipboard.writeText(secretKey);
      toast('کلید در کلیپ‌بورد کپی شد');
    } catch {
      toast('کپی خودکار ممکن نیست؛ کلید را دستی کپی کنید');
    }
  }

  function closeKeyModal(openPlayground = false) {
    setSecretKey('');
    if (openPlayground) {
      changePanel('playground');
    }
  }

  function renderPanel() {
    switch (activePanel) {
      case 'overview':
        return <OverviewPanel onPanelChange={changePanel} />;
      case 'keys':
        return <KeysPanel onCreateKey={createKey} />;
      case 'playground':
        return <PlaygroundPanel toast={toast} />;
      case 'usage':
        return <UsagePanel toast={toast} />;
      case 'wallet':
        return <WalletPanel toast={toast} />;
      case 'invoices':
        return <InvoicesPanel toast={toast} />;
      case 'projects':
        return <ProjectsPanel toast={toast} />;
      case 'tickets':
        return <TicketsPanel toast={toast} />;
      case 'settings':
        return <SettingsPanel toast={toast} />;
      default:
        return <PlaceholderPanel title={getPanelLabel(activePanel)} description="این نما در ساختار جدید Next.js حفظ شده است." />;
    }
  }

  return (
    <main className="dashboard-shell">
      <aside className="dashboard-sidebar">
        <div className="dashboard-brand brand">
          <span className="brand-dot" />
          {brandName}
        </div>

        <nav className="side-nav" aria-label="ناوبری داشبورد">
          {dashboardNav.map((item) => (
            <button key={item.id} className={item.id === activePanel ? 'active' : ''} onClick={() => changePanel(item.id)}>
              {item.label}
            </button>
          ))}
        </nav>
      </aside>

      <section className="dashboard-main">
        <div className="dashboard-body">{renderPanel()}</div>
      </section>

      <nav className="bottom-nav" aria-label="ناوبری موبایل">
        {mobileNav.map((panelId) => {
          const item = dashboardNav.find((navItem) => navItem.id === panelId);
          if (!item) return null;
          return (
            <button key={panelId} className={panelId === activePanel ? 'active' : ''} onClick={() => changePanel(panelId)}>
              {item.mobileLabel}
            </button>
          );
        })}
      </nav>

      {secretKey ? (
        <div className="modal-backdrop" role="dialog" aria-modal="true" aria-labelledby="key-modal-title">
          <section className="modal-card">
            <h2 id="key-modal-title">کلید API ساخته شد</h2>
            <p>این کلید فقط یک‌بار نمایش داده می‌شود. آن را در محل امن ذخیره کنید.</p>
            <div className="secret ltr">{secretKey}</div>
            <div className="modal-actions">
              <button className="btn primary" onClick={copyKey}>
                کپی کلید
              </button>
              <button className="btn" onClick={() => closeKeyModal(true)}>
                ادامه به Playground
              </button>
              <button className="btn text" onClick={() => closeKeyModal(false)}>
                بستن
              </button>
            </div>
          </section>
        </div>
      ) : null}

      {toastMessage ? <div className="toast">{toastMessage}</div> : null}

      <Link href="/" className="sr-only">
        بازگشت به صفحه اصلی
      </Link>
    </main>
  );
}
