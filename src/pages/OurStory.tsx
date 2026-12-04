import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../lib/i18n';
import BrandMark from '../components/BrandMark';

const gallery = [
  { src: '/assets/products/botanical-tote.jpg', bn: 'বোটানিক্যাল ক্যানভাস টোট', en: 'Botanical canvas tote', cls: 'col-span-2 row-span-2' },
  { src: '/assets/products/flower-mug.jpg', bn: 'ফুল আঁকা মগ', en: 'Hand-painted flower mug', cls: '' },
  { src: '/assets/products/owl-shora.jpg', bn: 'পেঁচা আঁকা শোড়া', en: 'Owl sora canvas', cls: '' },
];

export default function OurStory({ id }: { id?: string }) {
  const { c, lang } = useLang();

  return (
    <div id={id} className="bg-brand-surface">
      <section className="bg-brand-bg py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <motion.div initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55 }}>
            <BrandMark size={44} spin="hover" className="mb-6" />
            <h1 className="text-4xl md:text-5xl leading-tight mb-5">{c.storyPage.title}</h1>
            <p className="text-lg text-brand-muted leading-relaxed prose-measure">{c.storyPage.lead}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="grid auto-rows-[120px] grid-cols-3 gap-3 md:auto-rows-[150px]"
          >
            {gallery.map(img => (
              <div key={img.src} className={`overflow-hidden rounded-2xl bg-brand-sand ${img.cls}`}>
                <img src={img.src} alt={lang === 'bn' ? img.bn : img.en} className="h-full w-full object-cover" loading="lazy" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {c.storyPage.sections.map((s, i) => (
        <section key={s.h} className={i % 2 === 1 ? 'bg-brand-bg py-16 lg:py-20' : 'py-16 lg:py-20'}>
          <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
            <h2 className="text-2xl md:text-3xl mb-6">{s.h}</h2>
            <div className="space-y-5 text-lg leading-relaxed text-brand-muted">
              {s.p.map((para, k) => <p key={k}>{para}</p>)}
            </div>
          </div>
        </section>
      ))}

      {/* Oyshee's mother, quoted from Jotner Dokan's own pitch deck.
          CONSENT: confirm the family agreed to this appearing on a public
          website, not only in an investor deck, before this goes live. */}
      <section className="bg-brand-ink text-white py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-brand-accent-soft mb-6">{c.storyPage.quoteLabel}</p>
          <blockquote className="text-2xl md:text-3xl leading-snug text-white">“{c.storyPage.quote}”</blockquote>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 flex flex-wrap gap-3">
          <Link to="/shop" className="btn-olive gap-2">{c.storyPage.ctaShop} <ArrowRight size={16} aria-hidden="true" /></Link>
          <Link to="/makers" className="btn-outline">{c.storyPage.ctaMakers}</Link>
        </div>
      </section>
    </div>
  );
}
