'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { brandName } from '../../lib/site';

export default function AuthPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPanel = useMemo(() => searchParams.get('next') || 'overview', [searchParams]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  const passwordValid = password.length >= 8;

  function submit(event) {
    event.preventDefault();
    const nextTouched = { email: true, password: true };
    setTouched(nextTouched);

    if (!emailValid || !passwordValid) {
      return;
    }

    router.push(`/dashboard?panel=${encodeURIComponent(nextPanel)}`);
  }

  return (
    <main className="auth-page">
      <section className="auth-card">
        <div className="brand" style={{ marginBottom: 14 }}>
          <span className="brand-dot" />
          {brandName}
        </div>

        <h1>شروع با یک حساب امن</h1>
        <p>برای ساخت نخستین کلید API، حساب خود را ایجاد کنید.</p>

        <form onSubmit={submit} noValidate>
          <div className={`field ${touched.email && !emailValid ? 'invalid' : ''}`}>
            <label htmlFor="email">ایمیل کاری</label>
            <input
              id="email"
              className="input"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, email: true }))}
              placeholder="name@company.ir"
              autoComplete="email"
            />
            <span className="field-error">یک نشانی ایمیل معتبر وارد کنید.</span>
          </div>

          <div className={`field ${touched.password && !passwordValid ? 'invalid' : ''}`}>
            <label htmlFor="password">رمز عبور</label>
            <input
              id="password"
              className="input"
              type="password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              onBlur={() => setTouched((current) => ({ ...current, password: true }))}
              placeholder="حداقل ۸ کاراکتر"
              autoComplete="new-password"
            />
            <span className="field-error">رمز عبور باید حداقل ۸ کاراکتر باشد.</span>
          </div>

          <button className="btn primary" type="submit" style={{ width: '100%', marginTop: 12 }}>
            ایجاد حساب و ادامه
          </button>
        </form>

        <Link className="btn text" href="/" style={{ marginTop: 14 }}>
          بازگشت به صفحهٔ اصلی
        </Link>
      </section>
    </main>
  );
}
