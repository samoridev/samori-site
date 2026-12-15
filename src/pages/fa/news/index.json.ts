// /fa/news/index.json: every story in one small list (title, one line, address, date, topics),
// for the search and the topic chips of the news page (src/components/JournalTools.astro). Built with the site.
import { newsIndex } from '@/lib/news-index';

export const GET = () => newsIndex('fa');
