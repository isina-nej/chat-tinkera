import Link from 'next/link';
import {
  apiBaseUrl,
  brandName,
  landingFamilies,
  landingFaqs,
  landingSteps,
  landingTrust,
  trustChips,
} from '../lib/site';

function CodeCard() {
  return (
    <section className="code-card" aria-label="نمونه درخواست API" dir="ltr">
      <div className="code-head">
        <span className="muted">POST /v1/chat/completions</span>
        <div className="dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
      </div>

      <pre>
        <span className="code-keyword">curl</span> {apiBaseUrl}/chat/completions {'\\'}
        {'\n'}  -H <span className="code-string">&quot;Authorization: Bearer $API_KEY&quot;</span> {'\\'}
        {'\n'}  -d {'{'} <span className="code-string">&quot;model&quot;</span>: <span className="code-string">&quot;gpt-4.1-mini&quot;</span>,
        {'\n'}       <span className="code-string">&quot;messages&quot;</span>: [{'{'}<span className="code-string">&quot;role&quot;</span>:<span className="code-string">&quot;user&quot;</span>,<span className="code-string">&quot;content&quot;</span>:<span className="code-string">&quot;سلام&quot;</span>{'}'}] {'}'}
      </pre>

      <div className="code-meta">
        <span>سازگار با <strong>OpenAI API</strong></span>
        <span>·</span>
        <span>کلید با سطح دسترسی محدود</span>
      </div>
    </section>
  );
}

