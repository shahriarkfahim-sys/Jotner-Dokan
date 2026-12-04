import { useState, useEffect } from 'react';
import { collection, getDocs } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { ArtisanProfile } from '../types';
import { useLang } from '../lib/i18n';
import { DEMO_ARTISANS, isSeededFixture } from '../lib/demoContent';
import DemoBadge from '../components/DemoBadge';
import Reveal from '../components/Reveal';

type Card = {
  id: string;
  name: string;
  location?: string;
  craft?: string;
  bio?: string;
  story: string;
  avatarUrl?: string;
};

export default function ArtisanStories({ id }: { id?: string }) {
  const { c, lang } = useLang();
  const [artisans, setArtisans] = useState<ArtisanProfile[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDocs(collection(db, 'artisans'))
      .then(snap => setArtisans(
        snap.docs
          .map(d => ({ id: d.id, ...d.data() } as ArtisanProfile))
          .filter(a => !isSeededFixture(a.name)),
      ))
      .catch(err => handleFirestoreError(err, OperationType.LIST, 'artisans'))
      .finally(() => setLoading(false));
  }, []);

  const usingDemo = !loading && artisans.length === 0;

  const cards: Card[] = usingDemo
    ? DEMO_ARTISANS.map(a => ({
        id: a.id,
        name: a.name[lang],
        location: a.location[lang],
        craft: a.craft[lang],
        bio: a.bio[lang],
        story: a.story[lang],
        avatarUrl: a.avatarUrl,
      }))
    : artisans.map(a => ({
        id: a.id,
        name: a.name,
        location: a.location,
        craft: a.specialties?.join(' · '),
        bio: a.bio,
        story: a.story,
        avatarUrl: a.avatarUrl,
      }));

  return (
    <div id={id} className="bg-brand-bg min-h-screen py-16 lg:py-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <header className="mb-14 max-w-2xl">
          <h1 className="text-4xl md:text-5xl leading-tight mb-5">{c.makersPage.title}</h1>
          <p className="text-lg text-brand-muted leading-relaxed">{c.makersPage.lead}</p>
        </header>

        {loading ? (
          <div className="grid sm:grid-cols-2 gap-8">
            {[1, 2].map(i => <div key={i} className="animate-pulse bg-brand-surface h-96 rounded-2xl" />)}
          </div>
        ) : cards.length === 0 ? (
          <p className="text-brand-muted py-16">{c.makersPage.empty}</p>
        ) : (
          <>
            {usingDemo && <div className="mb-8"><DemoBadge /></div>}

            {/* Editorial grid: portrait, name, craft, account. Type stays at
                reading size — this page is read, not shouted. */}
            <div className="grid sm:grid-cols-2 gap-8">
              {cards.map((a, i) => (
                <Reveal
                  as="article"
                  key={a.id}
                  delay={(i % 2) * 0.08}
                  className="bg-brand-surface rounded-2xl border border-brand-border overflow-hidden flex flex-col"
                >
                  {a.avatarUrl && (
                    <div className="aspect-4/3 bg-brand-sand overflow-hidden">
                      <img src={a.avatarUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
                    </div>
                  )}
                  <div className="p-7 flex flex-col gap-3">
                    <div>
                      <h2 className="text-xl">{a.name}</h2>
                      {a.location && <p className="text-sm text-brand-muted mt-0.5">{a.location}</p>}
                    </div>

                    {a.craft && (
                      <p className="text-xs font-bold uppercase tracking-widest text-brand-accent">
                        {c.makersPage.craftLabel}: {a.craft}
                      </p>
                    )}

                    {a.bio && <p className="text-brand-ink leading-relaxed">{a.bio}</p>}

                    <div className="space-y-3 text-brand-muted leading-relaxed text-[0.95rem]">
                      {a.story.split('\n').filter(Boolean).map((para, k) => <p key={k}>{para}</p>)}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
