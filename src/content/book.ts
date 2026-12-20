/** Every word in the book. Bracketed bits wait for the real details from the school. */

export interface Photo {
  /** Shown on the empty frame until a Cloudinary link is added. */
  label: string;
  src?: string;
}

export interface Fact {
  label: string;
  value: string;
}

export interface Milestone {
  when: string;
  what: string;
  detail: string;
}

export interface Teacher {
  name: string;
  subject: string;
  photo: Photo;
}

export interface DayStop {
  time: string;
  what: string;
  detail: string;
  photo: Photo;
}

export interface Snapshot {
  caption: string;
  photo: Photo;
}

export const school = {
  name: 'মহালছড়ি সরকারি প্রাথমিক বিদ্যালয়',
  tagline: 'পাহাড়ের চূড়ায় ছোট্ট একটি স্কুল',
};

export const ui = {
  turnPage: 'পাতা ওল্টাও →',
  end: 'শেষ',
  previous: 'আগের পাতা',
  next: 'পরের পাতা',
  contents: 'সূচিপত্র',
  chapter: (number: string) => `অধ্যায় ${number}`,
};

export const cover = {
  title: 'প্রচ্ছদ',
  chapterLabel: 'আমাদের স্কুল',
  photo: { label: 'ছবি: স্কুল ভবন' },
  notes: {
    flag: 'প্রতিদিন সকালে এখানে পতাকা ওঠে',
    verandah: 'বারান্দা, এখানে আমরা লাইনে দাঁড়াই',
    underPhoto: '↑ পাহাড়ি পথের শেষে গেট থেকে দেখা আমাদের স্কুল',
  },
  introLead: 'খাগড়াছড়ির মহালছড়িতে,',
  intro:
    'এক পাহাড়ের চূড়ায় আছে ছোট্ট একটি স্কুল। এখানে প্রতিটি সকাল শুরু হয় জাতীয় সংগীত দিয়ে। [স্কুলের পরিচয় নিয়ে আরও তিন-চারটি বাক্য]',
  facts: [
    { label: 'প্রতিষ্ঠা', value: '[সাল]' },
    { label: 'শিক্ষার্থী', value: '[সংখ্যা] জন' },
    { label: 'শ্রেণি', value: 'প্রাক-প্রাথমিক থেকে পঞ্চম' },
    { label: 'প্রধান শিক্ষক', value: '[নাম]' },
  ] satisfies Fact[],
  assembly: { caption: 'সকালের সমাবেশ', photo: { label: 'সকালের সমাবেশ' } },
  classroom: { caption: 'আমাদের শ্রেণিকক্ষ', photo: { label: 'আমাদের শ্রেণিকক্ষ' } },
  didYouKnow: { title: 'তুমি কি জানো?', text: '[স্কুল বা পাহাড় নিয়ে একটি মজার তথ্য]' },
  insideLabel: 'এই বইয়ের ভেতরে:',
};

export const story = {
  title: 'আমাদের গল্প',
  intro: '[স্কুলটা কীভাবে শুরু হলো, কারা শুরু করলেন, প্রথম দিনগুলো কেমন ছিল, এই নিয়ে চার-পাঁচটি বাক্য।]',
  oldPhoto: { caption: '[সাল], স্কুলের প্রথম ভবন', photo: { label: 'পুরোনো দিনের ছবি' } },
  quote: {
    text: '[প্রতিষ্ঠাতা বা পুরোনো কোনো শিক্ষকের একটি স্মৃতি বা উক্তি]',
    by: '— [নাম], [পরিচয়]',
  },
  timelineTitle: 'বছরের পর বছর',
  milestones: [
    { when: '[সাল]', what: 'স্কুলের যাত্রা শুরু', detail: '[এক লাইনে কী হয়েছিল]' },
    { when: '[সাল]', what: 'সরকারি স্কুল হলো', detail: '[এক লাইনে কী হয়েছিল]' },
    { when: '[সাল]', what: 'নতুন ভবন তৈরি হলো', detail: '[এক লাইনে কী হয়েছিল]' },
    { when: '[সাল]', what: '[আরেকটি বড় ঘটনা]', detail: '[এক লাইনে কী হয়েছিল]' },
    {
      when: 'আজ',
      what: '[সংখ্যা] জন শিক্ষার্থী, [সংখ্যা] জন শিক্ষক',
      detail: 'আর পাহাড়ভরা স্বপ্ন',
    },
  ] satisfies Milestone[],
  then: { caption: 'তখন', photo: { label: 'তখন' } },
  now: { caption: 'এখন', photo: { label: 'এখন' } },
};

