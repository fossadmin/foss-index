import { catalog } from '../../lib/catalog';
import artwork from '../../lib/listings-badge.svg?raw';

export async function GET() {
  const { tools } = await catalog();
  return new Response(artwork.replaceAll('__COUNT__', String(tools.length)), {
    headers: { 'Content-Type': 'image/svg+xml; charset=utf-8' },
  });
}
