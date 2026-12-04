import { useLang } from '../lib/i18n';

/** First tab stop on the page, for keyboard and screen reader users. */
export default function SkipLink() {
  const { c } = useLang();
  return <a href="#main" className="skip-link">{c.a11y.skip}</a>;
}
