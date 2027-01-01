// Words of the home page in both languages (written for design 6; the home page of design 9, views/Home.astro, uses part of them with its own labels).
// The headline, the short intro, the three questions and the closing call come from src/content/pages/{en,fa}/home.md;
// the four steps come from services.md. Everything shown here is real: the two posts are posts 36 and 50 of
// t.me/tech_pulse_fa (the English texts are translations), with their real sources and times.
// \u2068 and \u2069 keep an English name in its place inside a Persian line.
import type { Lang } from './ui';

const POST_A = 'https://the-decoder.com/midjourney-is-back-with-a-major-v9-update-to-its-ai-image-generator/';
const POST_B = 'https://news.ycombinator.com/item?id=50927814';

export const HOME = {
  en: {
    raw: {
      label: 'The original story', title: 'Midjourney is back with a major V9 update to its AI image generator',
      url: POST_A, from: 'The Decoder, December 11, 2026',
    },
    latest: 'The latest story I approved',
    card: {
      heading: 'The post it wrote from that story', channel: 'Tech Pulse', draft: 'Draft',
      alt: 'A sign in a café with glowing English words, the picture the engine made for this post',
      title: 'Midjourney V9 now writes text inside images. Try it today',
      body: 'AI pictures always had one problem: the words in them came out garbled or not at all. Midjourney has now released V9, which builds letters and even diagrams inside the picture.',
      titleShort: 'Midjourney V9 now writes text inside images',
      bodyShort: 'Midjourney has released V9, which builds letters and even diagrams inside the picture.',
      source: 'Source', sourceName: 'the-decoder.com', sourceUrl: POST_A,
      say: {
        draft: 'Your turn. Nothing goes out without a yes.',
        edited: 'Changed as you asked: “Make it shorter”. Your turn again.',
        published: 'Published. The blue is gone because your part is done.',
        rejected: 'Rejected. It stays out of the channel, and the reason is kept for the next posts.',
      },
      publish: 'Publish', edit: 'Edit', reject: 'Reject', again: 'Start again',
      see: 'See the real post', postUrl: 'https://t.me/tech_pulse_fa/36',
      note: 'A sample with a real post, translated from Persian. Try the buttons. Nothing gets published.',
    },
    me: {
      text: 'I’m Morteza, the one person behind SAMORI. I talk to you, I build it, and I answer the messages. I made the first system for my own work: it reads the news, writes the post and makes the picture, but nothing goes out until I approve it on my phone. Now I build the same kind of system for other people.',
      facts: [['Role', 'AI Automation Engineer'], ['Based in', 'New York'], ['Languages', 'English and Persian'], ['Who replies', 'I do, every time']],
      more: 'More about me', photoAlt: 'Morteza Safaeian, AI automation engineer, smiling at the desk',
    },
    journey: {
      title: 'When it turns blue, a person decides.',
      text: 'One real post, from the story to a Persian tech channel on Telegram.',
      steps: [
        ['It finds a story', 'A discussion on Hacker News, December 16, 2026.'],
        ['It writes the post', 'In Persian and in the channel’s voice. Then it reviews its own draft.'],
        ['It makes the picture', 'When the story has a good photo of its own, it uses that one.'],
        ['It asks me', 'It stops here. Until I answer, it goes no further.'],
        ['It publishes', 'This one went out on December 18 at 7 p.m. Tehran time.'],
      ],
      rawTitle: 'I don’t want your Claude output', rawFrom: 'Hacker News', rawUrl: POST_B,
      title2: 'Three small prompt changes that stop AI text sounding like a machine',
      body: 'A bad prompt usually looks like this: “write something about life insurance.” What you get is the text you have already read everywhere…',
      alt: 'A hand throwing a crumpled page into a bin beside a laptop, the picture the engine made for this post',
      waiting: 'Waiting for me', done: 'Published, December 18', see: 'Read the article', postUrl: '/news/claude-prompt-tweaks-less-robotic-text/',
    },
    services: {
      title: 'Five things I build', more: 'What each one includes',
      list: {
        automation: {
          line: 'Repeated work moves between your email, Telegram, spreadsheets and CRM by itself.',
          cap: 'This is the contact form of this site, at work:',
          flow: ['Someone fills in the form', 'Spam is filtered out', 'The message reaches my Telegram', 'The sender sees that it arrived'],
        },
        'content-engines': { line: 'It finds what is worth saying, writes it in your voice and waits for your yes.', cap: 'The latest posts from my own engine:' },
        assistants: { line: 'It answers from your own material and hands the conversation to a person when it should.', cap: 'This one works. Pick a question:' },
        visuals: { line: 'Pictures and short clips that look like your brand, not like a demo.', cap: 'The engine made these for its own posts:' },
        'web-design': { line: 'Company and personal sites, landing pages and shops, from the design to the launch.', cap: 'This site, in its two languages:' },
      },
      siteAlt: 'The first screen of samori.tech in English and in Persian',
    },
    news: { title: 'The latest news I approved', text: 'The engine wrote these, and I said yes to each one.', more: 'All news' },
    learn: { title: 'Learn from systems that run every day.', text: 'Step-by-step guides and free templates.', more: 'All guides' },
    work: {
      title: 'What I have built, running today',
      engine: {
        name: 'Content engine', text: 'It runs my Persian tech channel every day. My part is one card and one button.',
        stages: ['Research', 'Ideas', 'Writing', 'Review', 'Picture', 'My approval', 'Publishing', 'Learning'], mine: 5,
        more: 'How it was built', link: 'See the channel',
      },
      site: { name: 'samori.tech', text: 'Two languages, an assistant that answers, no ads and no cookies. My engine files the news by itself, after my yes.', more: 'About this site', alt: 'The first screen of samori.tech on a phone' },
      also: 'Also built and running', all: 'All projects',
      lines: {
        'site-assistant': 'Answers visitors here and on Telegram, and hands them to me when it should.',
        'samori-planner': 'My Persian iPhone planner, with an AI assistant that has an undo button.',
        'voice-typer': 'Hold a key, speak Persian, and the text is typed into any Windows app.',
      } as Record<string, string>,
    },
    process: { title: 'How a project goes' },
    faq: { title: 'Cost, ownership and control', ask: 'Ask the site assistant anything else', placeholder: 'For example: can it work with my online shop?', send: 'Ask' },
    writing: { title: 'Notes from building these', more: 'All writing' },
    channels: 'Where the engine publishes',
    contact: {
      clock: 'It is now {time} in New York, where I am.', telegram: 'Telegram', email: 'Email',
    },
  },
  fa: {
    raw: {
      label: 'خبر اصلی', title: 'Midjourney is back with a major V9 update to its AI image generator',
      url: POST_A, from: 'سایت \u2068The Decoder\u2069، ۲۰ آذر ۱۴۰۵',
    },
    latest: 'تازه‌ترین خبری که تأیید کرده‌ام',
    card: {
      heading: 'پستی که از این خبر نوشت', channel: 'نبض تکنولوژی', draft: 'پیش‌نویس',
      alt: 'تابلویی در یک کافه با نوشته‌ی انگلیسی روشن؛ تصویری که موتور برای این پست ساخته است',
      title: 'V9 میدجرنی حالا متن داخل عکس را می‌نویسد؛ همین امروز تستش کن',
      body: 'ساختن عکس با هوش مصنوعی همیشه یک مشکل داشت: کلمه‌های داخل تصویر یا خراب درمی‌آمدند یا اصلاً نمی‌آمدند. حالا میدجرنی نسخه‌ی V9 را منتشر کرده که حروف و حتی نمودار را هم داخل عکس می‌سازد.',
      titleShort: 'V9 میدجرنی حالا متن داخل عکس را می‌نویسد',
      bodyShort: 'میدجرنی نسخه‌ی V9 را منتشر کرده که حروف و حتی نمودار را هم داخل عکس می‌سازد.',
      source: 'منبع', sourceName: 'the-decoder.com', sourceUrl: POST_A,
      say: {
        draft: 'نوبت شماست. بدون «بله»ی شما چیزی منتشر نمی‌شود.',
        edited: 'طبق حرف شما کوتاه شد. باز هم نوبت شماست.',
        published: 'منتشر شد. رنگ آبی رفت، چون کار شما تمام شد.',
        rejected: 'رد شد و در کانال نمی‌رود. دلیلش برای پست‌های بعدی می‌ماند.',
      },
      publish: 'انتشار', edit: 'ویرایش', reject: 'رد', again: 'از اول',
      see: 'دیدن پست واقعی', postUrl: 'https://t.me/tech_pulse_fa/36',
      note: 'نمونه، با یک پست واقعی. دکمه‌ها را امتحان کنید؛ چیزی منتشر نمی‌شود.',
    },
    me: {
      text: 'مرتضی هستم و پشت SAMORI فقط یک نفر است: خودم. خودم با شما حرف می‌زنم، خودم می‌سازم و خودم جواب پیام‌ها را می‌دهم. اولین سیستم را برای کار خودم ساختم: خبر می‌خواند، پست می‌نویسد و تصویر می‌سازد، ولی تا من روی گوشی تأیید نکنم، چیزی منتشر نمی‌شود. حالا همین نوع سیستم را برای دیگران می‌سازم.',
      facts: [['کار', 'مهندس اتوماسیون هوش مصنوعی'], ['محل کار', 'نیویورک'], ['زبان', 'فارسی و انگلیسی'], ['جواب پیام‌ها', 'همیشه خودم']],
      more: 'بیشتر درباره‌ی من', photoAlt: 'مرتضی صفائیان، مهندس اتوماسیون هوش مصنوعی، پشت میز کارش',
    },
    journey: {
      title: 'هر جا آبی شد، نوبت آدم است.',
      text: 'یک پست واقعی؛ از خود خبر تا کانال «نبض تکنولوژی».',
      steps: [
        ['خبر را پیدا می‌کند', 'بحثی در سایت \u2068Hacker News\u2069، ۲۵ آذر ۱۴۰۵.'],
        ['پست را می‌نویسد', 'به فارسی و با لحن کانال. بعد پیش‌نویس خودش را دوباره می‌خواند.'],
        ['تصویر را می‌سازد', 'اگر خود خبر عکس خوبی داشته باشد، همان را برمی‌دارد.'],
        ['از من می‌پرسد', 'همین‌جا می‌ایستد. تا جواب ندهم، جلوتر نمی‌رود.'],
        ['منتشر می‌کند', 'این یکی ۲۷ آذر، ساعت ۷ عصر به وقت تهران منتشر شد.'],
      ],
      rawTitle: 'I don’t want your Claude output', rawFrom: 'Hacker News', rawUrl: POST_B,
      title2: 'سه تغییر کوچک در پرامپت، متن هوش مصنوعی را از حالت ماشینی درمی‌آورد',
      body: 'پرامپت بد معمولاً این است: «یه متن درباره‌ی بیمه عمر بنویس». نتیجه‌اش هم همان چیزی است که همه جا خوانده‌ای…',
      alt: 'دستی که کاغذ مچاله را کنار لپ‌تاپ در سطل می‌اندازد؛ تصویری که موتور برای این پست ساخته است',
      waiting: 'منتظر من', done: 'منتشر شد، ۲۷ آذر', see: 'دیدن پست', postUrl: 'https://t.me/tech_pulse_fa/50',
    },
    services: {
      title: 'پنج چیزی که می‌سازم', more: 'هر کدام شامل چه چیزهایی است',
      list: {
        automation: {
          line: 'کارهای تکراری بین ایمیل، تلگرام، جدول‌ها و CRM شما خودشان انجام می‌شوند.',
          cap: 'فرم تماس همین سایت این‌طور کار می‌کند:',
          flow: ['یک نفر فرم را پر می‌کند', 'هرزنامه‌ها جدا می‌شوند', 'پیام به تلگرام من می‌رسد', 'فرستنده می‌بیند که پیامش رسید'],
        },
        'content-engines': { line: 'پیدا می‌کند چه چیزی ارزش گفتن دارد، با لحن شما می‌نویسد و منتظر «بله»ی شما می‌ماند.', cap: 'تازه‌ترین پست‌های موتور خودم:' },
        assistants: { line: 'از روی مطالب خودتان جواب می‌دهد و هر جا لازم باشد گفت‌وگو را به یک آدم می‌سپارد.', cap: 'این یکی واقعاً کار می‌کند. یک سؤال انتخاب کنید:' },
        visuals: { line: 'تصویر و ویدیوی کوتاهی که شبیه برند خودتان باشد، نه شبیه یک دموی آزمایشی.', cap: 'موتور این‌ها را برای پست‌های خودش ساخته است:' },
        'web-design': { line: 'سایت شرکتی و شخصی، صفحه‌ی فرود و فروشگاه؛ از طراحی تا راه‌اندازی.', cap: 'همین سایت، به دو زبان:' },
      },
      siteAlt: 'صفحه‌ی اول samori.tech به انگلیسی و فارسی',
    },
    news: { title: 'تازه‌ترین خبرهایی که تأیید کرده‌ام', text: 'موتور نوشته و من به تک‌تکشان «بله» گفته‌ام.', more: 'همه‌ی خبرها' },
    learn: { title: 'یاد گرفتن از سیستم‌هایی که هر روز کار می‌کنند.', text: 'آموزش قدم‌به‌قدم و قالب رایگان.', more: 'همه‌ی آموزش‌ها' },
    work: {
      title: 'چیزهایی که ساخته‌ام و امروز کار می‌کنند',
      engine: {
        name: 'موتور تولید محتوا', text: 'هر روز کانال تکنولوژی من را اداره می‌کند. سهم من یک کارت است و یک دکمه.',
        stages: ['پژوهش', 'ایده', 'نوشتن', 'بازبینی', 'تصویر', 'تأیید من', 'انتشار', 'یادگیری'], mine: 5,
        more: 'چطور ساخته شد', link: 'دیدن کانال',
      },
      site: { name: 'samori.tech', text: 'دو زبان، دستیاری که جواب می‌دهد، بدون تبلیغ و بدون کوکی. خبرها را هم موتور خودم، بعد از «بله»ی من، در آن می‌گذارد.', more: 'درباره‌ی همین سایت', alt: 'صفحه‌ی اول samori.tech روی گوشی' },
      also: 'ساخته‌های دیگری که کار می‌کنند', all: 'همه‌ی پروژه‌ها',
      lines: {
        'site-assistant': 'اینجا و در تلگرام به بازدیدکننده‌ها جواب می‌دهد و هر وقت لازم باشد آن‌ها را به من می‌سپارد.',
        'samori-planner': 'برنامه‌ریز فارسی آیفون خودم، با دستیار هوشمندی که دکمه‌ی برگرداندن دارد.',
        'voice-typer': 'یک دکمه را نگه دارید، فارسی حرف بزنید؛ متن در هر برنامه‌ی ویندوز تایپ می‌شود.',
      } as Record<string, string>,
    },
    process: { title: 'یک پروژه چطور پیش می‌رود' },
    faq: { title: 'هزینه، مالکیت و کنترل', ask: 'سؤال دیگری دارید؟ از دستیار سایت بپرسید', placeholder: 'مثلاً: با فروشگاه اینترنتی من هم کار می‌کند؟', send: 'بپرس' },
    writing: { title: 'یادداشت‌هایی از ساختن همین‌ها', more: 'همه‌ی نوشته‌ها' },
    channels: 'جایی که موتور منتشر می‌کند',
    contact: {
      clock: 'الان در نیویورک، جایی که من هستم، ساعت {time} است.', telegram: 'تلگرام', email: 'ایمیل',
    },
  },
} as const;

export const homeWords = (lang: Lang) => HOME[lang];
/** Takes the emoji and the *stars* off a heading that comes from the content files. */
export const bare = (s: string) => s.replace(/\*/g, '').replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+|[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/gu, '');
