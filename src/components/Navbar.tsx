import { Link, NavLink } from 'react-router-dom';
import { ShoppingCart, Heart, Menu, X, Languages } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { useLang } from '../lib/i18n';
import BrandMark from './BrandMark';

export default function Navbar({ id }: { id?: string }) {
  const { user } = useAuth();
  const { itemCount } = useCart();
  const { c, lang, setLang } = useLang();
  const [open, setOpen] = useState(false);

  // One entry per destination. "Our story" used to appear twice.
  const tabs = [
    { to: '/shop', label: c.nav.shop },
    { to: '/makers', label: c.nav.makers },
    { to: '/our-story', label: c.nav.story },
    { to: '/why', label: c.nav.why },
  ];

  const toggleLang = () => setLang(lang === 'bn' ? 'en' : 'bn');

  return (
    <nav id={id} className="sticky top-0 z-50 bg-brand-surface/95 backdrop-blur border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-3 gap-4">
          <Link to="/" className="flex items-center gap-2.5 shrink-0" aria-label="Jotner Dokan">
            <BrandMark size={38} spin="hover" />
            <img src="/assets/brand/jotner-dokan-logo.png" alt="Jotner Dokan" className="h-9 w-auto object-contain" />
          </Link>

          <div className="hidden lg:flex items-center gap-8">
            {tabs.map(tab => (
              <NavLink
                key={tab.to}
                to={tab.to}
                className={({ isActive }) =>
                  `text-sm transition-colors ${isActive ? 'text-brand-primary font-bold' : 'text-brand-muted hover:text-brand-primary font-medium'}`
                }
              >
                {tab.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            {user && (
              <Link to="/admin" className="text-xs font-bold text-brand-primary bg-brand-primary/10 px-3 py-1.5 rounded-lg">Admin</Link>
            )}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={c.a11y.langSwitch}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-ink border border-brand-border rounded-full px-3 py-1.5 hover:border-brand-primary transition-colors"
            >
              <Languages size={14} strokeWidth={1.75} aria-hidden="true" />
              {c.nav.toggle}
            </button>
            <Link to="/wishlist" className="p-1 text-brand-muted hover:text-brand-primary transition-colors" aria-label="Wishlist">
              <Heart size={20} strokeWidth={1.5} aria-hidden="true" />
            </Link>
            <Link to="/cart" className="relative p-1 text-brand-muted hover:text-brand-primary transition-colors" aria-label={`${c.footer.cart} (${itemCount})`}>
              <ShoppingCart size={20} strokeWidth={1.5} aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 rounded-full bg-brand-accent text-white text-[10px] font-bold flex items-center justify-center">
                  {itemCount}
                </span>
              )}
            </Link>
            {user ? (
              <Link to="/profile" aria-label="Profile">
                {user.photoURL ? (
                  <img src={user.photoURL} alt="" className="w-8 h-8 rounded-full border border-brand-border" referrerPolicy="no-referrer" />
                ) : (
                  <span className="w-8 h-8 rounded-full bg-brand-primary/10 border border-brand-border flex items-center justify-center text-brand-primary font-bold text-xs">
                    {user.displayName ? user.displayName.charAt(0).toUpperCase() : 'U'}
                  </span>
                )}
              </Link>
            ) : (
              <Link to="/profile" className="btn-olive px-5 py-2 text-xs">{c.nav.signIn}</Link>
            )}
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button type="button" onClick={toggleLang} aria-label={c.a11y.langSwitch} className="text-xs font-bold text-brand-ink border border-brand-border rounded-full px-2.5 py-1.5">
              {c.nav.toggle}
            </button>
            <Link to="/cart" className="relative p-1.5 text-brand-ink" aria-label={`${c.footer.cart} (${itemCount})`}>
              <ShoppingCart size={21} aria-hidden="true" />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-4 h-4 px-1 rounded-full bg-brand-accent text-white text-[10px] font-bold flex items-center justify-center">{itemCount}</span>
              )}
            </Link>
            <button
              id="mobile-menu-btn"
              type="button"
              onClick={() => setOpen(!open)}
              className="p-1.5 text-brand-ink"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Menu"
            >
              {open ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-brand-surface border-b border-brand-border overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1">
              {tabs.map(tab => (
                <Link key={tab.to} to={tab.to} onClick={() => setOpen(false)} className="block py-2.5 text-lg font-medium text-brand-ink">
                  {tab.label}
                </Link>
              ))}
              <div className="flex gap-5 pt-3 text-sm font-medium text-brand-muted border-t border-brand-border mt-2">
                <Link to="/wishlist" onClick={() => setOpen(false)} className="py-2">Wishlist</Link>
                <Link to="/profile" onClick={() => setOpen(false)} className="py-2">{c.nav.signIn}</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
