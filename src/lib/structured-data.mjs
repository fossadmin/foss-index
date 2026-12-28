// schema.org data for a tool page, built only from facts the listing already shows.
const spdx = /^[A-Za-z0-9.+-]+$/;

export function toolStructuredData({ data, url, support }) {
  const os = data.category === 'Operating systems';
  const ld = {
    '@context': 'https://schema.org',
    '@type': data.repository ? [os ? 'OperatingSystem' : 'SoftwareApplication', 'SoftwareSourceCode'] : os ? 'OperatingSystem' : 'SoftwareApplication',
    name: data.title,
    description: data.description,
    url,
    applicationCategory: data.category,
  };
  // "Per-package licenses" and similar notes are not a license, so they are left out.
  const ids = String(data.license ?? '').split(/ (?:\/|OR|AND) /).filter((id) => spdx.test(id));
  const licenses = ids.map((id) => `https://spdx.org/licenses/${id}.html`);
  if (licenses.length) ld.license = licenses.length === 1 ? licenses[0] : licenses;
  const rows = [...(support?.platforms ?? []), ...(support?.server?.platforms ?? []), ...(support?.clients ?? [])];
  const platforms = [...new Set(rows.map((p) => p.name))];
  if (platforms.length) ld.operatingSystem = platforms.join(', ');
  if (data.repository) ld.codeRepository = data.repository;
  return ld;
}

// Safe to place inside a <script> element.
export const jsonForScript = (value) => JSON.stringify(value).replace(/</g, '\\u003c');
