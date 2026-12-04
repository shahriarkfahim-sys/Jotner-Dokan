import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { useLang } from '../lib/i18n';
import BrandMark from '../components/BrandMark';
import Reveal from '../components/Reveal';

export default function WhyJotner({ id }: { id?: string }) {
  const { c } = useLang();

  return (
    <div id={id} className="bg-brand-bg">
      <section className="py-20 lg:py-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.header initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="mb-16">
            <BrandMark size={44} spin="hover" className="mb-6" />
            <h1 className="text-4xl md:text-5xl leading-tight mb-5">{c.whyPage.title}</h1>
            <p className="text-lg text-brand-muted prose-measure">{c.whyPage.lead}</p>
          </motion.header>

          <div className="grid md:grid-cols-3 gap-6 mb-20">
            {c.whyPage.blocks.map((b, i) => (
              <Reveal key={b.h} delay={i * 0.07} className="bg-brand-surface rounded-2xl border border-brand-border p-7">
                <span aria-hidden="true" className="block w-9 h-[3px] rounded-full bg-brand-accent mb-5" />
                <h2 className="text-xl mb-2.5">{b.h}</h2>
                <p className="text-brand-muted leading-relaxed">{b.p}</p>
              </Reveal>
            ))}
          </div>

          <div className="bg-brand-ink text-white rounded-3xl p-9 md:p-12">
            <h2 className="text-2xl text-white mb-4">{c.whyPage.context.h}</h2>
            <p className="text-white/75 leading-relaxed prose-measure">{c.whyPage.context.p}</p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link to="/shop" className="btn-olive">{c.hero.ctaShop}</Link>
            <Link to="/makers" className="btn-outline">{c.hero.ctaMakers}</Link>
          </div>
        </div>
      </section>
    </div>
  );
}
