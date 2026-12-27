import { catalog } from '../../lib/catalog';
import { listingItems, rssResponse } from '../../lib/feeds.mjs';
export const GET = async () => rssResponse({
  title: 'FOSS Index: Recently added', description: 'New listings only.', path: '/feeds/new.xml', page: '/recent/',
  items: listingItems((await catalog()).tools),
});
