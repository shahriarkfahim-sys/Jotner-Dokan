import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import BrandMark from './BrandMark';

export default function Footer({ id }: { id?: string }) {
  const { c } = useLang();

  return (
    <footer id={id} className="bg-brand-surface border-t border-brand-border py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-5">
            <Link to="/" className="flex items-center gap-2.5" aria-label="Jotner Dokan">
              <BrandMark size={34} spin="hover" />
              <img src="/assets/brand/jotner-dokan-logo.png" alt="Jotner Dokan" className="h-10 w-auto object-contain" />
            </Link>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">{c.footer.tagline}</p>
          </div>

          <nav aria-label={c.footer.shop}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-5">{c.footer.shop}</h2>
            <ul className="space-y-3 text-sm font-medium text-brand-ink">
              <li><Link to="/shop" className="hover:text-brand-primary transition-colors">{c.footer.allProducts}</Link></li>
              <li><Link to="/cart" className="hover:text-brand-primary transition-colors">{c.footer.cart}</Link></li>
            </ul>
          </nav>

          <nav aria-label={c.footer.community}>
            <h2 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-5">{c.footer.community}</h2>
            <ul className="space-y-3 text-sm font-medium text-brand-ink">
              <li><Link to="/makers" className="hover:text-brand-primary transition-colors">{c.nav.makers}</Link></li>
              <li><Link to="/our-story" className="hover:text-brand-primary transition-colors">{c.nav.story}</Link></li>
              <li><Link to="/why" className="hover:text-brand-primary transition-colors">{c.nav.why}</Link></li>
            </ul>
          </nav>
        </div>

        <p className="pt-8 border-t border-brand-border text-xs text-brand-muted">© 2026 Jotner Dokan</p>
      </div>
    </footer>
  );
}
