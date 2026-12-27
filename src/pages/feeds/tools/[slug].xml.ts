import type { APIContext } from 'astro';
import { catalog } from '../../../lib/catalog';
import { releaseItems, rssResponse, toolFeedPath } from '../../../lib/feeds.mjs';
export async function getStaticPaths() {
  return (await catalog()).tools.map(tool => {
    if (!toolFeedPath(tool.id)) throw new Error(`Unexpected tool ID for feed: ${tool.id}`);
    return { params: { slug: tool.id.slice('tools/'.length) }, props: { tool } };
  });
}
export const GET = ({ props }: APIContext) => rssResponse({
  title: `FOSS Index: ${props.tool.data.title}`, description: 'Release snapshots recorded by the FOSS Index.',
  path: toolFeedPath(props.tool.id), page: props.tool.href, items: releaseItems(props.tool),
});
