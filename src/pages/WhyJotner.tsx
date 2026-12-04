import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';

const pillars = [
  {
    bn: { title: 'স্বীকৃত দক্ষতা', body: 'প্রতিটি পণ্য শিল্পীর হাতের কাজ। আমাদের লক্ষ্য তাঁদের দক্ষতাকে বাজারের মূল্য দেওয়া, দয়ার জায়গায় নয়।' },
    en: { title: 'Skill, valued fairly', body: 'Every product is the work of an artisan. Our aim is to price their skill as craft, not as charity.' },
  },
  {
    bn: { title: 'টেকসই আয়', body: 'আমাদের লক্ষ্য প্রতিটি অর্ডার যেন শিল্পীর নিয়মিত আয়ের অংশ হয়, এককালীন সহায়তা নয়।' },
    en: { title: 'Income that lasts', body: 'We aim for each order to be part of a maker’s regular income, not a one-time gesture.' },
  },
  {
    bn: { title: 'মূলধারায় প্রবেশ', body: 'আমরা চাই পণ্য এমন মানের হোক যাতে তা যেকোনো ঘরে স্থান পায়, বিশেষ ছাড়ের কারণে নয়।' },
    en: { title: 'Into the mainstream', body: 'We aim to hold products to a standard that earns a place in any home, not a discount.' },
  },
];

export default function WhyJotner({ id }: { id?: string }) {
  const { lang, t } = useLang();
  const isBn = lang === 'bn';

  return (
    <div id={id} className="bg-brand-bg min-h-screen">
      <section className="py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xs font-bold uppercase tracking-[0.25em] text-brand-accent mb-4"
          >
            {t('nav_why')}
          </motion.p>
          <h1 className="text-4xl md:text-6xl font-bold text-brand-ink leading-tight mb-8">
            {isBn ? 'দয়া নয়, সমান সুযোগ' : 'Not charity. Equal opportunity.'}
          </h1>
          <p className="text-lg text-brand-muted leading-relaxed max-w-2xl mb-16">
            {isBn
              ? 'যত্নের দোকান একটি সামাজিক উদ্যোগ। আমরা প্রতিবন্ধী শিল্পীদের তৈরি পণ্য একটি সত্যিকারের বাজারে আনি, যেখানে মান, নকশা আর দাম সবই প্রতিযোগিতার সমান মানদণ্ডে বিচার হয়।'
              : 'Jotner Dokan is a social enterprise. We bring products made by artisans with disabilities into a real market, where quality, design and price are judged by the same standards as any other maker.'}
          </p>

          <div className="grid md:grid-cols-3 gap-6">
            {pillars.map((p, i) => {
              const c = isBn ? p.bn : p.en;
              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-white rounded-2xl border border-brand-border p-8"
                >
                  <span className="block w-10 h-1 rounded-full bg-brand-accent mb-6" aria-hidden />
                  <h2 className="text-xl font-bold text-brand-ink mb-3">{c.title}</h2>
                  <p className="text-brand-muted leading-relaxed">{c.body}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="mt-16">
            <Link to="/shop" className="inline-flex items-center px-8 py-3.5 rounded-full bg-brand-primary text-white text-sm font-bold hover:bg-brand-primary/90 transition-colors">
              {t('hero_cta_shop')}
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
