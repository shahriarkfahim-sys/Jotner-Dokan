import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { Product } from '../types';
import { getFeaturedProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import BrandMark from '../components/BrandMark';
import DemoBadge from '../components/DemoBadge';
import { DEMO_ARTISANS } from '../lib/demoContent';
import { useLang } from '../lib/i18n';
import Reveal from '../components/Reveal';

export default function Home({ id }: { id?: string }) {
  const { c, lang } = useLang();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFeaturedProducts(5)
      .then(setProducts)
      .finally(() => setLoading(false));
  }, []);

  return (
    <div id={id} className="bg-brand-surface">
      {/* 1 — Hero: the craft and its provenance. */}
      <section className="bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid md:grid-cols-2 items-center gap-12 lg:gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="space-y-7">
            <p className="flex items-center gap-3 text-xs font-bold tracking-[0.18em] uppercase text-brand-primary">
              <BrandMark size={30} spin="hover" />
              {c.hero.eyebrow}
            </p>

            <h1 className="text-[2.6rem] leading-[1.15] lg:text-6xl lg:leading-[1.1] font-bold text-brand-ink">
              {c.hero.titleA}
              <br />
              <span className="text-brand-primary">{c.hero.titleB}</span>
            </h1>

            <p className="text-lg text-brand-muted leading-relaxed max-w-md">{c.hero.body}</p>

            <div className="flex flex-wrap gap-3">
              <Link to="/shop" className="btn-olive px-8 py-3.5">{c.hero.ctaShop}</Link>
              <Link to="/makers" className="btn-outline px-8 py-3.5">{c.hero.ctaMakers}</Link>
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7, delay: 0.1 }} className="relative">
            <div className="aspect-4/5 w-full max-w-md mx-auto rounded-3xl overflow-hidden bg-brand-sand">
              <img
                src="/assets/products/owl-shora.jpg"
                alt={c.hero.eyebrow}
                className="w-full h-full object-cover"
                width={800}
                height={1000}
              />
            </div>
            <span aria-hidden="true" className="absolute -z-10 -bottom-6 -left-2 w-32 h-32 rounded-full bg-brand-accent/15" />
          </motion.div>
        </div>
      </section>

      {/* 2 — The goods, straight after the hero. */}
      <section className="py-20 lg:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-between items-end gap-4 mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl mb-2">{c.products.heading}</h2>
              <p className="text-brand-muted">{c.products.sub}</p>
            </div>
            <Link to="/shop" className="inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:underline">
              {c.products.browse} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
              {[1, 2, 3, 4, 5].map(i => <div key={i} className="animate-pulse bg-brand-bg h-80 rounded-2xl" />)}
            </div>
          ) : (
            <div className="grid grid-cols-2 lg:grid-cols-5 gap-6 lg:gap-8">
              {products.map(p => <ProductCard key={p.id} product={p} />)}
            </div>
          )}
        </div>
      </section>

      {/* 3 — What "made well" means here. */}
      <section className="py-20 lg:py-24 bg-brand-bg">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 grid md:grid-cols-3 gap-8">
          {c.pillars.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.07}>
              <span aria-hidden="true" className="block w-9 h-[3px] rounded-full bg-brand-accent mb-5" />
              <h3 className="text-xl mb-2.5">{p.title}</h3>
              <p className="text-brand-muted leading-relaxed">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4 — Said once, plainly, and never on a buy button. */}
      <section className="py-24 bg-brand-ink text-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <BrandMark size={64} spin="hover" className="mx-auto mb-8" />
            <h2 className="text-2xl md:text-4xl text-white mb-6 leading-snug">{c.provenance.heading}</h2>
            <p className="text-lg text-white/75 leading-relaxed">{c.provenance.body}</p>
          </Reveal>
        </div>
      </section>

      {/* 5 — The people. */}
      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div className="space-y-3">
              <DemoBadge />
              <h2 className="text-3xl">{c.makersTeaser.heading}</h2>
            </div>
            <Link to="/makers" className="inline-flex items-center gap-2 text-sm font-bold text-brand-primary hover:underline">
              {c.makersTeaser.link} <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {DEMO_ARTISANS.map((a, i) => (
              <Reveal as="article" key={a.id} delay={i * 0.07} className="flex gap-5 items-center bg-brand-bg rounded-2xl p-5 border border-brand-border">
                <img src={a.avatarUrl} alt="" className="w-20 h-20 rounded-xl object-cover shrink-0" width={160} height={160} />
                <div>
                  <h3 className="text-base">{a.name[lang]}</h3>
                  <p className="text-sm text-brand-muted mt-1 leading-relaxed">{a.bio[lang]}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6 — Context. Every figure shows where it came from. */}
      <section className="py-20 lg:py-24 bg-brand-bg border-t border-brand-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl md:text-3xl mb-12">{c.figures.heading}</h2>
          <dl className="grid md:grid-cols-3 gap-10">
            {c.figures.items.map(f => (
              <div key={f.label}>
                <dt className="text-4xl font-bold text-brand-primary mb-2">{f.value}</dt>
                <dd className="text-brand-ink leading-snug">{f.label}</dd>
                <dd className="text-xs text-brand-muted mt-2.5">{f.source}</dd>
              </div>
            ))}
          </dl>
          <Link to="/why" className="btn-outline mt-12">{c.nav.why}</Link>
        </div>
      </section>
    </div>
  );
}
