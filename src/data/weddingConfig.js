/**
 * ============================================================================
 *  SINGLE SOURCE OF TRUTH — EDIT ONLY THIS FILE TO UPDATE THE ENTIRE WEBSITE
 * ============================================================================
 *
 *  Every name, parent name, date, venue, dress code, Google Maps link, photo,
 *  and blessing across both English (`en`) and Bengali (`bn`) is loaded from
 *  here. Edit any field, save, and the entire website updates automatically.
 *
 *  Tip for images:
 *  - Place your own photos inside `public/images/` and update the paths below
 *    (e.g. `"/images/my-photo.jpg"`), OR paste direct public image URLs.
 */

export const weddingConfig = {
  /** Default language when a guest first opens the card: 'en' or 'bn' */
  defaultLanguage: 'en',

  /** Couple core details — powers the flip card, wax seal, hero, footer & title */
  couple: {
    monogram: {
      en: 'T & S',
      bn: 'তু ও সু',
    },
    groom: {
      firstName: { en: 'Tufan', bn: 'তুফান' },
      lastName: { en: 'De', bn: 'দে' },
      fullName: { en: 'Tufan De', bn: 'তুফান দে' },
      role: { en: 'The Groom', bn: 'বর' },
      photo: '/images/biye/tom1.jpeg',
      relationLabel: { en: 'Son of', bn: 'পুত্র' },
      parents: {
        en: 'Mr. Tapas De & Mrs. Anjana De',
        bn: 'শ্রী তাপস দে ও শ্রীমতী অঞ্জনা দে',
      },
      grandparents: {
        en: '',
        bn: '',
      },
      bio: {
        en: 'Warm-hearted, grounded, and stepping into this beautiful new chapter surrounded by the love of family and friends.',
        bn: 'পরিবার ও প্রিয়জনদের ভালোবাসা ও আশীর্বাদ নিয়ে জীবনের এক নতুন ও সুন্দর অধ্যায়ে পা রাখছেন।',
      },
      city: { en: 'Bankura', bn: 'বাঁকুড়া' },
    },
    bride: {
      firstName: { en: 'Sukanya', bn: 'সুকন্যা' },
      lastName: { en: 'Maji', bn: 'মাঝি' },
      fullName: { en: 'Sukanya Maji', bn: 'সুকন্যা মাঝি' },
      role: { en: 'The Bride', bn: 'কনে' },
      photo: '/images/biye/suku8.jpg',
      relationLabel: { en: 'Daughter of', bn: 'কন্যা' },
      parents: {
        en: 'Mr. Nitya Gopal Maji & Mrs. Chandana Maji',
        bn: 'শ্রী নিত্য গোপাল মাঝি ও শ্রীমতী চন্দনা মাঝি',
      },
      grandparents: {
        en: '',
        bn: '',
      },
      bio: {
        en: 'Graceful, joyful, and ready to celebrate a lifetime of togetherness, laughter, and cherished traditions.',
        bn: 'স্নেহময়ী ও প্রাণবন্ত, ভালোবাসা, হাসি আর ঐতিহ্যের বন্ধনে সারাজীবনের নতুন যাত্রার অপেক্ষায়।',
      },
      city: { en: 'Durgapur', bn: 'দুর্গাপুর' },
    },
  },

  /** Main wedding date & time — drives the Scratch Card, Hero badge & Live Countdown */
  weddingDate: {
    /** ISO 8601 date-time with timezone offset (+05:30 for IST) */
    isoStart: '2027-03-01T19:30:00+05:30',
    isoEnd: '2027-03-01T23:59:00+05:30',
    dayNumber: { en: '01', bn: '০১' },
    dayOfWeek: { en: 'Monday', bn: 'সোমবার' },
    month: { en: 'March', bn: 'মার্চ' },
    year: { en: '2027', bn: '২০২৭' },
    displayFull: {
      en: 'Monday, 1 March 2027',
      bn: 'সোমবার, ০১ মার্চ ২০২৭',
    },
    displayShort: {
      en: '1 March 2027',
      bn: '০১ মার্চ ২০২৭',
    },
    lagnaText: {
      en: 'Shubho Bibaho · Evening Celebration',
      bn: 'শুভ বিবাহ · সন্ধ্যার শুভ লগ্ন',
    },
    bengaliCalendarDate: {
      en: '17th Falgun, 1433 (West Bengal Panjika)',
      bn: '১৭ই ফাল্গুন, ১৪৩৩ বঙ্গাব্দ',
    },
  },

  /** Primary venue — powers the Venue section & tappable map preview (all events held here) */
  venue: {
    name: {
      en: 'Deshbandhu Bhaban',
      bn: 'দেশবন্ধু ভবন',
    },
    tagline: {
      en: 'All Wedding Events & Celebrations',
      bn: 'সকল বিবাহ অনুষ্ঠানের মূল প্রাঙ্গণ',
    },
    address: {
      en: 'H889+F8X Deshbandhu Bhavan, Sarath Chandra Ave, B-Zone, Durgapur, West Bengal 713205',
      bn: 'H889+F8X দেশবন্ধু ভবন, শরৎ চন্দ্র অ্যাভিনিউ, বি-জোন, দুর্গাপুর, পশ্চিমবঙ্গ ৭১৩২০৫',
    },
    /** Clicking the venue image or "Get Directions" opens this Google Maps link */
    googleMapsUrl:
      'https://www.google.com/maps/search/?api=1&query=H889%2BF8X+Deshbandhu+Bhavan+Sarath+Chandra+Ave+B-Zone+Durgapur+West+Bengal+713205',
    previewImage: '/images/venue-deshbandhu.jpg',
    distanceHint: {
      en: 'B-Zone, Durgapur · All ceremonies will take place at Deshbandhu Bhaban',
      bn: 'বি-জোন, দুর্গাপুর · সকল অনুষ্ঠানই দেশবন্ধু ভবনে অনুষ্ঠিত হবে',
    },
  },

  /** Hero artwork (textless ivory-gold palace arch generated for this card) */
  hero: {
    backgroundImage: '/images/hero-arch.jpg',
    invocation: {
      en: '॥ Shree Shree Ganeshaya Namah ॥',
      bn: '॥ শ্রী শ্রী গণেশায় নমঃ ॥',
    },
    subtitle: {
      en: 'Shubho Bibaho · The Royal Wedding',
      bn: 'শুভ বিবাহ · রাজকীয় নিমন্ত্রণ',
    },
    tagline: {
      en: 'With the divine blessings of Lord Ganesha and the love of our families, we invite you to celebrate our sacred union.',
      bn: 'শ্রী গণেশের আশীর্বাদ ও উভয় পরিবারের ভালোবাসায় আমাদের এই পবিত্র মিলন উৎসবে আপনাদের সাদর আমন্ত্রণ।',
    },
    lockedDateTeaser: {
      en: 'An Auspicious Date Awaits Inside',
      bn: 'শুভ দিনটি উন্মোচনের অপেক্ষায়',
    },
    hashtag: '#TufanWedsSukanya',
  },

  /** Family invitation & sacred blessings section */
  blessings: {
    sectionEyebrow: { en: 'With Divine Grace', bn: 'ঈশ্বরের আশীর্বাদে' },
    sectionTitle: { en: 'Family Invitation & Blessings', bn: 'পরিবারের নিমন্ত্রণ ও আশীর্বাদ' },
    sanskritVerse: {
      en: 'Mangalam Bhagavan Vishnu, Mangalam Garunadhwaja.\nMangalam Pundarikaksha, Mangalaya Tano Hari.',
      bn: 'মঙ্গলম্ ভগবান বিষ্ণুঃ, মঙ্গলম্ গরুড়ধ্বজঃ।\nমঙ্গলম্ পুণ্ডরীকাক্ষঃ, মঙ্গলায় তনো হরিঃ॥',
    },
    verseMeaning: {
      en: 'May the auspicious grace of the Divine bless this sacred union with timeless joy, harmony, and prosperity.',
      bn: 'পরম করুণাময়ের আশীর্বাদে এই পবিত্র বন্ধন চিরন্তন আনন্দ, শান্তি ও সমৃদ্ধিতে ভরে উঠুক।',
    },
    hostLine: {
      en: 'Together with their loving families, the De & Maji households warmly request the pleasure of your gracious presence.',
      bn: 'উভয় পরিবারের স্নেহ ও আশীর্বাদ নিয়ে দে ও মাঝি পরিবার আপনাদের সপরিবার উপস্থিতি একান্তভাবে কামনা করছে।',
    },
  },

  /** Love story timeline milestones */
  loveStory: {
    sectionEyebrow: { en: 'Written in the Stars', bn: 'ভাগ্যের লিখন' },
    sectionTitle: { en: 'Our Love Story', bn: 'আমাদের ভালোবাসার গল্প' },
    milestones: [
      {
        year: { en: '2021', bn: '২০২১' },
        title: { en: 'First Glance at College Street', bn: 'কলেজ স্ট্রিটে প্রথম দেখা' },
        description: {
          en: 'A rainy October afternoon inside an old Kolkata bookshop turned a shared reach for the last copy of Tagore into three hours of coffee and laughter.',
          bn: 'এক বর্ষণমুখর শরতের বিকেলে পুরনো বইয়ের দোকানে রবীন্দ্রনাথের শেষ বইটি খুঁজতে গিয়ে শুরু হয়েছিল আমাদের প্রথম কথোপকথন আর তিন ঘণ্টার আড্ডা।',
        },
      },
      {
        year: { en: '2023', bn: '২০২৩' },
        title: { en: 'Evening Strolls & Shared Dreams', bn: 'সন্ধ্যার হাঁটা ও একসাথে স্বপ্ন দেখা' },
        description: {
          en: 'From quiet tram rides and Hooghly sunsets to discovering a shared love for heritage music, every season felt effortlessly brighter together.',
          bn: 'শান্ত ট্রাম ভ্রমণ, গঙ্গার ধারের সূর্যাস্ত আর পুরনো গানের সুরে একে অপরকে আরও গভীরভাবে চিনে নেওয়া।',
        },
      },
      {
        year: { en: '2025', bn: '২০২৫' },
        title: { en: 'The Question Under Marble Arches', bn: 'শ্বেতপাথরের খিলানে চিরসাথীর অঙ্গীকার' },
        description: {
          en: 'Beneath glowing brass lanterns on a winter evening, surrounded by marigold petals and quiet applause, Tufan asked—and Sukanya smiled yes.',
          bn: 'এক শীতের সন্ধ্যায় প্রদীপের আলো ও গাঁদা ফুলের সুবাসের মাঝে তুফান প্রস্তাব দিল, আর সুকন্যার মিষ্টি হাসিতে শুরু হলো নতুন অধ্যায়।',
        },
      },
      {
        year: { en: '2027', bn: '২০২৭' },
        title: { en: 'Beginning Our Forever', bn: 'চিরকালের পথে যাত্রা' },
        description: {
          en: 'With sacred mantras, conch shells, and the blessings of everyone we hold dear, we step into our forever together.',
          bn: 'শঙ্খধ্বনি, উলুধ্বনি ও পবিত্র মন্ত্রোচ্চারণের মাধ্যমে প্রিয়জনদের আশীর্বাদে শুরু হচ্ছে আমাদের নতুন জীবন।',
        },
      },
    ],
  },

  /** Couple photo gallery (click any photo to open the full-screen lightbox) */
  gallery: {
    sectionEyebrow: { en: 'Timeless Memories', bn: 'স্মৃতির পাতা' },
    sectionTitle: { en: 'Photo Gallery', bn: 'আমাদের ছবির অ্যালবাম' },
    photos: [
      {
        src: '/images/biye/both1.jpeg',
        caption: {
          en: 'Together beneath carved heritage arches',
          bn: 'ঐতিহ্যবাহী খিলানের নিচে একসাথে',
        },
        tag: { en: 'Tufan & Sukanya', bn: 'তুফান ও সুকন্যা' },
      },
      {
        src: '/images/biye/suku9.jpg',
        caption: {
          en: 'Radiant in marigold yellow for Gaye Holud',
          bn: 'গায়ে হলুদের সাজে উজ্জ্বল সুকন্যা',
        },
        tag: { en: 'Haldi Vibes', bn: 'গায়ে হলুদ' },
      },
      {
        src: '/images/biye/tom2.jpeg',
        caption: {
          en: 'A sunlit morning at the marble balcony',
          bn: 'রোদঝলমল শ্বেতপাথরের বারান্দায় তুফান',
        },
        tag: { en: 'The Groom', bn: 'বর' },
      },
      {
        src: '/images/biye/suku2.jpeg',
        caption: {
          en: 'Graceful in emerald & antique gold silk',
          bn: 'পান্না সবুজ ও সোনালি শাড়িতে স্নিগ্ধ সুকন্যা',
        },
        tag: { en: 'Mehendi Vibes', bn: 'মেহেন্দির সাজ' },
      },
    ],
  },

  /**
   * Wedding functions & ceremonies.
   * Each event automatically gets its own animation, explicit date/time,
   * dress code badge (Haldi highlighted with `isHaldi: true`),
   * Add to Calendar button, and Google Maps link.
   */
  /**
   * Wedding functions & ceremonies in strict ASCENDING chronological order
   * (rendered 3 in Row 1 + 2 centered in Row 2).
   * All events are set to Deshbandhu Bhaban, B-Zone, Durgapur.
   * Update any date/time/dressCode right here — changes reflect everywhere automatically.
   */
  events: [
    {
      id: 'mehendi',
      icon: 'Sparkles',
      isHaldi: false,
      title: { en: 'Mehendi', bn: 'মেহেন্দি' },
      subtitle: { en: 'Henna & Festive Afternoon', bn: 'মেহেন্দি ও আনন্দের আসর' },
      date: {
        en: 'Sunday, 28 February 2027',
        bn: 'রবিবার, ২৮ ফেব্রুয়ারি ২০২৭',
      },
      time: { en: 'Time to be announced', bn: 'সময় শীঘ্রই জানানো হবে' },
      isoStart: '2027-02-28T14:00:00+05:30',
      isoEnd: '2027-02-28T17:30:00+05:30',
      venue: {
        en: 'Deshbandhu Bhaban, B-Zone, Durgapur',
        bn: 'দেশবন্ধু ভবন, বি-জোন, দুর্গাপুর',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=H889%2BF8X+Deshbandhu+Bhavan+Sarath+Chandra+Ave+B-Zone+Durgapur+West+Bengal+713205',
      dressCode: {
        en: 'Emerald Green, Ivory or Festive Ethnic',
        bn: 'পান্না সবুজ, আইভরি বা উৎসবের পোশাক',
      },
      description: {
        en: 'Fragrant henna designs, joyful family laughter, and warm festive moments together.',
        bn: 'সুবাসিত মেহেন্দি, পরিবারের আড্ডা ও আনন্দঘন মুহূর্ত—দেশবন্ধু ভবনে।',
      },
    },
    {
      id: 'sangeet',
      icon: 'Music2',
      isHaldi: false,
      title: { en: 'Sangeet', bn: 'সঙ্গীত' },
      subtitle: { en: 'An Evening of Music & Dance', bn: 'গান ও নৃত্যের উৎসব সন্ধ্যা' },
      date: {
        en: 'Sunday, 28 February 2027',
        bn: 'রবিবার, ২৮ ফেব্রুয়ারি ২০২৭',
      },
      time: { en: 'Evening · Time to be announced', bn: 'সন্ধ্যা · সময় শীঘ্রই জানানো হবে' },
      isoStart: '2027-02-28T18:30:00+05:30',
      isoEnd: '2027-02-28T22:30:00+05:30',
      venue: {
        en: 'Deshbandhu Bhaban, B-Zone, Durgapur',
        bn: 'দেশবন্ধু ভবন, বি-জোন, দুর্গাপুর',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=H889%2BF8X+Deshbandhu+Bhavan+Sarath+Chandra+Ave+B-Zone+Durgapur+West+Bengal+713205',
      dressCode: {
        en: 'Ivory, Champagne Gold or Shimmer Ethnic',
        bn: 'আইভরি, সোনালি বা উজ্জ্বল উৎসবের পোশাক',
      },
      description: {
        en: 'Melodies, dance performances, and a luminous evening celebration with loved ones.',
        bn: 'গানের সুর, নৃত্যের ঝংকার এবং প্রিয়জনদের নিয়ে উজ্জ্বল সন্ধ্যার উৎসব।',
      },
    },
    {
      id: 'haldi',
      icon: 'Sun',
      isHaldi: true, // Highlights the card & dress code in warm marigold-gold!
      title: { en: 'Haldi', bn: 'গায়ে হলুদ' },
      subtitle: { en: 'Gaye Holud · Turmeric Ceremony', bn: 'শুভ হলুদ ও মঙ্গল অনুষ্ঠান' },
      date: {
        en: 'Monday, 1 March 2027',
        bn: 'সোমবার, ০১ মার্চ ২০২৭',
      },
      time: { en: 'Morning Ceremony', bn: 'সকালের শুভ অনুষ্ঠান' },
      isoStart: '2027-03-01T09:30:00+05:30',
      isoEnd: '2027-03-01T12:30:00+05:30',
      venue: {
        en: 'Deshbandhu Bhaban, B-Zone, Durgapur',
        bn: 'দেশবন্ধু ভবন, বি-জোন, দুর্গাপুর',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=H889%2BF8X+Deshbandhu+Bhavan+Sarath+Chandra+Ave+B-Zone+Durgapur+West+Bengal+713205',
      dressCode: {
        en: 'Yellow, Marigold & White (Floral Vibes)',
        bn: 'হলুদ, গাঁদা ও সাদা পোশাক',
      },
      dressCodeNote: {
        en: 'Please wear yellow, marigold orange, or ivory white!',
        bn: 'হলুদ, গাঁদা বা সাদা রঙের পোশাক পরুন!',
      },
      description: {
        en: 'Conch shells, uludhwani, marigold showers, and fragrant turmeric blessings.',
        bn: 'শঙ্খধ্বনি, উলুধ্বনি, গাঁদা ফুলের বর্ষণ এবং পবিত্র হলুদের মঙ্গলময় সকাল।',
      },
    },
    {
      id: 'wedding',
      icon: 'Flame',
      isHaldi: false,
      title: { en: 'Wedding', bn: 'শুভ বিবাহ' },
      subtitle: { en: 'Subho Bibaho · Sacred Ceremony', bn: 'পবিত্র বৈদিক বিবাহ অনুষ্ঠান' },
      date: {
        en: 'Monday, 1 March 2027',
        bn: 'সোমবার, ০১ মার্চ ২০২৭',
      },
      time: { en: 'Evening Celebration', bn: 'সন্ধ্যার শুভ লগ্ন' },
      isoStart: '2027-03-01T19:30:00+05:30',
      isoEnd: '2027-03-01T23:59:00+05:30',
      venue: {
        en: 'Deshbandhu Bhaban, B-Zone, Durgapur',
        bn: 'দেশবন্ধু ভবন, বি-জোন, দুর্গাপুর',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=H889%2BF8X+Deshbandhu+Bhavan+Sarath+Chandra+Ave+B-Zone+Durgapur+West+Bengal+713205',
      dressCode: {
        en: 'Traditional Bengali / Royal Indian Formal',
        bn: 'বেনারসি, ধুতি-পাঞ্জাবি বা রাজকীয় পোশাক',
      },
      description: {
        en: 'Subho Drishti, Mala Badal, Saat Paak, and Sindoor Daan with sacred Vedic chants.',
        bn: 'শুভ দৃষ্টি, মালাবদল, সাতপাক এবং সিঁদুরদানের পবিত্র বৈদিক অনুষ্ঠান।',
      },
    },
    {
      id: 'reception',
      icon: 'Crown',
      isHaldi: false,
      title: { en: 'Reception', bn: 'রিসেপশন' },
      subtitle: { en: 'Bou Bhaat · Grand Royal Feast', bn: 'বৌভাত ও রাজকীয় প্রীতিভোজ' },
      date: {
        en: 'Date to be announced',
        bn: 'তারিখ শীঘ্রই জানানো হবে',
      },
      time: { en: 'Evening · Time to be announced', bn: 'সন্ধ্যা · সময় শীঘ্রই জানানো হবে' },
      isoStart: '2027-03-03T19:00:00+05:30',
      isoEnd: '2027-03-03T23:00:00+05:30',
      venue: {
        en: 'Deshbandhu Bhaban, B-Zone, Durgapur',
        bn: 'দেশবন্ধু ভবন, বি-জোন, দুর্গাপুর',
      },
      mapUrl:
        'https://www.google.com/maps/search/?api=1&query=H889%2BF8X+Deshbandhu+Bhavan+Sarath+Chandra+Ave+B-Zone+Durgapur+West+Bengal+713205',
      dressCode: {
        en: 'Regal Ivory, Gold or Maroon Formal',
        bn: 'আইভরি, সোনালি বা মেরুন রাজকীয় পোশাক',
      },
      description: {
        en: 'Welcoming Sukanya with warm blessings, celebration, and a grand royal Bengali feast.',
        bn: 'সুকন্যাকে বরণ করে নেওয়া এবং আশীর্বাদ ও রাজকীয় বাঙালি প্রীতিভোজের আয়োজন।',
      },
    },
  ],

  /** All UI labels in English & Bengali */
  ui: {
    opening: {
      tapToFlip: { en: 'Tap Card to Flip', bn: 'কার্ডটি উল্টাতে ট্যাপ করুন' },
      frontLine: { en: 'Cordially Invited', bn: 'সাদর আমন্ত্রণ' },
      tapSealToUnlock: { en: 'Break the Wax Seal to Enter', bn: 'প্রবেশ করতে মোমের সিলমোহর খুলুন' },
      sealHint: { en: 'Tap the royal seal', bn: 'রাজকীয় সিলমোহরে ট্যাপ করুন' },
      flipBack: { en: 'Flip back', bn: 'আগের পৃষ্ঠায় ফিরুন' },
      entering: { en: 'Seal broken — now scroll to part the curtains…', bn: 'সিলমোহর খোলা হয়েছে — পর্দা খুলতে নিচে স্ক্রোল করুন…' },
      scrollCurtains: {
        en: 'Scroll Slowly to Open the Curtains',
        bn: 'পর্দা খুলতে ধীরে ধীরে নিচে স্ক্রোল করুন',
      },
      tapToOpenCurtains: {
        en: 'Or tap here to open',
        bn: 'অথবা খুলতে এখানে ট্যাপ করুন',
      },
      stepLabel1: { en: 'Step 1 of 3 · Flip Card', bn: 'ধাপ ১/৩ · কার্ড উল্টান' },
      stepLabel2: { en: 'Step 2 of 3 · Break Seal', bn: 'ধাপ ২/৩ · সিলমোহর খুলুন' },
      stepLabel3Hint: {
        en: 'One last surprise inside: scratch the gold foil to reveal the date & countdown.',
        bn: 'ভেতরে শেষ চমক: সোনালি ফয়েল ঘষে তারিখ ও কাউন্টডাউন উন্মোচন করুন।',
      },
    },
    hero: {
      scrollCue: { en: 'Scroll to Explore', bn: 'নিচে স্ক্রোল করুন' },
      revealDateJump: { en: 'Reveal Wedding Date', bn: 'বিবাহের তারিখ উন্মোচন করুন' },
      areGettingMarried: { en: 'Are Getting Married', bn: 'শুভ পরিণয়ে আবদ্ধ হচ্ছেন' },
    },
    couple: {
      sectionEyebrow: { en: 'Two Souls, One Destiny', bn: 'দুটি প্রাণ, এক বন্ধন' },
      sectionTitle: { en: 'The Bride & Groom', bn: 'বর ও কনে পরিচিতি' },
    },
    saveTheDate: {
      sectionEyebrow: { en: 'Step 3 of 3 · Final Reveal', bn: 'ধাপ ৩/৩ · শেষ চমক' },
      sectionTitle: { en: 'Save the Date', bn: 'দিনটি মনে রাখুন' },
      scratchPrompt: {
        en: 'Gently scratch the gold foil to unlock the wedding date & countdown',
        bn: 'বিবাহের তারিখ ও কাউন্টডাউন দেখতে সোনালি ফয়েলটি আলতো করে ঘষুন',
      },
      scratchShort: { en: 'Scratch Here', bn: 'এখানে ঘষুন' },
      skipScratch: { en: 'Tap here to reveal directly', bn: 'সরাসরি দেখতে এখানে ট্যাপ করুন' },
      unlockedBadge: { en: 'Auspicious Date Unlocked', bn: 'শুভ দিনটি উন্মোচিত হয়েছে' },
      countdownLockedTitle: {
        en: 'Countdown Locked',
        bn: 'কাউন্টডাউন লক করা আছে',
      },
      countdownLockedDesc: {
        en: 'Scratch the golden seal above to unlock the live countdown to our wedding day.',
        bn: 'লাইভ কাউন্টডাউন চালু করতে উপরের সোনালি ফয়েলটি ঘষে উন্মোচন করুন।',
      },
      countdownTitle: {
        en: 'Counting Down to Forever',
        bn: 'শুভ মুহূর্তের অপেক্ষায়',
      },
      units: {
        days: { en: 'Days', bn: 'দিন' },
        hours: { en: 'Hours', bn: 'ঘণ্টা' },
        minutes: { en: 'Minutes', bn: 'মিনিট' },
        seconds: { en: 'Seconds', bn: 'সেকেন্ড' },
      },
      weddingBegun: {
        en: 'The auspicious celebration has begun!',
        bn: 'শুভ বিবাহ উৎসব শুরু হয়ে গেছে!',
      },
      addToCalendar: { en: 'Add to Calendar', bn: 'ক্যালেন্ডারে যোগ করুন' },
      googleCalendar: { en: 'Google Calendar', bn: 'গুগল ক্যালেন্ডার' },
      downloadIcs: { en: 'Download .ics', bn: '.ics ফাইল ডাউনলোড' },
      reScratch: { en: 'Reset Foil', bn: 'আবার ঘষে দেখুন' },
    },
    events: {
      sectionEyebrow: { en: 'The Celebrations', bn: 'উৎসবের নির্ঘণ্ট' },
      sectionTitle: { en: 'Wedding Functions & Ceremonies', bn: 'বিবাহের অনুষ্ঠানসমূহ' },
      subtitle: {
        en: 'Every ceremony carries a blessing, a melody, and a dress palette crafted for unforgettable memories.',
        bn: 'প্রতিটি অনুষ্ঠানে রয়েছে আশীর্বাদ, সুরের মূর্ছনা এবং স্মরণীয় সাজপোশাকের রঙিন আয়োজন।',
      },
      haldiHighlightBadge: {
        en: 'Haldi Dress Code Highlight',
        bn: 'গায়ে হলুদের বিশেষ পোশাক',
      },
      dressCodeLabel: { en: 'Dress Code', bn: 'পোশাকের রঙ' },
      getDirections: { en: 'Get Directions', bn: 'পথনির্দেশ দেখুন' },
      addEvent: { en: 'Add to Calendar', bn: 'ক্যালেন্ডারে যোগ করুন' },
      tapToUnroll: { en: 'Tap to Open Scroll', bn: 'খুলতে ট্যাপ করুন' },
      tapToRollUp: { en: 'Fold Scroll', bn: 'গুটিয়ে রাখুন' },
    },
    venue: {
      sectionEyebrow: { en: 'Where Forever Begins', bn: 'অনুষ্ঠানের স্থান' },
      sectionTitle: { en: 'Venue & Directions', bn: 'ভেন্যু ও গুগল ম্যাপ পথনির্দেশ' },
      tapMapHint: {
        en: 'Tap image to open Google Maps',
        bn: 'গুগল ম্যাপ খুলতে ছবিতে ট্যাপ করুন',
      },
      openMapsButton: { en: 'Open in Google Maps', bn: 'গুগল ম্যাপে খুলুন' },
    },
    gallery: {
      tapToZoom: { en: 'Tap to view full screen', bn: 'বড় করে দেখতে ট্যাপ করুন' },
      closeLightbox: { en: 'Close', bn: 'বন্ধ করুন' },
    },
    footer: {
      closingQuote: {
        en: 'Your presence and blessings are the greatest gift we could ever ask for.',
        bn: 'আপনাদের সপরিবার উপস্থিতি ও আশীর্বাদই আমাদের সবচেয়ে বড় উপহার।',
      },
      backToTop: { en: 'Back to Top', bn: 'উপরে ফিরে যান' },
      withLove: { en: 'With love from both families', bn: 'উভয় পরিবারের সশ্রদ্ধ ভালোবাসাসহ' },
    },
  },
};
