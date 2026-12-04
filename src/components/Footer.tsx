import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';

export default function Footer({ id }: { id?: string }) {
  const { t, lang } = useLang();
  const isBn = lang === 'bn';

  return (
    <footer id={id} className="bg-white border-t border-brand-border py-16 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div className="space-y-5">
            <Link to="/" className="inline-block">
              <img src="/assets/brand/jotner-dokan-logo.png" alt="Jotner Dokan" className="h-12 w-auto object-contain" />
            </Link>
            <p className="text-sm text-brand-muted leading-relaxed max-w-xs">{t('footer_tagline')}</p>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-5">{t('footer_shop_head')}</h4>
            <ul className="space-y-3 text-sm font-medium text-brand-ink">
              <li><Link to="/shop" className="hover:text-brand-primary transition-colors">{isBn ? 'সব পণ্য' : 'All products'}</Link></li>
              <li><Link to="/cart" className="hover:text-brand-primary transition-colors">{isBn ? 'কার্ট' : 'Cart'}</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-brand-muted mb-5">{t('footer_community_head')}</h4>
            <ul className="space-y-3 text-sm font-medium text-brand-ink">
              <li><Link to="/stories" className="hover:text-brand-primary transition-colors">{t('nav_stories')}</Link></li>
              <li><Link to="/artisan-stories" className="hover:text-brand-primary transition-colors">{t('nav_artisans')}</Link></li>
              <li><Link to="/our-story" className="hover:text-brand-primary transition-colors">{t('nav_our_story')}</Link></li>
              <li><Link to="/why" className="hover:text-brand-primary transition-colors">{t('nav_why')}</Link></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-brand-border text-xs text-brand-muted">
          © 2026 Jotner Dokan
        </div>
      </div>
    </footer>
  );
}
