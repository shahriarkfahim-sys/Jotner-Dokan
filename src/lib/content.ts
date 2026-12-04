/**
 * Site copy, Bangla and English.
 *
 * Writing rules for this file:
 *  - The craft leads. Provenance, material and method come first.
 *  - The fact that most makers are disabled is stated once, plainly,
 *    in `provenance`. It is never used as a reason to buy, never
 *    softened into euphemism, and never attached to a buy button.
 *  - No "empowerment", no "no one left behind", no "give them a chance".
 *  - Every figure carries its source. If there is no source, it does
 *    not go on the page.
 */

export type Lang = 'bn' | 'en';

export const content = {
  bn: {
    nav: { shop: 'দোকান', makers: 'কারিগরদের কথা', story: 'আমাদের গল্প', why: 'কেন যত্নের দোকান', signIn: 'সাইন ইন', toggle: 'English' },

    hero: {
      eyebrow: 'শোড়া · আলপনা · মাটি, কাঠ ও ধাতু',
      titleA: 'যে হাতে আঁকা,',
      titleB: 'সে হাতের নাম আছে।',
      body: 'শোড়ার ক্যানভাস, আলপনার মোটিফ, হাতে আঁকা মাটির পাত্র — বাংলার পুরোনো কাজ, আজকের ঘরের জন্য। প্রতিটি জিনিস একজন কারিগরের, আর তাঁর নাম জিনিসটির সঙ্গেই যায়।',
      ctaShop: 'সংগ্রহ দেখুন',
      ctaMakers: 'কারিগরদের কথা',
    },

    /* The one place the disability fact is stated. Once, and without pity. */
    provenance: {
      heading: 'কাজটা কার, সেটা জানা আপনার প্রাপ্য',
      body: 'যত্নের দোকানের বেশিরভাগ কারিগর প্রতিবন্ধী মানুষ। আমরা এটা ছাড় চাওয়ার জন্য বলি না — জিনিসটা নিজের মানে দাঁড়ায়, নয়তো দাঁড়ায় না। বলি, কারণ একটা জিনিস কে বানিয়েছেন, সেটা জানার অধিকার আপনার আছে।',
    },

    pillars: [
      { title: 'একটি করে, হাতে', body: 'ছাঁচ নেই, ছাপা নেই। প্রতিটি শোড়া আলাদা করে আঁকা হয়, তাই দুটো কখনো হুবহু এক হয় না।' },
      { title: 'নাম সঙ্গে আসে', body: 'কে বানিয়েছেন, কোথায় বানিয়েছেন — প্রতিটি পণ্যের সঙ্গে কার্ডে লেখা থাকে। শিল্পীর স্বাক্ষরের মতো।' },
      { title: 'পুরোনো কাজ, আজকের ঘর', body: 'আলপনা, শোড়া, প্রদীপ — যে কাজগুলো উৎসবে সীমাবদ্ধ ছিল, সেগুলো সারা বছরের জিনিস হয়ে উঠছে।' },
    ],

    products: { heading: 'সংগ্রহ', sub: 'ঘর সাজানোর জিনিস, রোজকার ব্যবহারের পণ্য আর উপহার।', browse: 'সব দেখুন' },
    makersTeaser: { heading: 'যাঁদের হাতে তৈরি', link: 'সবার কথা পড়ুন' },

    figures: {
      heading: 'যে হিসাবের ভেতরে আমরা কাজ করি',
      items: [
        { value: '৫০ লক্ষ', label: 'বাংলাদেশে প্রতিবন্ধী মানুষ', source: 'ন্যাশনাল সার্ভে অন পারসনস উইথ ডিজঅ্যাবিলিটিজ, ২০২১' },
        { value: '১৩', label: 'কারিগর ও তাঁদের পরিবার যত্নের দোকানের সঙ্গে আয় করছেন', source: 'যত্নের দোকানের নিজস্ব হিসাব' },
        { value: '৳২,৯৩,০০০', label: 'এ পর্যন্ত মোট বিক্রি', source: 'যত্নের দোকানের নিজস্ব হিসাব' },
      ],
    },

    cart: {
      makerHeading: 'এই অর্ডারের পেছনে',
      makerBody: 'আপনার কার্টের জিনিসগুলো যাঁদের হাতে তৈরি।',
      readMore: 'তাঁর কথা পড়ুন',
    },

    makersPage: {
      title: 'কারিগরদের কথা',
      lead: 'প্রতিটি জিনিসের পেছনে একজন মানুষ আছেন। নিচের কথাগুলো তাঁদের নিজের, এবং তাঁদের অনুমতি নিয়েই এখানে আছে।',
      empty: 'কারিগরদের কথা শীঘ্রই যুক্ত হবে।',
      craftLabel: 'কাজ',
    },

    storyPage: {
      title: 'আমাদের গল্প',
      lead: 'যত্নের দোকান একটি সামাজিক ব্যবসা। আমরা প্রতিবন্ধী কারিগরদের কাজ এমন একটা বাজারে নিয়ে যাই, যেখানে জিনিস বিক্রি হয় তার মানের জোরে।',
      sections: [
        { h: 'যেভাবে শুরু', p: ['আমরা পণ্য দিয়ে শুরু করিনি, মানুষ দিয়ে করেছি। কে কী বানাতে পারেন, কী শিখতে চান, আর বাজার কোনটার দাম দেয় — এই তিনটে প্রশ্ন থেকে কাজ শুরু।', 'দক্ষতা থেকে জিনিস হয়েছে, জিনিস থেকে আয়। সেই আয়কে নিয়মিত করাই এখন আমাদের কাজ।'] },
        { h: 'যেভাবে কাজ হয়', p: ['কারিগররা নিজের জায়গায় বসে কাজ করেন। আমরা কাঁচামাল, নকশার পরামর্শ আর বাজার নিয়ে আসি — অনলাইনে, মেলায়, আর প্রতিষ্ঠানের সঙ্গে অংশীদারিত্বে।', 'লক্ষ্য একটাই: মাঝেমধ্যের সাহায্য নয়, নিয়মিত আয়।'] },
        { h: 'সামনে', p: ['আমরা চাই প্রতিবন্ধী মানুষ অর্থনীতির দর্শক না থেকে অংশীদার হোন। সেটা তখনই হয়, যখন তাঁদের বানানো জিনিস দামে, মানে আর নকশায় অন্য সবার সঙ্গে সমানে দাঁড়ায়।'] },
      ],
      quoteLabel: 'ঐশীর মায়ের কথা',
      quote: 'আমার মেয়েরে আমি আগে বাইরে আনতাম না। এহন আমি সবাইরে কই, আমার মাইয়া ইনকাম করে।',
      ctaShop: 'সংগ্রহ দেখুন',
      ctaMakers: 'কারিগরদের কথা',
    },

    whyPage: {
      title: 'কেন যত্নের দোকান',
      lead: 'ছোট উত্তর: জিনিসটা ভালো। বড় উত্তরটা নিচে।',
      blocks: [
        { h: 'দক্ষতার দাম দক্ষতার মতোই', p: 'আমরা দামে ছাড় দিই না, কারণ কাজে ছাড় নেই। একটা শোড়া আঁকতে যত সময় লাগে, দামে সেটাই ধরা থাকে।' },
        { h: 'একবারের সাহায্য নয়', p: 'অনুদান একবার আসে, অর্ডার বারবার। আমাদের কাজ হলো অর্ডারটাকে নিয়মিত করা, যাতে কারিগরের আয় মাস ধরে চলে।' },
        { h: 'মূলধারার তাকে', p: 'আমাদের জিনিস আলাদা তাকে রাখার জন্য নয়। যেকোনো ঘরে, যেকোনো উপহারের তালিকায় — নিজের মানে।' },
      ],
      context: {
        h: 'প্রসঙ্গটা যেখানে',
        p: 'বাংলাদেশে প্রায় ৫০ লক্ষ প্রতিবন্ধী মানুষ আছেন (ন্যাশনাল সার্ভে, ২০২১)। গবেষণা বলছে, তাঁরা অর্থনীতিতে পুরোপুরি যুক্ত হতে পারলে বছরে প্রায় ৮৯১ মিলিয়ন ডলার মূল্য যোগ হতে পারে (ব্যাঙ্কস ও পোলাক, ২০২০)। আমরা সেই হিসাবের একটা ছোট অংশে কাজ করি — একবারে একজন কারিগর, একটা অর্ডার।',
      },
    },

    footer: {
      tagline: 'হাতে আঁকা ঘরের জিনিস ও রোজকার পণ্য, বাংলাদেশের কারিগরদের হাতে তৈরি।',
      shop: 'দোকান', community: 'জানুন', allProducts: 'সব পণ্য', cart: 'কার্ট',
    },

    a11y: { skip: 'মূল অংশে যান', langSwitch: 'Switch to English', sample: 'নমুনা — আসল নয়' },
  },

  en: {
    nav: { shop: 'Shop', makers: 'The makers', story: 'Our story', why: 'Why Jotner Dokan', signIn: 'Sign in', toggle: 'বাংলা' },

    hero: {
      eyebrow: 'Sora · Alpona · clay, wood and metal',
      titleA: 'Every piece is signed',
      titleB: 'by the hand that made it.',
      body: 'Sora canvases, alpona motifs, hand-painted clay — Bengali craft forms, made for the rooms people live in now. Each piece belongs to one maker, and their name travels with it.',
      ctaShop: 'Shop the collection',
      ctaMakers: 'Meet the makers',
    },

    provenance: {
      heading: 'You are entitled to know whose work this is',
      body: 'Most of the people who make our work are disabled. We do not mention it to ask for leniency — a piece either stands on its own merit or it does not. We mention it because you have a right to know who made the thing you are buying.',
    },

    pillars: [
      { title: 'One at a time, by hand', body: 'No moulds, no transfers. Each sora is painted on its own, so no two are ever quite the same.' },
      { title: 'It arrives with a name', body: "Who made it, and where, is written on the card that comes with it. Like a painter's signature." },
      { title: "Old forms, today's rooms", body: 'Alpona, sora, prodip — forms that once appeared only at festivals, made into things you live with all year.' },
    ],

    products: { heading: 'The collection', sub: 'Pieces for the home, things for everyday use, and gifts.', browse: 'Browse all' },
    makersTeaser: { heading: 'The hands behind the work', link: 'Read their accounts' },

    figures: {
      heading: 'The arithmetic we work inside',
      items: [
        { value: '5 million', label: 'people with disabilities in Bangladesh', source: 'National Survey on Persons with Disabilities, 2021' },
        { value: '13', label: 'makers and their families earning through Jotner Dokan', source: "Jotner Dokan's own records" },
        { value: '৳2,93,000', label: 'in sales to date', source: "Jotner Dokan's own records" },
      ],
    },

    cart: {
      makerHeading: 'Behind this order',
      makerBody: 'The people who made what is in your cart.',
      readMore: 'Read their account',
    },

    makersPage: {
      title: 'The makers',
      lead: 'Behind every piece is a person. What follows is in their own words, and is published with their permission.',
      empty: 'Makers’ accounts will be added here soon.',
      craftLabel: 'Craft',
    },

    storyPage: {
      title: 'Our story',
      lead: 'Jotner Dokan is a social business. We take work made by disabled craftspeople into a market where things sell on how good they are.',
      sections: [
        { h: 'How it started', p: ['We did not start with a product. We started with people, and three questions: what can you make, what do you want to learn, and what does the market actually pay for?', 'Skill became objects, and objects became income. Making that income regular is the work now.'] },
        { h: 'How it works', p: ['Makers work from where they are. We bring materials, design guidance and a market — online, at fairs, and through partnerships with organisations.', 'The aim is simple: not occasional help, but regular income.'] },
        { h: 'Where this goes', p: ['We want disabled people in the economy as participants, not spectators. That happens when what they make stands level with everything else on price, quality and design.'] },
      ],
      quoteLabel: "Oyshee's mother",
      quote: 'I used to keep my daughter indoors. Now I tell everyone — my daughter earns.',
      ctaShop: 'Shop the collection',
      ctaMakers: 'Meet the makers',
    },

    whyPage: {
      title: 'Why Jotner Dokan',
      lead: 'The short answer: the work is good. The longer one is below.',
      blocks: [
        { h: 'Skill priced as skill', p: 'We do not discount the price, because there is no discount in the work. What a sora takes to paint is what it costs.' },
        { h: 'Not a one-off gesture', p: 'A donation arrives once; an order comes back. Our job is to make the order regular, so a maker\'s income runs through the month.' },
        { h: 'On the main shelf', p: 'Our work is not meant for a separate shelf. Any room, any gift list — on its own merit.' },
      ],
      context: {
        h: 'The context',
        p: 'About 5 million people in Bangladesh live with a disability (National Survey, 2021). Research suggests that including them fully in the economy could be worth around $891 million a year (Banks and Polack, 2020). We work on a small part of that arithmetic — one maker, one order at a time.',
      },
    },

    footer: {
      tagline: 'Hand-painted pieces for the home and for everyday use, made by craftspeople in Bangladesh.',
      shop: 'Shop', community: 'Read', allProducts: 'All products', cart: 'Cart',
    },

    a11y: { skip: 'Skip to main content', langSwitch: 'বাংলায় দেখুন', sample: 'Sample — not real' },
  },
} as const;

export type Content = typeof content.bn;
