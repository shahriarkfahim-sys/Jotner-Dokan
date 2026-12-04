import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { db } from '../lib/firebase';
import { ArtisanProfile, CartItem } from '../types';
import { useLang } from '../lib/i18n';
import { DEMO_ARTISANS, isSeededFixture } from '../lib/demoContent';
import DemoBadge from './DemoBadge';
import BrandMark from './BrandMark';

type Maker = { id: string; name: string; craft?: string; story: string; avatarUrl?: string };

/**
 * Shown on the cart: who made what is in the basket.
 *
 * It sits below the items, not beside the checkout button. The maker is
 * context for a decision already made — not a lever to close the sale.
 */
export default function OrderMakers({ items }: { items: CartItem[] }) {
  const { c, lang } = useLang();
  const reduce = useReducedMotion();
  const [makers, setMakers] = useState<Maker[] | null>(null);

  const ids = Array.from(new Set(items.map(i => i.artisanId).filter(Boolean)));
  const key = ids.join(',');

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const found: Maker[] = [];
      for (const id of ids) {
        if (id === 'jotner_collective') continue;
        try {
          const snap = await getDoc(doc(db, 'artisans', id));
          if (snap.exists()) {
            const a = { id: snap.id, ...snap.data() } as ArtisanProfile;
            if (isSeededFixture(a.name)) continue;
            found.push({ id: a.id, name: a.name, craft: a.specialties?.join(' · '), story: a.bio || a.story, avatarUrl: a.avatarUrl });
          }
        } catch {
          /* offline or rules — fall through to the sample card */
        }
      }
      if (!cancelled) setMakers(found);
    }

    load();
    return () => { cancelled = true; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  if (makers === null) return null;

  const usingDemo = makers.length === 0;
  const list: Maker[] = usingDemo
    ? DEMO_ARTISANS.slice(0, 1).map(a => ({
        id: a.id,
        name: a.name[lang],
        craft: a.craft[lang],
        story: a.story[lang],
        avatarUrl: a.avatarUrl,
      }))
    : makers;

  return (
    <motion.section
      initial={reduce ? false : { opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: 0.1 }}
      aria-labelledby="order-makers-heading"
      className="mt-12 rounded-3xl bg-brand-bg border border-brand-border overflow-hidden"
    >
      <div className="flex items-start gap-4 p-7 pb-4">
        <BrandMark size={40} spin="hover" className="shrink-0 mt-0.5" />
        <div>
          <h2 id="order-makers-heading" className="text-xl">{c.cart.makerHeading}</h2>
          <p className="text-sm text-brand-muted mt-1">{c.cart.makerBody}</p>
        </div>
      </div>

      {usingDemo && <div className="px-7 pb-2"><DemoBadge /></div>}

      <div className="px-7 pb-7 pt-3 grid gap-4 sm:grid-cols-2">
        {list.map((m, i) => (
          <motion.article
            key={m.id}
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 + i * 0.1 }}
            className="bg-brand-surface rounded-2xl border border-brand-border p-5 flex gap-4"
          >
            {m.avatarUrl && (
              <img src={m.avatarUrl} alt="" className="w-16 h-16 rounded-xl object-cover shrink-0" loading="lazy" />
            )}
            <div className="min-w-0">
              <h3 className="text-base leading-tight">{m.name}</h3>
              {m.craft && <p className="text-xs font-bold uppercase tracking-widest text-brand-accent mt-1">{m.craft}</p>}
              <p className="text-sm text-brand-muted leading-relaxed mt-2">{m.story}</p>
            </div>
          </motion.article>
        ))}
      </div>

      <Link
        to="/makers"
        className="flex items-center gap-2 px-7 py-4 border-t border-brand-border text-sm font-bold text-brand-primary hover:bg-brand-surface transition-colors"
      >
        {c.cart.readMore} <ArrowRight size={15} aria-hidden="true" />
      </Link>
    </motion.section>
  );
}
