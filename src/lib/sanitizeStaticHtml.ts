/**
 * Rewrite asset paths and static .html links for Vite SPA (public/, react-router).
 */
export function sanitizeStaticHtml(html: string): string {
  let out = html;
  const pairs: Array<[string, string]> = [
    ['href="assets/', 'href="/assets/'],
    ['src="assets/', 'src="/assets/'],
    ["url(assets/", "url(/assets/"],
    ['href="index.html#', 'href="/#'],
    ['href="index.html"', 'href="/"'],
    ['href="login.html"', 'href="/login"'],
    ['href="portfolio-details.html"', 'href="/portfolio-details"'],
    ['href="service-details.html"', 'href="/service-details"'],
    ['href="starter-page.html"', 'href="/starter-page"'],
    [`action="forms/`, `action="/forms/`],
  ];
  for (const [from, to] of pairs) {
    out = out.split(from).join(to);
  }
  return out;
}
