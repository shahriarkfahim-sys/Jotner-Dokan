import { motion } from 'motion/react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useLang } from '../lib/i18n';

const storyImages = [
  { src: '/assets/products/botanical-tote.jpg', bn: 'বোটানিক্যাল ক্যানভাস টোট', en: 'Botanical canvas tote', className: 'md:col-span-2 md:row-span-2' },
  { src: '/assets/products/flower-mug.jpg', bn: 'ফুল আঁকা মগ', en: 'Decorated flower mug', className: '' },
  { src: '/assets/products/owl-shora.jpg', bn: 'পেঁচা শোড়া ক্যানভাস', en: 'Owl shora canvas', className: '' },
  { src: '/assets/products/art-easel.jpg', bn: 'ইজেলে মুনলিট ক্যানভাস', en: 'Moonlit canvas on an easel', className: 'md:col-span-2' },
  { src: '/assets/products/wild-soul-tote.jpg', bn: 'ওয়াইল্ড সোল টোট', en: 'Wild Soul tote', className: '' },
];

const copy = {
  bn: {
    title: 'আমাদের গল্প',
    intro: 'যত্নের দোকান একটি সামাজিক উদ্যোগ। আমরা প্রতিবন্ধী মানুষদের দক্ষতাকে একটি সত্যিকারের বাজারে নিয়ে আসতে চাই, যেখানে তাঁদের আয় হবে নিয়মিত ও সম্মানজনক।',
    whyHead: 'কেন শুরু করলাম',
    whyBody: [
      'আমরা বিশ্বাস করি, প্রতিবন্ধী মানুষদের দরকার সহানুভূতি নয়, সমান সুযোগ। তাঁদের কী বানাতে পারেন, কী শিখতে চান, আর বাজার কী মূল্য দেয়, সেটা জানা থেকে শুরু।',
      'দক্ষতা থেকে পণ্য হয়, আর পণ্য থেকে আয়। আমাদের লক্ষ্য এই আয়কে ধারাবাহিক করা।',
    ],
    workHead: 'আমরা কী করি',
    workBody:
      'আমরা শিল্পীদের অনলাইন প্ল্যাটফর্ম, অনুষ্ঠান ও সংগঠনের সঙ্গে অংশীদারিত্বের মাধ্যমে বাজারে আনি। কাজের মূল লক্ষ্য হলো সাময়িক সহায়তা থেকে নিয়মিত আয়ে যাওয়া।',
    futureHead: 'আমরা কোথায় যেতে চাই',
    futureBody: [
      'আমাদের দৃষ্টিভঙ্গি: এমন এক সমাজ যেখানে প্রতিবন্ধী মানুষ অর্থনীতির বাইরে নন, বরং সক্রিয় অংশগ্রহণকারী।',
      'আমাদের লক্ষ্য: টেকসই আয়ের মডেল তৈরি করা, উৎপাদকদের বাজারের সঙ্গে যুক্ত করা, এবং দেখানো যে অন্তর্ভুক্তি অর্থনৈতিকভাবেও টিকে থাকতে পারে।',
    ],
    cta1: 'পণ্য দেখুন',
    cta2: 'শিল্পীদের গল্প',
  },
  en: {
    title: 'Our Story',
    intro: 'Jotner Dokan is a social enterprise. We want to bring the skills of persons with disabilities into a real market, where their income is regular and dignified.',
    whyHead: 'Why we started',
    whyBody: [
      'We believe persons with disabilities need equal opportunity, not sympathy. We start by understanding what people can make, what they want to learn, and what the market values.',
      'Skills become products, and products become income. Our aim is to make that income consistent.',
    ],
    workHead: 'What we do',
    workBody:
      'We bring artisans to market through online platforms, events and partnerships with organisations. The core aim is to move from occasional support to regular income.',
    futureHead: 'Where we are going',
    futureBody: [
      'Our vision: a society where persons with disabilities are active participants in the economy, not outside it.',
      'Our mission: build income models that last, connect makers to growing markets, and show that inclusion can also be economically viable.',
    ],
    cta1: 'Shop the collection',
    cta2: 'Artisan stories',
  },
};

export default function OurStory({ id }: { id?: string }) {
  const { lang } = useLang();
  const c = copy[lang];

  return (
    <div id={id} className="bg-white pt-8">
      <section className="bg-brand-bg py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:px-8">
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }}>
            <h1 className="text-5xl font-bold leading-tight text-brand-ink md:text-6xl">{c.title}</h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-brand-muted">{c.intro}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid auto-rows-[150px] grid-cols-2 gap-3 md:auto-rows-[190px] md:grid-cols-3"
          >
            {storyImages.map((image, index) => (
              <motion.div
                key={image.src}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.08 * index }}
                className={`overflow-hidden rounded-2xl bg-brand-sand ${image.className}`}
              >
                <img
                  src={image.src}
                  alt={lang === 'bn' ? image.bn : image.en}
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-4 py-20 text-lg leading-8 text-brand-ink sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold">{c.whyHead}</h2>
        {c.whyBody.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </section>

      <section className="bg-brand-bg py-20">
        <div className="mx-auto max-w-3xl space-y-6 px-4 text-lg leading-8 text-brand-ink sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold">{c.workHead}</h2>
          <p>{c.workBody}</p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl space-y-6 px-4 py-20 text-lg leading-8 text-brand-ink sm:px-6 lg:px-8">
        <h2 className="text-3xl font-bold">{c.futureHead}</h2>
        {c.futureBody.map((p, i) => (
          <p key={i}>{p}</p>
        ))}

        <div className="mt-12 flex flex-col gap-4 sm:flex-row">
          <Link to="/shop" className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-primary px-8 py-4 text-sm font-bold text-white hover:bg-brand-primary/90 transition-colors">
            {c.cta1} <ArrowRight size={16} />
          </Link>
          <Link to="/artisan-stories" className="inline-flex items-center justify-center rounded-full border border-brand-ink/20 px-8 py-4 text-sm font-bold text-brand-ink hover:border-brand-primary hover:text-brand-primary transition-colors">
            {c.cta2}
          </Link>
        </div>
      </section>
    </div>
  );
}
