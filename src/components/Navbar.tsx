import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Heart, Menu, X, Globe } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useLang } from '../lib/i18n';

const tabBase = 'text-sm font-medium transition-colors';
const tabIdle = 'text-brand-muted hover:text-brand-primary';
const tabActive = 'text-brand-primary font-bold';

export default function Navbar({ id }: { id?: string }) {
  const { user } = useAuth();
  const { t, lang, setLang } = useLang();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const tabs = [
    { to: '/shop', label: t('nav_shop') },
    { to: '/stories', label: t('nav_stories') },
    { to: '/artisan-stories', label: t('nav_artisans') },
    { to: '/our-story', label: t('nav_our_story') },
    { to: '/why', label: t('nav_why') },
  ];

  const toggleLang = () => setLang(lang === 'bn' ? 'en' : 'bn');

  return (
    <nav id={id} className="sticky top-0 z-50 bg-white border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center gap-2">
            <img src="/assets/brand/jotner-dokan-logo.png" alt="Jotner Dokan" className="h-10 w-auto object-contain" />
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-7">
            {tabs.map(tab => (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) => `${tabBase} ${isActive ? tabActive : tabIdle}`}
              >
                {tab.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {user && (
              <Link to="/admin" className="text-sm font-bold text-brand-primary bg-brand-primary/10 px-3 py-1 rounded-lg">Admin</Link>
            )}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === 'bn' ? 'Switch to English' : 'বাংলায় পরিবর্তন করুন'}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-ink border border-brand-border rounded-full px-3 py-1.5 hover:border-brand-primary transition-colors"
            >
              <Globe size={14} strokeWidth={1.75} />
              {t('lang_toggle')}
            </button>
            <Link to="/wishlist" className="relative p-1 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Wishlist">
              <Heart size={20} strokeWidth={1.5} />
            </Link>
            <Link to="/cart" className="p-1 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Cart">
              <ShoppingCart size={20} strokeWidth={1.5} />
            </Link>
            {user ? (
              <Link to="/profile" className="flex items-center">
                {user.photoURL ? (
                  <img src={user.photoURL} alt={user.displayName || 'User'} className="w-8 h-8 rounded-full border border-brand-border" referrerPolicy="no-referrer" />
                ) : (
                  <div className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-border flex items-center justify-center text-brand-primary font-bold text-xs">
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
                  </div>
                )}
              </Link>
            ) : (
              <Link to="/profile" className="inline-flex items-center px-4 py-2 rounded-full bg-brand-primary text-white text-xs font-bold hover:bg-brand-primary/90 transition-colors">
                {t('nav_sign_in')}
              </Link>
            )}
          </div>

          {/* Mobile controls */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              type="button"
              onClick={toggleLang}
              className="text-xs font-bold text-brand-ink border border-brand-border rounded-full px-2.5 py-1"
            >
              {t('lang_toggle')}
            </button>
            <Link to="/cart" className="p-1 text-brand-ink" aria-label="Cart">
              <ShoppingCart size={22} />
            </Link>
            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-1 text-brand-ink"
              aria-expanded={isMenuOpen}
              aria-label="Menu"
            >
              {isMenuOpen ? <X size={26} /> : <Menu size={26} />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-b border-brand-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-4">
              {tabs.map(tab => (
                <Link
                  key={tab.to}
                  to={tab.to}
                  onClick={() => setIsMenuOpen(false)}
                  className="block text-lg font-medium text-brand-ink"
                >
                  {tab.label}
                </Link>
              ))}
              <div className="flex gap-4 pt-2 text-sm font-medium text-brand-muted">
                <Link to="/wishlist" onClick={() => setIsMenuOpen(false)}>Wishlist</Link>
                <Link to="/profile" onClick={() => setIsMenuOpen(false)}>{t('nav_sign_in')}</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
