/**
 * PLACEHOLDER CONTENT ONLY.
 *
 * Nothing here is a real person, a real account or a real review. It is
 * shown only where the live Firestore collection is empty, and always
 * behind a visible "Sample — not real" badge.
 *
 * Replace with real makers once each of them has agreed, in their own
 * words, to what appears here — including whether their disability is
 * mentioned at all. That is their decision to make, not ours.
 */

export const DEMO_ARTISANS = [
  {
    id: 'demo-1',
    name: { bn: 'নমুনা কারিগর — ক', en: 'Sample maker A' },
    location: { bn: 'নমুনা এলাকা', en: 'Sample location' },
    craft: { bn: 'শোড়া ও আলপনা', en: 'Sora and alpona' },
    bio: {
      bn: 'লেআউট দেখানোর জন্য রাখা নমুনা পরিচিতি। এটি কোনো বাস্তব ব্যক্তি নয়।',
      en: 'Placeholder profile, here to show the layout. Not a real person.',
    },
    story: {
      bn: 'এখানে কারিগরের নিজের কথা থাকবে — তাঁর অনুমতি নিয়ে, তাঁর নিজের ভাষায়।',
      en: "The maker's own account will sit here, in their words and with their permission.",
    },
    avatarUrl: '/assets/products/owl-shora.jpg',
  },
  {
    id: 'demo-2',
    name: { bn: 'নমুনা কারিগর — খ', en: 'Sample maker B' },
    location: { bn: 'নমুনা এলাকা', en: 'Sample location' },
    craft: { bn: 'হাতে আঁকা মাটির পাত্র', en: 'Hand-painted clay' },
    bio: {
      bn: 'লেআউট দেখানোর জন্য রাখা নমুনা পরিচিতি। এটি কোনো বাস্তব ব্যক্তি নয়।',
      en: 'Placeholder profile, here to show the layout. Not a real person.',
    },
    story: {
      bn: 'এখানে কারিগরের নিজের কথা থাকবে — তাঁর অনুমতি নিয়ে, তাঁর নিজের ভাষায়।',
      en: "The maker's own account will sit here, in their words and with their permission.",
    },
    avatarUrl: '/assets/products/flower-mug.jpg',
  },
] as const;

export const DEMO_REVIEWS = [
  { id: 'demo-r1', userName: { bn: 'নমুনা ক্রেতা', en: 'Sample reviewer' }, comment: { bn: 'নমুনা মতামত। এটি কোনো বাস্তব ক্রেতার মতামত নয়।', en: 'Placeholder text. Not a real customer review.' } },
  { id: 'demo-r2', userName: { bn: 'নমুনা ক্রেতা', en: 'Sample reviewer' }, comment: { bn: 'নমুনা মতামত। এটি কোনো বাস্তব ক্রেতার মতামত নয়।', en: 'Placeholder text. Not a real customer review.' } },
] as const;

/**
 * Names written into the live Firestore `artisans` collection by the old
 * development seeder. They are invented people with stock photographs, and
 * two of them disclose a disability. They must never be shown as Jotner
 * Dokan's makers, so they are filtered out on read until the documents are
 * deleted from Firestore.
 */
const SEEDED_FIXTURE_NAMES = ['sarah jenkins', 'david chen', 'elara moon', 'julian thorne', 'mina s.'];

export function isSeededFixture(name?: string): boolean {
  return !!name && SEEDED_FIXTURE_NAMES.includes(name.trim().toLowerCase());
}
