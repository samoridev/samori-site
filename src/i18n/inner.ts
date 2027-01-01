// Words of the inner pages of design 6 Page headings, intros, steps and questions come from
// src/content/pages/en/*.md; menu, form and chat words are in ui.ts; the home page has its own file (home.ts).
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
} as const;

export const innerWords = (lang: Lang) => INNER[lang];
