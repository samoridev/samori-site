// Interface words in both languages. English is the main language (served at /), Persian lives at /fa/.

export const LANGS = ['en', 'fa'] as const;
export type Lang = (typeof LANGS)[number];

export const LANG_META = {
  en: { dir: 'ltr', name: 'English', short: 'EN', locale: 'en-US', og: 'en_US' },
  fa: { dir: 'rtl', name: 'فارسی', short: 'فا', locale: 'fa-IR', og: 'fa_IR' },
} as const;

/** URL of a page in a language: href('fa', '/work/') -> '/fa/work/' */
export function href(lang: Lang, path = '/'): string {
  const p = path.startsWith('/') ? path : '/' + path;
  return lang === 'en' ? p : '/fa' + p;
}

/** The same page in the other language (path without the /fa prefix). */
export function basePath(pathname: string): string {
  const p = pathname.replace(/^\/fa(?=\/|$)/, '');
  return p === '' ? '/' : p;
}

export const other = (lang: Lang): Lang => (lang === 'en' ? 'fa' : 'en');

export const UI = {
  en: {
    skip: 'Skip to content',
    nav: { work: 'Work', services: 'Services', news: 'News', writing: 'Writing', about: 'About', contact: 'Contact' },
    switchTo: 'فارسی',
    switchLabel: 'Read this site in Persian',
    menu: 'Menu',
    start: 'Start a project',
    statusLabel: 'Status',
    status: { live: 'Live', building: 'In development', planned: 'Planned' },
    readTime: (n: number) => `${n} min read`,
    back: { writing: 'All writing', work: 'All work', news: 'All news' },
    news: {
      keyPoints: 'Key points',
      source: 'Original story',
      latest: 'Latest news',
      empty: 'The first stories are on their way.',
    },
    // components/Follow.astro: the channel of the page's language first, then the other one
    follow: { main: 'Daily AI news in English on Telegram', other: 'The same news in Persian' },
    sources: 'Sources',
    onTelegram: 'Also on Telegram',
    stack: 'Built with',
    role: 'Role',
    year: 'Year',
    visit: 'Visit',
    page: (n: number) => `Page ${n}`,
    newer: 'Newer',
    older: 'Older',
    noPosts: 'Nothing here yet.',
    translation: 'Read in Persian',
    footer: {
      blurb: 'AI automation, content engines and assistants for founders and small teams.',
      based: 'Based in New York',
      channelEn: 'Telegram channel (English)',
      channelFa: 'Telegram channel (Persian)',
      support: 'Telegram support',
      rss: 'RSS',
      rights: 'All rights reserved.',
    },
    notFound: { title: 'Page not found', text: 'The page you were looking for does not exist or has moved.', home: 'Back to the home page' },
    form: {
      name: 'Your name',
      email: 'Email',
      topic: 'What do you need?',
      topics: { automation: 'Workflow automation', content: 'A content engine', assistant: 'An AI assistant', visuals: 'AI visuals or video', web: 'Website design', other: 'Something else' },
      budget: 'Budget (optional)',
      budgets: { '': 'Not sure yet', u2k: 'Under $2,000', '2-5k': '$2,000 – $5,000', '5-15k': '$5,000 – $15,000', '15k+': '$15,000+' },
      message: 'Tell me about the work',
      messageHint: 'What takes up your time today, and what would a good result look like?',
      send: 'Send message',
      sending: 'Sending…',
      ok: 'Thank you. Your message is on its way to me, and I will reply by email.',
      fail: 'The message could not be sent. Please try again in a minute.',
      invalid: 'Please fill in your name, a valid email and a short message.',
      privacy: 'Your details are used only to reply to you. No newsletters, no sharing.',
    },
    chat: {
      open: 'Ask',
      title: 'Site support',
      note: 'AI · answers can be wrong',
      close: 'Close',
      clear: 'New chat',
      hello: "Hi there 👋 I'm the support assistant for this site.\nAsk me about the services, how a project works, or anything you see here. Happy to help 🙂",
      placeholder: 'Type your question…',
      send: 'Send',
      emoji: 'Emoji',
      typing: 'Thinking…',
      error: "I couldn't answer just now 🙏 Please try again in a moment, or reach the founder directly:",
      limit: "That's a lot of questions for now 🙏 Please try again a little later, or reach the founder directly:",
      suggestions: ['What do you build?', 'How does a project work?', 'What does it cost to run?'],
      human: 'Prefer a person?',
      humanTg: 'Telegram',
      humanMail: 'Email',
      handoffTg: '💬 Message on Telegram',
      handoffMail: '📩 Send an email',
    },
  },
  fa: {
    skip: 'رفتن به محتوا',
    nav: { work: 'نمونه‌کارها', services: 'خدمات', news: 'اخبار', writing: 'نوشته‌ها', about: 'درباره', contact: 'تماس' },
    switchTo: 'English',
    switchLabel: 'Read this site in English',
    menu: 'منو',
    start: 'شروع یک پروژه',
    statusLabel: 'وضعیت',
    status: { live: 'فعال', building: 'در حال ساخت', planned: 'برنامه‌ریزی‌شده' },
    readTime: (n: number) => `${n.toLocaleString('fa-IR')} دقیقه مطالعه`,
    back: { writing: 'همه‌ی نوشته‌ها', work: 'همه‌ی نمونه‌کارها', news: 'همه‌ی خبرها' },
    news: {
      keyPoints: 'خلاصه در چند خط',
      source: 'خبر اصلی',
      latest: 'تازه‌ترین خبرها',
      empty: 'اولین خبرها در راه‌اند.',
    },
    follow: { main: 'خبرهای روز هوش مصنوعی، هر روز در کانال تلگرام', other: 'همین خبرها به انگلیسی' },
    sources: 'منابع',
    onTelegram: 'در تلگرام هم',
    stack: 'ابزارها',
    role: 'نقش',
    year: 'سال',
    visit: 'مشاهده',
    page: (n: number) => `صفحه‌ی ${n.toLocaleString('fa-IR')}`,
    newer: 'جدیدتر',
    older: 'قدیمی‌تر',
    noPosts: 'هنوز چیزی اینجا نیست.',
    translation: 'نسخه‌ی انگلیسی',
    footer: {
      blurb: 'اتوماسیون هوش مصنوعی، موتور تولید محتوا و دستیار هوشمند برای کسب‌وکارها و تیم‌های کوچک.',
      based: 'مستقر در نیویورک',
      channelFa: 'کانال تلگرام فارسی',
      channelEn: 'کانال تلگرام انگلیسی',
      support: 'پشتیبانی در تلگرام',
      rss: 'RSS',
      rights: 'همه‌ی حقوق محفوظ است.',
    },
    notFound: { title: 'صفحه پیدا نشد', text: 'صفحه‌ای که دنبالش بودید وجود ندارد یا جابه‌جا شده است.', home: 'بازگشت به صفحه‌ی اول' },
    form: {
      name: 'نام شما',
      email: 'ایمیل',
      topic: 'به چه چیزی نیاز دارید؟',
      topics: { automation: 'اتوماسیون فرایندها', content: 'موتور تولید محتوا', assistant: 'دستیار هوشمند', visuals: 'تصویر یا ویدیو با هوش مصنوعی', web: 'طراحی سایت', other: 'چیز دیگر' },
      budget: 'بودجه (اختیاری)',
      budgets: { '': 'هنوز مطمئن نیستم', u2k: 'کمتر از ۲٬۰۰۰ دلار', '2-5k': '۲٬۰۰۰ تا ۵٬۰۰۰ دلار', '5-15k': '۵٬۰۰۰ تا ۱۵٬۰۰۰ دلار', '15k+': 'بیش از ۱۵٬۰۰۰ دلار' },
      message: 'درباره‌ی کار بگویید',
      messageHint: 'امروز چه کاری وقتتان را می‌گیرد و نتیجه‌ی خوب از نظر شما چیست؟',
      send: 'ارسال پیام',
      sending: 'در حال ارسال…',
      ok: 'ممنون. پیامتان به دستم رسید و با ایمیل جواب می‌دهم.',
      fail: 'پیام ارسال نشد. لطفاً یک دقیقه‌ی دیگر دوباره امتحان کنید.',
      invalid: 'لطفاً نام، یک ایمیل درست و پیامی کوتاه بنویسید.',
      privacy: 'اطلاعات شما فقط برای پاسخ‌دادن استفاده می‌شود؛ نه خبرنامه‌ای، نه اشتراک با کسی.',
    },
    chat: {
      open: 'پرسش',
      title: 'پشتیبانی سایت',
      note: 'هوش مصنوعی · ممکنه اشتباه کنه',
      close: 'بستن',
      clear: 'گفت‌وگوی تازه',
      hello: 'سلام! 👋 من دستیار پشتیبانی سایتم.\nدرباره‌ی خدمات، روند کار یا هر چیزی که اینجا می‌بینید بپرسید؛ خوشحال می‌شم کمک کنم 🙂',
      placeholder: 'سؤالتون رو بنویسید…',
      send: 'ارسال',
      emoji: 'ایموجی',
      typing: 'دارم فکر می‌کنم…',
      error: 'الان نتونستم جواب بدم 🙏 چند لحظه‌ی دیگه دوباره امتحان کنید، یا مستقیم پیام بدید:',
      limit: 'فعلاً سؤال‌ها زیاد شده 🙏 کمی بعد دوباره امتحان کنید، یا مستقیم پیام بدید:',
      suggestions: ['چه کارهایی انجام می‌دید؟', 'یه پروژه چطور پیش می‌ره؟', 'هزینه‌ی اجراش چقدره؟'],
      human: 'ترجیح می‌دید با خودم حرف بزنید؟',
      humanTg: 'تلگرام',
      humanMail: 'ایمیل',
      handoffTg: '💬 پیام در تلگرام',
      handoffMail: '📩 ارسال ایمیل',
    },
  },
} as const;

export type UIStrings = (typeof UI)[Lang];
