import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { getFeaturedProducts } from '../services/productService';
import ProductCard from '../components/ProductCard';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../lib/i18n';
import { DEMO_ARTISANS, IMPACT_PLACEHOLDERS } from '../lib/demoContent';
import DemoBadge from '../components/DemoBadge';

export default function Home({ id }: { id?: string }) {
  const { t, lang } = useLang();
  const isBn = lang === 'bn';
  const [featuredProducts, setFeaturedProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      const products = await getFeaturedProducts(5);
      setFeaturedProducts(products);
      setLoading(false);
    }
    load();
  }, []);

  return (
    <div id={id} className="bg-white min-h-screen">
      {/* Hero: empowerment first, products right below */}
      <section className="relative overflow-hidden bg-brand-bg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24 grid md:grid-cols-2 items-center gap-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="space-y-7"
          >
            <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-brand-border rounded-full text-xs font-bold text-brand-primary">
              <span className="w-1.5 h-1.5 rounded-full bg-brand-accent" aria-hidden />
              {t('hero_badge')}
            </span>

            <h1 className="text-5xl lg:text-7xl font-bold text-brand-ink leading-[1.15]">
              {t('hero_title_1')}
              <br />
              <span className="text-brand-primary">{t('hero_title_2')}</span>
            </h1>

            <p className="text-lg text-brand-muted max-w-md leading-relaxed">
              {t('hero_body')}
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/shop" className="inline-flex items-center px-8 py-3.5 rounded-full bg-brand-primary text-white text-sm font-bold hover:bg-brand-primary/90 transition-colors">
                {t('hero_cta_shop')}
              </Link>
              <Link to="/artisan-stories" className="inline-flex items-center px-8 py-3.5 rounded-full border border-brand-ink/20 text-brand-ink text-sm font-bold hover:border-brand-primary hover:text-brand-primary transition-colors">
                {t('hero_cta_story')}
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9 }}
            className="relative flex justify-center"
          >
            <div className="aspect-[4/5] w-full max-w-md rounded-[28px] overflow-hidden shadow-xl relative">
              <img
                src="/assets/products/botanical-tote.jpg"
                alt={isBn ? 'যত্নের দোকানের বোটানিকাল ক্যানভাস টোট' : 'Jotner Dokan botanical canvas tote'}
                className="w-full h-full object-cover"
              />
            </div>
            <span className="absolute -bottom-4 -left-4 w-24 h-24 rounded-full bg-brand-accent/30 -z-10" aria-hidden />
          </motion.div>
        </div>
      </section>

      {/* Product line */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12 gap-6">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-brand-ink mb-2">
                {isBn ? 'আমাদের পণ্য' : 'Our product line'}
              </h2>
              <p className="text-brand-muted">
                {isBn
                  ? 'হোম ডেকোর, দৈনন্দিন ব্যবহারের পণ্য ও উপহারযোগ্য শিল্পকর্ম।'
                  : 'Home décor, everyday goods and giftable art, made through inclusive work.'}
              </p>
            </div>
            <Link to="/shop" className="hidden sm:flex text-sm font-bold text-brand-primary hover:underline items-center gap-2 whitespace-nowrap">
              {isBn ? 'সব পণ্য দেখুন' : 'Browse all'} <ArrowRight size={16} />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="animate-pulse bg-brand-bg h-80 rounded-2xl"></div>
              ))}
            </div>
          ) : featuredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-8">
              {featuredProducts.map(product => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 text-brand-muted border-2 border-dashed border-brand-border rounded-3xl">
              {isBn ? 'এখনো কোনো পণ্য নেই। শীঘ্রই আবার দেখুন।' : 'No products yet. Please check back soon.'}
            </div>
          )}
        </div>
      </section>

      {/* Impact placeholders: no figures until sourced */}
      <section className="py-24 bg-brand-ink text-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-6"><DemoBadge /></div>
          <h2 className="text-3xl md:text-5xl font-bold mb-14">
            {isBn ? 'এক নজরে আমাদের কাজ' : 'Our work at a glance'}
          </h2>
          <div className="grid md:grid-cols-3 gap-10">
            {IMPACT_PLACEHOLDERS.map(item => (
              <div key={item.label}>
                <p className="text-4xl font-bold text-brand-accent">—</p>
                <p className="text-xs font-bold uppercase tracking-widest text-white/70 mt-2">{item.label}</p>
                <p className="text-[11px] text-white/40 mt-1">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Artisan spotlight (sample) */}
      <section className="py-24 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-10 gap-4">
            <div className="space-y-3">
              <DemoBadge />
              <h2 className="text-3xl font-bold text-brand-ink">{isBn ? 'শিল্পীদের সাথে পরিচিত হন' : 'Meet the artisans'}</h2>
            </div>
            <Link to="/artisan-stories" className="text-sm font-bold text-brand-primary hover:underline whitespace-nowrap">
              {isBn ? 'সব গল্প' : 'All stories'}
            </Link>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {DEMO_ARTISANS.map(a => (
              <div key={a.id} className="flex gap-6 items-center bg-brand-bg rounded-3xl p-6 border border-brand-border">
                <img src={a.avatarUrl} alt="" className="w-24 h-24 rounded-2xl object-cover" />
                <div>
                  <h3 className="font-bold text-brand-ink">{a.name}</h3>
                  <p className="text-sm text-brand-muted mt-1">{a.bio}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing call to action: the single place the full mission is explained */}
      <section className="py-20 bg-brand-bg">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-2xl md:text-3xl font-bold text-brand-ink">
            {isBn ? 'আমাদের উদ্যোগ সম্পর্কে আরও জানুন' : 'Learn more about our social enterprise'}
          </h2>
          <Link to="/why" className="inline-flex items-center px-8 py-3.5 rounded-full border border-brand-ink/20 text-brand-ink text-sm font-bold hover:border-brand-primary hover:text-brand-primary transition-colors">
            {t('nav_why')}
          </Link>
        </div>
      </section>
    </div>
  );
}
