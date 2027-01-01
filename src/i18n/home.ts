// Words of the home page (written for design 6; views/Home.astro uses part of them with its own labels).
// The headline, the short intro, the three questions and the closing call come from src/content/pages/en/home.md;
// the four steps come from services.md. Everything shown here is real: the two posts are posts 36 and 50 of
// t.me/tech_pulse_fa (the English texts are translations), with their real sources and times.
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
        'web-design': { line: 'Company and personal sites, landing pages and shops, from the design to the launch.', cap: 'This site, on a computer and on a phone:' },
      },
      siteAlt: 'The first screen of samori.tech on a computer', phoneAlt: 'The same page on a phone',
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
      site: { name: 'samori.tech', text: 'An assistant that answers, a page for every story, no ads and no cookies. My engine files the news by itself, after my yes.', more: 'About this site', alt: 'The first screen of samori.tech on a phone' },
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
} as const;

export const homeWords = (lang: Lang) => HOME[lang];
/** Takes the emoji and the *stars* off a heading that comes from the content files. */
export const bare = (s: string) => s.replace(/\*/g, '').replace(/^[\p{Extended_Pictographic}\uFE0F\u200D\s]+|[\p{Extended_Pictographic}\uFE0F\u200D\s]+$/gu, '');