export default function HomePage() {
  return (
    <main>
      <div className="shell">
        <header className="site-topbar">
          <div className="brand">
            <span className="brand-dot" />
            {brandName}
          </div>

          <nav className="site-nav" aria-label="ناوبری اصلی">
            <a href="#models">مدل‌ها</a>
            <a href="#pricing">قیمت‌گذاری</a>
            <a href="#docs">مستندات API</a>
            <a href="#status">وضعیت سرویس</a>
          </nav>

          <div className="button-row">
            <Link className="btn" href="/auth?next=overview">
              ورود
            </Link>
            <Link className="btn primary" href="/auth?next=keys">
              ایجاد حساب
            </Link>
          </div>
        </header>

        <section className="hero">
          <section>
            <div className="eyebrow">یک API برای چندین مدل هوش مصنوعی</div>
            <h1 className="hero-title">به مدل‌های برتر هوش مصنوعی با یک API متصل شوید</h1>
            <p className="hero-copy">
              مدل مناسب را انتخاب کنید، اعتبار کیف پول را کنترل کنید و دسترسی هر کلید را دقیقاً مطابق پروژه‌تان بسازید.
            </p>

            <div className="architecture" aria-label="مسیر سرویس">
              <strong>برنامهٔ شما</strong>
              <span>→</span>
              <strong>API واحد</strong>
              <span>→</span>
              <strong>مدل منتخب</strong>
            </div>

            <div className="trust-strip">
              {trustChips.map((chip) => (
                <span className="trust-chip" key={chip}>
                  {chip === 'OpenAI-compatible' ? null : <span className="trust-chip-status" aria-hidden="true" />}
                  {chip === 'OpenAI-compatible' ? <code>{chip}</code> : chip}
                </span>
              ))}
            </div>

            <div className="hero-actions" style={{ marginTop: 18 }}>
              <Link className="btn primary" href="/auth?next=keys">
                ساخت API Key
              </Link>
              <a className="btn" href="#docs">
                مشاهده مستندات
              </a>
            </div>
          </section>

          <CodeCard />
        </section>

        <section className="trust-grid" id="status">
          {landingTrust.map((item) => (
            <div className="trust-item" key={item.title}>
              <strong className={item.kind === 'status' ? 'status' : undefined}>{item.title}</strong>
              <span>{item.caption}</span>
            </div>
          ))}
        </section>

        <section className="proof-row">
          <div>
            <div className="eyebrow">کنترل، نه پیچیدگی</div>
            <h2>برای تیمی که باید هزینه و دسترسی را دقیق مدیریت کند.</h2>
            <p>هر پروژه، کلید و سقف مصرف در یک فضای روشن و قابل بررسی نگهداری می‌شود.</p>
          </div>

          <div className="proof-list">
            <div className="proof-item">
              <b>کیف پول پیش‌پرداخت</b>
              <span>مصرف بدون هزینه پنهان و با گردش مالی قابل پیگیری.</span>
            </div>
            <div className="proof-item">
              <b>کلید با محدودیت مشخص</b>
              <span>مدل، بودجه، RPM و TPM برای هر کلید قابل کنترل است.</span>
            </div>
            <div className="proof-item">
              <b>تحلیل قابل اقدام</b>
              <span>هزینه، توکن و تأخیر را در سطح درخواست بررسی کنید.</span>
            </div>
          </div>
        </section>

        <section className="section" id="models">
          <div className="section-head">
            <div>
              <div className="eyebrow">خانواده‌های مدل</div>
              <h2 className="section-title">مدل مناسب پروژه را از یک کاتالوگ واحد انتخاب کنید</h2>
              <p className="lead">قیمت و موجودی به‌صورت پویا نمایش داده می‌شود؛ اعداد زیر نمونهٔ قابل جایگزینی هستند.</p>
            </div>

            <Link className="btn" href="/auth?next=overview">
              مشاهدهٔ کاتالوگ
            </Link>
          </div>

          <div className="model-families">
            {landingFamilies.map((family) => (
              <article className="family-card" key={family.title}>
                <div className="family-card-top">
                  <b>{family.title}</b>
                  <span className="family-tag">{family.tag}</span>
                </div>
                <span>{family.description}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">شروع در سه مرحله</div>
              <h2 className="section-title">از حساب تا اولین درخواست بدون اصطکاک</h2>
              <p className="lead">مسیر مشتری ساده است: شارژ، کلید محدود، آزمایش و اندازه‌گیری مصرف.</p>
            </div>
          </div>

          <div className="steps">
            {landingSteps.map((step) => (
              <article className="step-card" key={step.title}>
                <b>{step.title}</b>
                <span>{step.description}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section" id="docs">
          <div className="section-head">
            <div>
              <div className="eyebrow">API واحد</div>
              <h2 className="section-title">سازگار با OpenAI — بدون بازنویسی کامل کلاینت</h2>
              <p className="lead">همان الگوی chat completions را نگه دارید؛ مدیریت کلید، بودجه و مسیریابی مدل در پلتفرم انجام می‌شود.</p>
            </div>
          </div>

          <div className="compat-panel">
            <div className="compat-box">
              <div className="eyebrow">نقطهٔ اتصال</div>
              <div className="endpoint-chip">
                <em>POST</em> /v1/chat/completions
              </div>

              <ul>
                <li>احراز هویت با Bearer token روی هر کلید مجازی</li>
                <li>محدودسازی مدل و سقف هزینه در سطح کلید</li>
                <li>گزارش توکن ورودی/خروجی برای صورتحساب شفاف</li>
                <li>خطاهای استاندارد HTTP برای یکپارچه‌سازی ساده</li>
              </ul>
            </div>

            <div className="compat-box" id="pricing">
              <div className="eyebrow">کنترل عملیاتی</div>
              <ul>
                <li>RPM و TPM برای جلوگیری از جهش ناگهانی مصرف</li>
                <li>جداسازی پروژه‌های Development / Staging / Production</li>
                <li>هشدار موجودی پایین پیش از توقف سرویس</li>
                <li>خروجی CSV برای حسابداری و بررسی داخلی</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="section-head">
            <div>
              <div className="eyebrow">سوالات پرتکرار</div>
              <h2 className="section-title">پاسخ‌های کوتاه برای تیم‌های فنی و مالی</h2>
            </div>
          </div>

          <div className="faq-list">
            {landingFaqs.map((faq) => (
              <details className="faq-item" key={faq.question} open={faq.open}>
                <summary>{faq.question}</summary>
                <p>{faq.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="final-cta">
          <div>
            <div className="eyebrow">آمادهٔ اتصال</div>
            <h2>اولین کلید API را در چند دقیقه بسازید</h2>
            <p>حساب بسازید، اعتبار اضافه کنید و دسترسی را دقیقاً مطابق پروژه محدود کنید.</p>
          </div>

          <div className="hero-actions">
            <Link className="btn primary" href="/auth?next=keys">
              ساخت API Key
            </Link>
            <Link className="btn" href="/auth?next=overview">
              ایجاد حساب
            </Link>
          </div>
        </section>

        <footer className="site-footer">
          <div className="footer-grid">
            <div>
              <div className="brand" style={{ marginBottom: 10 }}>
                <span className="brand-dot" />
                {brandName}
              </div>
              <p>پلتفرم API هوش مصنوعی برای تیم‌هایی که به کنترل هزینه، امنیت کلید و دسترسی چندمدلی نیاز دارند.</p>
            </div>

            <div className="footer-col">
              <b>محصول</b>
              <a href="#models">مدل‌ها</a>
              <a href="#pricing">قیمت‌گذاری</a>
              <Link href="/dashboard?panel=playground">Playground</Link>
            </div>

            <div className="footer-col">
              <b>توسعه‌دهندگان</b>
              <a href="#docs">مستندات API</a>
              <a href="#status">وضعیت سرویس</a>
              <a href="#docs">نمونه کد</a>
            </div>

            <div className="footer-col">
              <b>حساب</b>
              <Link href="/auth?next=overview">ورود</Link>
              <Link href="/auth?next=keys">ایجاد حساب</Link>
              <Link href="/dashboard?panel=tickets">پشتیبانی</Link>
            </div>
          </div>

          <div className="footer-meta">
            <span>© {brandName} — نمونهٔ طراحی</span>
            <span>
              base URL: <code>{apiBaseUrl}</code>
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}
