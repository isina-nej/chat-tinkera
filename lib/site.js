export const brandName = 'نکسوس پلتفرم';
export const apiBaseUrl = 'https://api.nexusplatform.ir/v1';

export const landingTrust = [
  { title: 'وضعیت عملیاتی', caption: 'نمایش زنده در صفحهٔ وضعیت', kind: 'status' },
  { title: 'چندین خانواده مدل', caption: 'انتخاب براساس نیاز پروژه' },
  { title: 'قیمت‌گذاری شفاف', caption: 'هزینه بر پایه مصرف واقعی' },
];

export const trustChips = ['کلیدهای محدودشده', 'کنترل لحظه‌ای مصرف', 'OpenAI-compatible'];

export const landingFamilies = [
  {
    title: 'OpenAI',
    tag: 'TEXT · VISION',
    description: 'مناسب تولید متن، کدنویسی و چندوجهی برای محصولات عمومی.',
  },
  {
    title: 'Anthropic',
    tag: 'REASONING',
    description: 'پاسخ‌های دقیق‌تر برای تحلیل، خلاصه‌سازی و گردش‌کارهای حساس.',
  },
  {
    title: 'Google',
    tag: 'LONG CTX',
    description: 'پنجرهٔ زمینهٔ بلند برای اسناد، لاگ و پردازش دسته‌ای.',
  },
  {
    title: 'تصویر و Embedding',
    tag: 'IMAGE · EMBED',
    description: 'تولید تصویر، جست‌وجوی معنایی و ابزارهای بازیابی در یک API.',
  },
];

export const landingSteps = [
  {
    title: 'ساخت حساب و شارژ کیف پول',
    description: 'اعتبار پیش‌پرداخت اضافه کنید تا هزینه فقط بر پایهٔ مصرف واقعی محاسبه شود.',
  },
  {
    title: 'ساخت API Key با محدودیت',
    description: 'مدل‌های مجاز، بودجه، RPM، TPM و تاریخ انقضا را برای هر کلید تعریف کنید.',
  },
  {
    title: 'آزمایش در Playground',
    description: 'درخواست را بفرستید، تأخیر و توکن را ببینید، سپس همان الگو را به محصول وصل کنید.',
  },
];

export const landingFaqs = [
  {
    question: 'هزینه چگونه محاسبه می‌شود؟',
    answer:
      'مصرف از کیف پول پیش‌پرداخت کسر می‌شود. قیمت هر مدل بر اساس توکن ورودی و خروجی است و در کاتالوگ به‌صورت پویا نمایش داده می‌شود.',
    open: true,
  },
  {
    question: 'آیا می‌توانم دسترسی کلید را محدود کنم؟',
    answer:
      'بله. برای هر کلید می‌توانید مدل‌های مجاز، بودجه، RPM، TPM و تاریخ انقضا تعریف کنید. کلید کامل فقط یک‌بار در زمان ساخت نمایش داده می‌شود.',
  },
  {
    question: 'آیا API با کلاینت‌های OpenAI کار می‌کند؟',
    answer:
      'بله. endpointهای سازگار با الگوی OpenAI در دسترس است تا مهاجرت با تغییر base URL و کلید انجام شود.',
  },
  {
    question: 'اگر موجودی تمام شود چه می‌شود؟',
    answer:
      'درخواست‌های جدید متوقف می‌شوند. می‌توانید آستانهٔ هشدار و شارژ خودکار را در کیف پول تنظیم کنید تا سرویس قطع نشود.',
  },
];

export const dashboardNav = [
  { id: 'overview', label: 'نمای کلی', mobileLabel: 'نمای کلی' },
  { id: 'keys', label: 'API Keyها', mobileLabel: 'کلیدها' },
  { id: 'playground', label: 'Playground', mobileLabel: 'تست' },
  { id: 'usage', label: 'مصرف و هزینه', mobileLabel: 'مصرف' },
  { id: 'wallet', label: 'کیف پول', mobileLabel: 'کیف پول' },
  { id: 'invoices', label: 'صورتحساب‌ها', mobileLabel: 'فاکتور' },
  { id: 'projects', label: 'پروژه‌ها', mobileLabel: 'پروژه' },
  { id: 'tickets', label: 'تیکت‌ها', mobileLabel: 'تیکت' },
  { id: 'settings', label: 'تنظیمات', mobileLabel: 'تنظیمات' },
];

export const overviewMetrics = [
  { label: 'موجودی کیف پول', value: '۱۲۵٬۰۰۰ تومان', delta: 'قابل استفاده' },
  { label: 'هزینهٔ ماه جاری', value: '۳۸٬۴۰۰ تومان', delta: 'در محدوده بودجه' },
  { label: 'درخواست موفق', value: '1,284', delta: 'نرخ موفقیت ۹۹٫۴٪', ltr: true },
  { label: 'کلیدهای فعال', value: '2', delta: 'بدون انقضا', ltr: true },
];

