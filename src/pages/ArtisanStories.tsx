import { useState, useEffect } from 'react';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, getDocs } from 'firebase/firestore';
import { ArtisanProfile } from '../types';
import { motion } from 'motion/react';
import { useLang } from '../lib/i18n';
import { DEMO_ARTISANS } from '../lib/demoContent';
import DemoBadge from '../components/DemoBadge';

export default function ArtisanStories({ id }: { id?: string }) {
  const { lang } = useLang();
  const isBn = lang === 'bn';
  const [artisans, setArtisans] = useState<ArtisanProfile[]>([]);
  const [loading, setLoading] = useState(true);
  const usingDemo = !loading && artisans.length === 0;
  const list: ArtisanProfile[] = usingDemo ? (DEMO_ARTISANS as unknown as ArtisanProfile[]) : artisans;

  useEffect(() => {
    async function load() {
      try {
        const snap = await getDocs(collection(db, 'artisans'));
        setArtisans(snap.docs.map(d => ({ id: d.id, ...d.data() } as ArtisanProfile)));
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'artisans');
      } finally {
        setLoading(false);
      }
    }
    load();
  }, []);

  return (
    <div id={id} className="pt-12 pb-24 bg-brand-bg min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="max-w-3xl mx-auto text-center mb-20">
          <h1 className="text-5xl md:text-6xl font-bold text-brand-ink mb-6">
            {isBn ? 'শিল্পীদের গল্প' : 'Artisan stories'}
          </h1>
          <p className="text-lg text-brand-muted leading-relaxed">
            {isBn
              ? 'প্রতিটি পণ্যের পেছনে একজন মানুষ আছেন। তাঁদের গল্প তাঁদের অনুমতি নিয়েই প্রকাশ করা হয়।'
              : 'Behind every product is a person. Their stories are published only with their permission.'}
          </p>
        </header>

        {loading ? (
          <div className="space-y-16">
            {[1, 2].map(i => (
              <div key={i} className="animate-pulse bg-white/60 h-96 rounded-3xl" />
            ))}
          </div>
        ) : (
          <div className="space-y-24">
            {usingDemo && (
              <div className="text-center"><DemoBadge /></div>
            )}
            {list.map((artisan, idx) => (
              <motion.section
                key={artisan.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}
              >
                <div className="md:w-1/2">
                  <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-brand-sand">
                    {artisan.avatarUrl && <img src={artisan.avatarUrl} alt={artisan.name} className="w-full h-full object-cover" />}
                  </div>
                </div>

                <div className="md:w-1/2 space-y-6">
                  <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                    {isBn ? 'শিল্পী' : 'Artisan'}{artisan.location ? ` · ${artisan.location}` : ''}
                  </p>
                  <h2 className="text-4xl font-bold text-brand-ink">{artisan.name}</h2>
                  {artisan.bio && <p className="text-xl text-brand-ink/80 leading-relaxed">{artisan.bio}</p>}
                  <div className="space-y-4 text-brand-muted leading-relaxed">
                    {artisan.story.split('\n').map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                  {artisan.specialties?.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {artisan.specialties.map(spec => (
                        <span key={spec} className="px-4 py-1.5 bg-white border border-brand-border rounded-full text-xs font-bold text-brand-ink">
                          {spec}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              </motion.section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
