import { catalog } from '../../lib/catalog';
import { allItems, rssResponse } from '../../lib/feeds.mjs';
export const GET = async () => rssResponse({
  title: 'FOSS Index: All tools', description: 'New listings and recorded releases across the FOSS Index.', path: '/feeds/all.xml',
  items: allItems((await catalog()).tools),
});
