import { test } from 'node:test';
import assert from 'node:assert/strict';
import { allItems, listingItems, releaseItems, rssResponse, savedOpml, toolFeedPath } from '../src/lib/feeds.mjs';

const first = { id: 'tools/foo', href: '/tools/foo/', data: { title: 'Foo & Co', description: 'A <tool>', added: new Date('2026-12-06') } };
const second = { id: 'tools/bar', href: '/tools/bar/', data: { title: 'Bar', description: 'A quote: "x"', added: new Date('2026-12-07') } };

test('new-listing items are newest first with stable IDs and valid RSS XML escaping', async () => {
  const items = listingItems([first, second]);
  assert.deepEqual(items.map(row=>row.id), ['fossindex:listing:tools/bar', 'fossindex:listing:tools/foo']);
  const response = rssResponse({ title:'New', description:'One & two', path:'/feeds/new.xml', items });
  assert.match(response.headers.get('Content-Type'), /^application\/rss\+xml/);
  const xml = await response.text();
  assert.match(xml, /https:\/\/fossindex\.org\/feeds\/new\.xml/);
  assert.match(xml, /Foo &amp; Co/);
  assert.match(xml, /A &lt;tool&gt;/);
  assert.match(xml, /isPermaLink="false"/);
  assert.equal(listingItems([{ ...first, data: {...first.data, added:'bad'}}]).length, 0);
});

test('a release needs an upstream URL and a known release date; no synthetic items', () => {
  assert.deepEqual(releaseItems(first), []);
  assert.deepEqual(releaseItems({...first,release:{version:'v1',url:'https://upstream.example/release'}}), []);
  assert.deepEqual(releaseItems({...first,release:{version:'v1',date:'2026-12-08',url:'file:///not-an-upstream-release'}}), []);
  const rows = releaseItems({...first,release:{version:'v1',date:'2026-12-08',url:'https://upstream.example/release'}});
  assert.equal(rows[0].id, 'fossindex:release:tools/foo:v1');
  assert.equal(rows[0].link, 'https://upstream.example/release');
  assert.equal(toolFeedPath('tools/foo/../bar'), null);
});

test('OPML only includes known saved subscriptions, without a combined URL or new listings by default', () => {
  const choices = [{id:'tools/foo',title:'Foo & "Co"'}, {id:'tools/bar',title:'Bar'}];
  const out = savedOpml(['tools/foo','tools/foo','tools/unknown'], choices);
  assert.equal(out.count, 1);
  assert.match(out.text, /title="Foo &amp; &quot;Co&quot;"/);
  assert.match(out.text, /xmlUrl="https:\/\/fossindex\.org\/feeds\/tools\/foo\.xml"/);
  assert.doesNotMatch(out.text, /unknown|bar|new\.xml|xmlUrl="[^\"]*[?]/);
  assert.equal(savedOpml([],choices).count, 0);
  assert.equal(savedOpml(['tools/foo'],choices,true).count, 2);
  assert.match(savedOpml([],choices,true).text, /\/feeds\/new\.xml/);
});

test('the all feed mixes new listings and recorded releases, newest first', () => {
  const released = { ...first, release: { version:'v1', date:'2026-12-09', url:'https://upstream.example/release' } };
  assert.deepEqual(allItems([released, second]).map(row => row.id),
    ['fossindex:release:tools/foo:v1', 'fossindex:listing:tools/bar', 'fossindex:listing:tools/foo']);
});
