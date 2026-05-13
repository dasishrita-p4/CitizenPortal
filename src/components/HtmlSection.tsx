import { sanitizeStaticHtml } from "../lib/sanitizeStaticHtml";

type Props = {
  markup: string;
};

/** Renders legacy HTML blobs with SPA-safe asset/link paths */
export function HtmlSection({ markup }: Props) {
  return (
    <div
      className="html-legacy-root relative z-10"
      dangerouslySetInnerHTML={{ __html: sanitizeStaticHtml(markup) }}
    />
  );
}