export const teachers = {
  title: 'আমাদের শিক্ষকেরা',
  intro: '[শিক্ষকদের নিয়ে দু-তিনটি বাক্য: কতজন আছেন, কী পড়ান, কেন তাঁরা এই স্কুলকে ভালোবাসেন।]',
  head: {
    name: '[নাম]',
    role: 'প্রধান শিক্ষক',
    photo: { label: 'প্রধান শিক্ষকের ছবি' },
    message: '[প্রধান শিক্ষকের কাছ থেকে শিক্ষার্থী আর অভিভাবকদের জন্য দুই লাইনের একটি কথা]',
    years: '← [কত বছর ধরে এই স্কুলে আছেন]',
  },
  gridTitle: 'যাঁরা আমাদের পড়ান',
  staff: [
    { name: '[নাম]', subject: 'বাংলা', photo: { label: 'ছবি' } },
    { name: '[নাম]', subject: 'গণিত', photo: { label: 'ছবি' } },
    { name: '[নাম]', subject: 'ইংরেজি', photo: { label: 'ছবি' } },
    { name: '[নাম]', subject: 'বিজ্ঞান', photo: { label: 'ছবি' } },
    { name: '[নাম]', subject: '[বিষয়]', photo: { label: 'ছবি' } },
  ] satisfies Teacher[],
  more: '[বাকি শিক্ষকদের কার্ড এখানে]',
};

export const schoolDay = {
  title: 'স্কুলের একটি দিন',
  intro: 'সকালের ঘণ্টা থেকে ছুটির ঘণ্টা পর্যন্ত, চলো ঘুরে আসি আমাদের একটি দিন।',
  stops: [
    {
      time: '[সময়]',
      what: 'পাহাড়ি পথ বেয়ে স্কুলে আসা',
      detail: '[এক লাইনের বর্ণনা]',
      photo: { label: 'ছবি' },
    },
    {
      time: '[সময়]',
      what: 'সমাবেশ আর জাতীয় সংগীত',
      detail: '[এক লাইনের বর্ণনা]',
      photo: { label: 'ছবি' },
    },
    { time: '[সময়]', what: 'ক্লাস শুরু', detail: '[এক লাইনের বর্ণনা]', photo: { label: 'ছবি' } },
    { time: '[সময়]', what: 'টিফিনের ছুটি', detail: '[এক লাইনের বর্ণনা]', photo: { label: 'ছবি' } },
    { time: '[সময়]', what: 'মাঠে খেলাধুলা', detail: '[এক লাইনের বর্ণনা]', photo: { label: 'ছবি' } },
    { time: '[সময়]', what: 'ছুটির ঘণ্টা!', detail: '[এক লাইনের বর্ণনা]', photo: { label: 'ছবি' } },
  ] satisfies DayStop[],
  tiffin: { title: 'টিফিনে কী খাই?', text: '[শিক্ষার্থীদের প্রিয় টিফিন, যেমন মুড়ি, পিঠা, ফল]' },
};

export const album = {
  title: 'ছবির অ্যালবাম',
  sportsDay: { caption: 'বার্ষিক ক্রীড়া, [সাল]', photo: { label: 'বার্ষিক ক্রীড়া প্রতিযোগিতা' } },
  victoryDay: { caption: 'বিজয় দিবসের অনুষ্ঠান', photo: { label: 'বিজয় দিবস' } },
  bookDay: { caption: 'নতুন বইয়ের দিন', photo: { label: 'বই উৎসব' } },
  culture: { caption: 'নাচ আর গান', photo: { label: 'সাংস্কৃতিক অনুষ্ঠান' } },
  classroom: { caption: 'ক্লাসের ফাঁকে', photo: { label: 'শ্রেণিকক্ষে' } },
  play: { caption: 'টিফিনের খেলা', photo: { label: 'মাঠে খেলা' } },
  view: { caption: 'স্কুলের মাঠ থেকে দেখা পাহাড়', photo: { label: 'পাহাড় থেকে দেখা' } },
  moreComing: {
    title: 'আরও ছবি আসছে!',
    text: '[শিক্ষার্থী বা অভিভাবকেরা ছবি পাঠাতে চাইলে কোথায় পাঠাবেন]',
  },
} satisfies Record<string, Snapshot | { title: string; text: string } | string>;
