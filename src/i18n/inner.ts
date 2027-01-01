// Words of the inner pages of design 6 in both languages. Page headings, intros, steps and questions come from
// src/content/pages/{en,fa}/*.md; menu, form and chat words are in ui.ts; the home page has its own file (home.ts).
import type { Lang } from './ui';

export const INNER = {
  en: {
    includes: 'What it includes',
    service: { back: 'All services', signs: 'You probably need this if', run: 'How it works', yours: 'What stays with you', cost: 'What it costs', needs: 'What I need from you', more: 'More about it', next: 'See it for real', project: 'Project', guide: 'Guide', template: 'Free template' },
    process: 'How a project goes',
    faq: 'Questions people ask',
    work: {
      posts: 'A few of its latest posts', other: 'Next project',
      phoneAlt: 'The first screen of samori.tech on a phone', stagesNote: 'Everything runs by itself except the blue part. That one is me.',
      read: 'How it was built', repo: 'Code on GitHub', tryIt: 'It is running on this page. Ask it something:',
      voiceFlow: ['Hold Caps Lock', 'Speak in Persian', 'Let go', 'The text appears where the cursor is, about 1–2 seconds later'],
      shots: 'Screenshots',
    },
    news: {
      more: 'More news', made: 'My content engine wrote this story. I read it and approved it before it went out.',
      telegram: 'The same story on Telegram', tags: 'Topics',
    },
    about: {
      facts: 'In short', principles: 'What I hold on to', name: 'Name', find: 'Find me', email: 'Email',
      now: 'What I am working on now', updated: 'Updated', tools: 'What I build with',
    },
    contact: { bot: 'Support bot', chat: 'Ask the assistant' },
    pages: 'Pages',
    lost: 'Try one of these',
  },
  fa: {
    includes: 'شامل چه چیزهایی است',
    service: { back: 'همه‌ی خدمات', signs: 'احتمالاً به کارتان می‌آید اگر', run: 'چطور کار می‌کند', yours: 'چه چیزی دست شما می‌ماند', cost: 'چقدر هزینه دارد', needs: 'از شما چه لازم دارم', more: 'بیشتر درباره‌اش', next: 'نمونه‌ی واقعی‌اش', project: 'پروژه', guide: 'آموزش', template: 'قالب رایگان' },
    process: 'یک پروژه چطور پیش می‌رود',
    faq: 'پرسش‌هایی که پیش می‌آید',
    work: {
      posts: 'چند پست تازه‌ی همین موتور', other: 'پروژه‌ی بعدی',
      phoneAlt: 'صفحه‌ی اول samori.tech روی گوشی', stagesNote: 'همه‌چیز خودش پیش می‌رود، جز قسمت آبی. آن یکی کار من است.',
      read: 'ماجرای ساختش', repo: 'کد در GitHub', tryIt: 'همین حالا روی همین صفحه کار می‌کند. از او بپرسید:',
      voiceFlow: ['کلید Caps Lock را نگه دارید', 'فارسی حرف بزنید', 'رها کنید', 'متن حدود ۱ تا ۲ ثانیه بعد همان جایی که مکان‌نما است تایپ می‌شود'],
      shots: 'تصویرهای برنامه',
    },
    news: {
      more: 'خبرهای دیگر', made: 'این خبر را موتور محتوای خودم نوشته است. پیش از انتشار خوانده‌ام و تأییدش کرده‌ام.',
      telegram: 'همین خبر در تلگرام', tags: 'موضوع‌ها',
    },
    about: {
      facts: 'کوتاه', principles: 'چیزهایی که از آن‌ها کوتاه نمی‌آیم', name: 'نام', find: 'جاهای دیگر', email: 'ایمیل',
      now: 'این روزها روی چه کار می‌کنم', updated: 'به‌روزرسانی', tools: 'ابزارهایی که با آن‌ها می‌سازم',
    },
    contact: { bot: 'ربات پشتیبانی', chat: 'پرسیدن از دستیار' },
    pages: 'صفحه‌ها',
    lost: 'یکی از این‌ها را ببینید',
  },
} as const;

export const innerWords = (lang: Lang) => INNER[lang];
