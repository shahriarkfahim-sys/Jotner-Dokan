import { useLang } from '../lib/i18n';

export default function DemoBadge() {
  const { lang } = useLang();
  return (
    <span className="inline-block rounded-full border border-brand-accent/60 bg-brand-accent/10 px-3 py-1 text-[11px] font-bold text-brand-ink">
      {lang === 'bn' ? 'নমুনা — আসল নয়' : 'Sample — not real'}
    </span>
  );
}