export const recentActivity = [
  { model: 'gpt-4.1-mini', cost: '۱٬۲۴۰ تومان', status: 'موفق' },
  { model: 'claude-3.5-haiku', cost: '۷۶۰ تومان', status: 'موفق' },
];

export const usageSummary = [
  { label: 'Input tokens', value: '842,310', ltr: true },
  { label: 'Output tokens', value: '214,650', ltr: true },
  { label: 'میانگین تأخیر', value: '684 ms', ltr: true },
  { label: 'نرخ خطا', value: '۰٫۶٪' },
];

export const usageRows = [
  {
    time: 'امروز، ۱۰:۴۲',
    model: 'gpt-4.1-mini',
    tokens: '1,240',
    cost: '۱٬۲۴۰ تومان',
    status: 'موفق',
  },
  {
    time: 'امروز، ۱۰:۳۱',
    model: 'claude-3.5-haiku',
    tokens: '890',
    cost: '۷۶۰ تومان',
    status: 'موفق',
  },
  {
    time: 'امروز، ۰۹:۵۸',
    model: 'gemini-1.5-pro',
    tokens: '2,410',
    cost: '۱٬۹۸۰ تومان',
    status: 'موفق',
  },
];

export const walletTransactions = [
  {
    date: '۱۴ تیر ۱۴۰۵',
    type: 'شارژ کیف پول',
    amount: '۵,۰۰۰,۰۰۰ تومان',
    status: 'موفق',
    invoice: 'INV-2458',
  },
  {
    date: '۱۲ تیر ۱۴۰۵',
    type: 'کسر مصرف (خرداد)',
    amount: '۳,۲۴۰,۰۰۰ تومان',
    status: 'موفق',
    invoice: '-',
  },
  {
    date: '۱ تیر ۱۴۰۵',
    type: 'شارژ کیف پول',
    amount: '۲,۰۰۰,۰۰۰ تومان',
    status: 'ناموفق',
    invoice: '-',
  },
];

export const invoices = [
  {
    id: 'INV-2026-06',
    period: '2026-06-01 — 2026-06-30',
    amount: '۱۴۵٬۰۰۰ تومان',
    status: 'پرداخت شده',
  },
  {
    id: 'INV-2026-05',
    period: '2026-05-01 — 2026-05-31',
    amount: '۲۱۰٬۵۰۰ تومان',
    status: 'پرداخت شده',
  },
];

export const projects = [
  {
    name: 'پروژه اصلی',
    env: 'Production',
    keys: 2,
    budget: '۵٬۰۰۰٬۰۰۰',
    spend: '۱٬۴۵۰٬۰۰۰',
    members: 4,
    progress: 29,
  },
  {
    name: 'سرویس پردازش داده',
    env: 'Staging',
    keys: 1,
    budget: '۱٬۰۰۰٬۰۰۰',
    spend: '۳۴۰٬۵۰۰',
    members: 2,
    progress: 34,
  },
  {
    name: 'تست و توسعه',
    env: 'Development',
    keys: 3,
    budget: '۵۰۰٬۰۰۰',
    spend: '۴۵٬۰۰۰',
    members: 6,
    progress: 9,
  },
];

export const tickets = [
  {
    id: '#1024',
    subject: 'درخواست افزایش Rate Limit مدل GPT-4',
    category: 'فنی / محدودیت‌ها',
    updatedAt: '2026-07-10',
    status: 'بسته شده',
  },
  {
    id: '#1031',
    subject: 'سوال درباره صدور صورتحساب ماهانه',
    category: 'مالی',
    updatedAt: '2026-07-16',
    status: 'در حال بررسی',
  },
];

export const settingsCards = [
  {
    title: 'اطلاعات پروفایل',
    description: 'نام نمایشی، ایمیل کاری و ترجیحات حساب کاربری را به‌روزرسانی کنید.',
    action: 'ذخیره تغییرات',
  },
  {
    title: 'امنیت حساب',
    description: 'احراز هویت دومرحله‌ای، نشست‌های فعال و تغییر رمز عبور را مدیریت کنید.',
    action: 'فعال‌سازی 2FA',
  },
];

export function getPanelLabel(panelId) {
  return dashboardNav.find((item) => item.id === panelId)?.label ?? 'نمای کلی';
}

export function resolveInitialPanel(panelId) {
  return dashboardNav.some((item) => item.id === panelId) ? panelId : 'overview';
}

export function createDemoApiKey() {
  const left = Math.random().toString(36).slice(2, 10);
  const right = Math.random().toString(36).slice(2, 14);
  return `sk-live-${left}-${right}`;
}

export function createPlaygroundResponse(prompt, model = 'gpt-4.1-mini') {
  const cleanPrompt = (prompt || '').trim() || 'سلام';
  return JSON.stringify(
    {
      id: 'chatcmpl_demo',
      model,
      content: `درخواست «${cleanPrompt.slice(0, 72)}» با موفقیت پردازش شد.`,
      usage: { total_tokens: 42 },
    },
    null,
    2,
  );
}
