import {asmaReel, duaReel, geminiReel, textReel} from './builders';
import {veo, veoVoice} from './prompt';
import type {Reel} from './types';

const HADITH_NUMBERING =
  'হাদিস নম্বর আন্তর্জাতিকভাবে প্রচলিত গণনা অনুযায়ী (বুখারি: ফাতহুল বারি; মুসলিম: মুহাম্মাদ ফুয়াদ আব্দুল বাকি)। বাংলাদেশের ইসলামিক ফাউন্ডেশন বা অন্য বাংলা সংস্করণে নম্বর আলাদা হতে পারে।';

export const reels: Reel[] = [
  asmaReel({
    id: 'reel01',
    theme: 'gold',
    number: 1,
    title: 'আর-রহমান: পরম দয়াময়',
    count: '১',
    arabic: 'الرَّحْمٰنُ',
    bangla: 'আর-রহমান',
    meaning: 'পরম দয়াময়',
    explain: 'যিনি সবাইকে অনেক দয়া করেন',
    ayah: {
      arabic: 'الرَّحْمٰنِ الرَّحِيمِ',
      meaning: 'যিনি পরম দয়াময়, অতি দয়ালু',
      source: 'সূরা আল-ফাতিহা, আয়াত ২',
      note: 'নামাজে সূরা ফাতিহায় আমরা এই আয়াত পড়ি, এখানেই আছে আর-রহমান নাম',
      // quran.com counts the basmala as 1:1, so this ayah is 1:3 there
      quran: {ref: '1:3'},
      spokenMeaning: false,
    },
    nameAyah: {ref: '55:1', source: 'সূরা আর-রহমান, আয়াত ১ (৫৫:১)'},
    narration: {
      intro: 'আল্লাহর সুন্দর নামগুলোর একটি।',
      meaning: 'এর অর্থ, পরম দয়াময়।',
      ayah: 'নামাজে সূরা ফাতিহায় আমরা এই আয়াত পড়ি, এখানেই আছে আর-রহমান নাম।',
    },
    scenes: [
      {
        art: 'sunrise-hills',
        sound: 'morning-birds',
        look: 'কুয়াশা ঢাকা সবুজ পাহাড়ের ওপারে সূর্যোদয়, সোনালি আলো ধীরে ধীরে ছড়িয়ে পড়ছে',
        prompt: veo(
          'A golden sunrise over layers of misty green hills. The sun slowly rises from behind the far hill and warm light spreads across the valley, soft fog drifting between the hills.',
          'a soft morning breeze and faint distant birdsong',
        ),
        tint: ['#F3C77B', '#2F5D47'],
      },
      {
        art: 'forest-stream',
        sound: 'stream',
        look: 'বনের সবুজ পাতার ফাঁক দিয়ে নরম রোদ, সামনে পাথরের ওপর দিয়ে বয়ে যাওয়া স্বচ্ছ ছোট নদী',
        prompt: veo(
          'Warm sunbeams streaming through the green leaves of a quiet forest. In the foreground a small clear stream flows gently over smooth round stones, sparkling in the light.',
          'gently flowing stream water and leaves rustling in a light breeze',
        ),
        tint: ['#B9D98F', '#1F4D3A'],
      },
      {
        art: 'rain-field-clear',
        sound: 'rain',
        look: 'বিস্তীর্ণ সবুজ ধানক্ষেতে হালকা বৃষ্টি, তারপর মেঘ সরে উষ্ণ আলো',
        prompt: veo(
          'Light gentle rain falling over a wide green rice field. Soft grey clouds slowly part and warm sunlight begins to shine through, making the wet rice leaves glow.',
          'soft steady rain and light wind',
        ),
        tint: ['#A9BDB3', '#2E5A3E'],
      },
    ],
    sources: [
      'নাম الرَّحْمٰنُ: সূরা আল-ফাতিহা আয়াত ২ (বিসমিল্লাহ ছাড়া গণনায়; মদিনার মুসহাফে ১:৩), সূরা আর-রহমান ৫৫:১ (আরও বহু জায়গায়)',
      'ব্যাখ্যার ভিত্তি "তাঁর দয়া সবকিছুকে ঘিরে আছে": সূরা আল-আ\'রাফ ৭:১৫৬ — وَرَحْمَتِي وَسِعَتْ كُلَّ شَيْءٍ',
    ],
    checklist: [
      'নামের আরবি বানান ও হরকত: الرَّحْمٰنُ',
      'আয়াতের আরবি মুসহাফের সাথে মিলানো: الرَّحْمٰنِ الرَّحِيمِ (আল-ফাতিহা আয়াত ২)',
      'বাংলা উচ্চারণ: আর-রহমান',
      'অর্থ: পরম দয়াময় · আয়াতের অর্থ: যিনি পরম দয়াময়, অতি দয়ালু',
      'ব্যাখ্যা "যিনি সবাইকে অনেক দয়া করেন" (৭:১৫৬ এর আলোকে) ঠিক আছে কি না',
    ],
    unsure: [
      'আল-ফাতিহার আয়াত নম্বর: বাংলাদেশে প্রচলিত গণনায় বিসমিল্লাহ আলাদা, তাই এটা আয়াত ২ (রিলে এটাই লেখা)। মদিনার মুসহাফে বিসমিল্লাহ আয়াত ১ ধরা হয়, সেখানে এটা ১:৩।',
    ],
  }),

  duaReel({
    id: 'reel02',
    theme: 'gold',
    number: 2,
    title: 'জ্ঞান বাড়ানোর দোয়া',
    count: '১',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    bangla: 'রাব্বি যিদনি ইলমা',
    meaning: 'হে আমার রব, আমার জ্ঞান বাড়িয়ে দাও',
    source: 'সূরা ত্ব-হা, আয়াত ১১৪',
    // the last three words of 20:114, where the ayah ends
    quran: {ref: '20:114', words: [15, 17]},
    narration: {
      meaning: 'এর অর্থ, হে আমার রব, আমার জ্ঞান বাড়িয়ে দাও।',
      closing: 'পড়তে বসার আগে এই দোয়াটা পড়বে।',
    },
    scenes: [
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'সোনালি বিকেলে বাতাসে দোল খাওয়া লম্বা ঘাসের মাঠ',
        prompt: veo('A wide meadow of tall grass swaying gently in the wind at golden hour, warm low sunlight shining through the grass tips.', 'wind moving through the grass'),
        tint: ['#F0C987', '#5B6B3A'],
      },
      {
        art: 'rose-garden',
        sound: 'morning-birds',
        look: 'সকালের আলোয় শিশিরভেজা গোলাপি আর সাদা ফুলের বাগান',
        prompt: veo('A garden of soft pink and white roses covered in morning dew, petals moving very slightly in the breeze, warm morning light.', 'light breeze and faint distant birdsong'),
        tint: ['#F6D5DC', '#4F6A4A'],
      },
    ],
    sources: [
      'সূরা ত্ব-হা ২০:১১৪ — ... وَقُل رَّبِّ زِدْنِي عِلْمًا ("আর বলুন, হে আমার রব, আমার জ্ঞান বাড়িয়ে দিন")',
    ],
    checklist: [
      'আরবি ও হরকত: رَبِّ زِدْنِي عِلْمًا (আয়াতে আগে وَقُل আছে, রিলে শুধু দোয়ার অংশ)',
      'বাংলা উচ্চারণ: রাব্বি যিদনি ইলমা',
      'অর্থ: হে আমার রব, আমার জ্ঞান বাড়িয়ে দাও',
      'সূত্র: সূরা ত্ব-হা, আয়াত ১১৪',
      'তিলাওয়াত (শব্দ ১৫–১৭) ঠিক জায়গা থেকে শুরু হয়েছে কি না',
    ],
    unsure: [
      'আয়াতে আল্লাহ নবীজিকে ﷺ বলতে বলেছেন "বলুন, হে আমার রব…"; এখানে বাচ্চাদের জন্য সরাসরি দোয়া হিসেবে দেওয়া হয়েছে, যেভাবে সাধারণত শেখানো হয়।',
      'কারি "ওয়া কুর-রাব্বি" টানা পড়েন; তিলাওয়াত "রাব্বি" থেকে কাটা, শুরুটা একটু হঠাৎ লাগতে পারে।',
    ],
  }),

  textReel({
    id: 'reel03',
    theme: 'sky',
    number: 3,
    kind: 'ayah',
    title: 'কষ্টের সাথেই স্বস্তি',
    kicker: 'ছোট আয়াত · ১',
    arabic: 'إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    meaning: 'নিশ্চয়ই কষ্টের সাথেই আছে স্বস্তি।',
    source: 'সূরা আশ-শারহ, আয়াত ৬ (৯৪:৬)',
    quran: {ref: '94:6'},
    note: 'ঠিক আগের আয়াতেও (৯৪:৫) একই কথা এসেছে',
    narration: {intro: 'কঠিন সময়ে, মনে রাখার মতো একটি আয়াত।', meaning: 'নিশ্চয়ই, কষ্টের সাথেই আছে স্বস্তি।', source: 'সূরা আশ-শারহ, ছয় নম্বর আয়াত।', note: 'আল্লাহ এই কথাটি, পরপর দুবার বলেছেন।'},
    scenes: [
      {
        art: 'storm-mountains',
        sound: 'mountain-wind',
        look: 'পাহাড়ের ওপর ঘন ধূসর মেঘ, ধীরে চলছে',
        prompt: veo('Heavy dark grey clouds slowly moving over a quiet mountain range, the light dim and moody, calm and not frightening.', 'low wind and a very distant soft rumble of thunder'),
        tint: ['#6F7C86', '#2C3A44'],
      },
      {
        art: 'clouds-part',
        sound: 'wind',
        look: 'মেঘ সরে যাচ্ছে, ফাঁক দিয়ে সূর্যের আলোর রেখা নামছে',
        prompt: veo('The dark clouds slowly part over green mountains and bright rays of sunlight beam down through the gap, lighting up the valley.', 'gentle wind'),
        tint: ['#D9D2B8', '#3A5A4C'],
      },
      {
        art: 'rainbow-valley',
        sound: 'morning-birds',
        look: 'বৃষ্টির পর সবুজ উপত্যকার ওপর রংধনু',
        prompt: veo('A soft rainbow over a fresh green valley right after rain, drops glistening on the grass, clear blue sky returning.', 'dripping water and soft breeze'),
        tint: ['#BFDCEB', '#3F7051'],
      },
    ],
    sources: ['সূরা আশ-শারহ (আল-ইনশিরাহ) ৯৪:৬; আগের আয়াত ৯৪:৫ — فَإِنَّ مَعَ الْعُسْرِ يُسْرًا'],
    checklist: ['আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো: إِنَّ مَعَ الْعُسْرِ يُسْرًا', 'বাংলা অর্থ', 'সূরার নাম ও আয়াত নম্বর ৯৪:৬', 'নোট "আগের আয়াতেও একই কথা" ঠিক আছে কি না'],
  }),

  duaReel({
    id: 'reel04',
    theme: 'orange',
    number: 4,
    title: 'বাবা-মায়ের জন্য দোয়া',
    count: '২',
    arabic: 'رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    bangla: 'রাব্বির হামহুমা কামা রাব্বাইয়ানি সাগিরা',
    meaning: 'হে আমার রব, তাঁদের প্রতি দয়া করো, যেমন তাঁরা ছোটবেলায় আমাকে লালন-পালন করেছেন',
    source: 'সূরা আল-ইসরা (বনি ইসরাইল), আয়াত ২৪',
    // the last five words of 17:24, where the ayah ends
    quran: {ref: '17:24', words: [8, 12]},
    narration: {
      meaning: 'এর অর্থ, হে আমার রব, তাঁদের প্রতি দয়া করো, যেমন তাঁরা ছোটবেলায় আমাকে লালন-পালন করেছেন।',
      closing: 'প্রতিদিন বাবা-মায়ের জন্য এই দোয়াটা পড়বে।',
    },
    scenes: [
      {
        art: 'clear-stream',
        sound: 'stream',
        look: 'পাহাড়ি ছড়ায় পাথরের ওপর দিয়ে স্বচ্ছ পানি বয়ে যাচ্ছে',
        prompt: veo('Crystal clear water flowing over smooth stones in a shallow mountain stream, sunlight sparkling on the surface, close and calm.', 'clear flowing water'),
        tint: ['#CDE7EA', '#2F5B5E'],
      },
      {
        art: 'dew-leaves',
        sound: 'morning-birds',
        look: 'ভোরে সবুজ পাতার ওপর শিশিরবিন্দু, ধীরে গড়িয়ে পড়ছে',
        prompt: veo('Macro shot of fresh dew drops on bright green leaves at early morning, one drop slowly rolling down the leaf, soft sunlight behind.', 'quiet morning air and faint distant birdsong'),
        tint: ['#D8EBC4', '#2D5A3A'],
      },
      {
        art: 'rain-lake',
        sound: 'rain-water',
        look: 'শান্ত হ্রদের পানিতে বৃষ্টির ফোঁটা, ছোট ছোট বৃত্ত',
        prompt: veo('Soft rain falling on the still surface of a calm lake, gentle rings spreading on the water, misty green shore in the background.', 'soft rain on water'),
        tint: ['#B8CBD0', '#2C4A4F'],
      },
    ],
    sources: [
      'সূরা আল-ইসরা ১৭:২৪ — وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
    ],
    checklist: [
      'আরবি ও হরকত: رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا (আয়াতে আগে وَقُل আছে, রিলে শুধু দোয়ার অংশ)',
      'বাংলা উচ্চারণ: রাব্বির হামহুমা কামা রাব্বাইয়ানি সাগিরা',
      'অর্থ: হে আমার রব, তাঁদের প্রতি দয়া করো, যেমন তাঁরা ছোটবেলায় আমাকে লালন-পালন করেছেন',
      'সূত্র: সূরা আল-ইসরা, আয়াত ২৪',
      'তিলাওয়াত (শব্দ ৮–১২) ঠিক জায়গা থেকে শুরু হয়েছে কি না',
    ],
    unsure: [
      'কারি "ওয়া কুর-রাব্বি" টানা পড়েন; তিলাওয়াত "রাব্বি" থেকে কাটা, শুরুটা একটু হঠাৎ লাগতে পারে।',
    ],
  }),

  asmaReel({
    id: 'reel05',
    theme: 'rose',
    number: 5,
    title: 'আল-খালিক: সৃষ্টিকর্তা',
    count: '২',
    arabic: 'الْخَالِقُ',
    bangla: 'আল-খালিক',
    meaning: 'সৃষ্টিকর্তা',
    explain: 'যিনি সবকিছু অস্তিত্বে এনেছেন',
    ayah: {arabic: 'هُوَ اللّٰهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ', meaning: 'তিনিই আল্লাহ, সৃষ্টিকর্তা, উদ্ভাবক, রূপদাতা', source: 'সূরা আল-হাশর ৫৯:২৪ (আয়াতের অংশ)', quran: {ref: '59:24', words: [1, 5]}},
    narration: {intro: 'আল্লাহর সুন্দর নামগুলোর একটি।', meaning: 'এর অর্থ, সৃষ্টিকর্তা।', ayah: 'সূরা আল-হাশর, চব্বিশ নম্বর আয়াত।'},
    scenes: [
      {
        art: 'snow-peaks',
        sound: 'mountain-wind',
        look: 'ভোরের আলোয় বরফঢাকা পাহাড়চূড়া',
        prompt: veo('Snow-capped mountain peaks glowing pink and gold in the first light of dawn, thin clouds drifting below the peaks.', 'cold mountain wind'),
        tint: ['#F2C6B4', '#34465E'],
      },
      {
        art: 'wildflowers',
        sound: 'wind',
        look: 'বাতাসে দোলা রঙিন বুনো ফুলের মাঠ',
        prompt: veo('A field of colourful wildflowers swaying softly in the breeze on a sunny hillside, shallow depth of field, blue sky above.', 'light breeze through flowers'),
        tint: ['#F4D9E4', '#4E6B3C'],
      },
      {
        art: 'starry-hills',
        sound: 'night',
        look: 'পাহাড়ের ওপর তারাভরা রাতের আকাশ, ছায়াপথ ধীরে ঘুরছে',
        prompt: veo('A clear starry night sky with the Milky Way slowly turning above the dark silhouette of hills, time-lapse, deep blue tones.', 'quiet night air and soft crickets'),
        tint: ['#2B3A67', '#0E1530'],
      },
    ],
    sources: ['সূরা আল-হাশর ৫৯:২৪ — هُوَ اللّٰهُ الْخَالِقُ الْبَارِئُ الْمُصَوِّرُ لَهُ الْأَسْمَاءُ الْحُسْنٰى'],
    checklist: ['নামের আরবি ও হরকত: الْخَالِقُ', 'আয়াতাংশের আরবি মুসহাফের সাথে মিলানো', 'অর্থ: সৃষ্টিকর্তা · আল-বারি = উদ্ভাবক · আল-মুসাওয়ির = রূপদাতা', 'সূত্র ৫৯:২৪'],
    unsure: ['শব্দে ঝিঁঝিঁর ডাক রেখেছি (কীটপতঙ্গ দেখা যাবে না)। না চাইলে প্রম্পট থেকে "soft crickets" মুছে দেবো।'],
  }),

  duaReel({
    id: 'reel06',
    theme: 'violet',
    number: 6,
    title: 'কঠিন কাজের আগের দোয়া',
    count: '৩',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي',
    bangla: 'রাব্বিশ রাহলি সাদরি',
    meaning: 'হে আমার রব, আমার বুক প্রশস্ত করে দাও (মন খুলে দাও)',
    source: 'সূরা ত্ব-হা, আয়াত ২৫',
    // words 2-5 of 20:25 ("qala" left out), where the ayah ends
    quran: {ref: '20:25', words: [2, 5]},
    narration: {
      meaning: 'এর অর্থ, হে আমার রব, আমার মন খুলে দাও।',
      closing: 'ভয় লাগলে বা কঠিন কাজের আগে, এই দোয়াটা পড়বে।',
    },
    scenes: [
      {
        art: 'dusk-lake',
        sound: 'night',
        look: 'সন্ধ্যায় শান্ত হ্রদে ডুবন্ত সূর্যের আলো',
        prompt: veo('A calm lake at dusk, the setting sun glowing softly on the water, purple and orange sky slowly darkening.', 'quiet evening air and soft lapping water'),
        tint: ['#B07A8C', '#2E3358'],
      },
      {
        art: 'moon-clouds',
        sound: 'night',
        look: 'চাঁদের আলোয় ধীরে ভেসে যাওয়া মেঘ',
        prompt: veo('Soft clouds drifting slowly across a bright full moon in a dark blue night sky, silver light on the cloud edges.', 'gentle night wind'),
        tint: ['#4B5C8C', '#121A38'],
      },
      {
        art: 'night-river',
        sound: 'stream',
        look: 'চাঁদের আলোয় বনের মাঝ দিয়ে বয়ে যাওয়া নদী',
        prompt: veo('A quiet river winding through a dark forest under a bright moon and stars, moonlight shimmering on the water.', 'softly flowing water at night'),
        tint: ['#2E4078', '#0B1230'],
      },
    ],
    sources: [
      'সূরা ত্ব-হা ২০:২৫ — قَالَ رَبِّ اشْرَحْ لِي صَدْرِي; ফিরআউনের কাছে যাওয়ার আগে মূসা (আ.) এই দোয়া করেছিলেন',
    ],
    checklist: [
      'আরবি ও হরকত: رَبِّ اشْرَحْ لِي صَدْرِي (আয়াতে আগে قَالَ আছে, রিলে শুধু দোয়ার অংশ)',
      'বাংলা উচ্চারণ: রাব্বিশ রাহলি সাদরি',
      'অর্থ: হে আমার রব, আমার বুক প্রশস্ত করে দাও (মন খুলে দাও)',
      'সূত্র: সূরা ত্ব-হা, আয়াত ২৫',
      'বাচ্চাদের জন্য "ভয় লাগলে বা কঠিন কাজের আগে" পড়ার কথা বলা ঠিক আছে কি না',
    ],
    unsure: [
      'কারি "কালা রাব্বি" টানা পড়েন; তিলাওয়াত "রাব্বি" থেকে কাটা, শুরুটা একটু হঠাৎ লাগতে পারে।',
    ],
  }),

  textReel({
    id: 'reel07',
    theme: 'teal',
    number: 7,
    kind: 'ayah',
    title: 'আল্লাহর স্মরণে অন্তরের প্রশান্তি',
    kicker: 'ছোট আয়াত · ২',
    arabic: 'أَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوبُ',
    meaning: 'জেনে রাখো, আল্লাহর স্মরণেই অন্তর প্রশান্ত হয়।',
    source: 'সূরা আর-রা\'দ ১৩:২৮ (আয়াতের শেষ অংশ)',
    note: 'সহজ কথায়: আল্লাহকে মনে করলে মন শান্ত হয়',
    quran: {ref: '13:28', words: [7, 11]},
    narration: {intro: 'মন খারাপ লাগলে বা ভয় পেলে, এই আয়াতটা মনে রাখবে।', meaning: 'এর মানে, আল্লাহকে মনে করলে, মন শান্ত হয়ে যায়।', source: 'সূরা আর-রা\'দ, আটাশ নম্বর আয়াত।'},
    scenes: [
      {
        art: 'bluehour-lake',
        sound: 'night',
        look: 'নীলাভ সন্ধ্যায় স্থির হ্রদে পাহাড়ের প্রতিচ্ছবি',
        prompt: veo('A perfectly still mountain lake at blue hour, the mountains mirrored on the glassy water, very calm.', 'near silence with very soft water lapping'),
        tint: ['#9FB5D3', '#25344F'],
      },
      {
        art: 'misty-lake',
        sound: 'morning-birds',
        look: 'ভোরে বনের মাঝে হ্রদের ওপর কুয়াশা ভাসছে',
        prompt: veo('Morning mist floating slowly over a quiet forest lake at dawn, pine trees on the shore, soft pale light.', 'quiet morning air and faint distant birdsong'),
        tint: ['#D5DDD6', '#3D5649'],
      },
      {
        art: 'clouds-valley',
        sound: 'wind',
        look: 'উপত্যকার ওপর দিয়ে ধীরে ভেসে যাওয়া সাদা মেঘ',
        prompt: veo('White fluffy clouds drifting slowly over a wide green valley, time-lapse, cloud shadows moving gently across the land.', 'soft wind'),
        tint: ['#CFE1EF', '#4B6E4F'],
      },
    ],
    sources: ['সূরা আর-রা\'দ ১৩:২৮ — الَّذِينَ آمَنُوا وَتَطْمَئِنُّ قُلُوبُهُمْ بِذِكْرِ اللّٰهِ ۗ أَلَا بِذِكْرِ اللّٰهِ تَطْمَئِنُّ الْقُلُوبُ'],
    checklist: ['আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো', 'বাংলা অর্থ', 'সূত্র ১৩:২৮ (শেষ অংশ)'],
  }),

  textReel({
    id: 'reel08',
    theme: 'peach',
    number: 8,
    kind: 'ayah',
    title: 'আল্লাহ কাদের ভালোবাসেন',
    kicker: 'ছোট আয়াত · ৩',
    arabic: 'وَاللّٰهُ يُحِبُّ الْمُحْسِنِينَ',
    meaning: 'আর আল্লাহ সৎকর্মশীলদের ভালোবাসেন।',
    source: 'সূরা আলে ইমরান, আয়াত ১৩৪',
    note: 'তাই আমরাও সবসময় ভালো কাজ করবো',
    // the qari pauses after "ani-n-nas" (waqf mark), so the cut starts cleanly; the ayah ends here
    quran: {ref: '3:134', words: [11, 13]},
    narration: {
      intro: 'আল্লাহ কাদের ভালোবাসেন, জানো?',
      meaning: 'যারা ভালো কাজ করে, আল্লাহ তাদের ভালোবাসেন।',
      source: 'সূরা আলে ইমরান, একশো চৌত্রিশ নম্বর আয়াত।',
      note: 'তাই আমরাও, সবসময় ভালো কাজ করবো।',
    },
    scenes: [
      {
        art: 'lone-tree',
        sound: 'leaves',
        look: 'সবুজ মাঠের মাঝে একা দাঁড়িয়ে থাকা বড় ছায়াঘেরা গাছ',
        prompt: veo('A single large leafy tree standing in a green meadow on a sunny morning, its branches moving gently in the breeze.', 'wind in the leaves and faint distant birdsong'),
        tint: ['#CBE3B6', '#35603C'],
      },
      {
        art: 'canopy',
        sound: 'leaves',
        look: 'নিচ থেকে গাছের ডালপালা আর পাতার ফাঁকে আকাশ',
        prompt: veo('Looking straight up into the green canopy of a tall tree, sunlight flickering through the moving leaves against a blue sky.', 'leaves rustling'),
        tint: ['#BFE0A8', '#2C5434'],
      },
      {
        art: 'orange-tree',
        sound: 'morning-birds',
        look: 'পাকা ফলে ভরা গাছের ডাল, হালকা রোদ',
        prompt: veo('Branches of a fruit tree heavy with ripe oranges glowing in soft afternoon sunlight, leaves moving slightly in the wind.', 'gentle breeze'),
        tint: ['#F4D29A', '#3E5E34'],
      },
    ],
    sources: ['সূরা আলে ইমরান ৩:১৩৪ — ... وَالْعَافِينَ عَنِ النَّاسِ ۗ وَاللّٰهُ يُحِبُّ الْمُحْسِنِينَ'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: وَاللّٰهُ يُحِبُّ الْمُحْسِنِينَ',
      'অনুবাদ: আর আল্লাহ সৎকর্মশীলদের ভালোবাসেন',
      'বাচ্চাদের জন্য সহজ কথা: "যারা ভালো কাজ করে, আল্লাহ তাদের ভালোবাসেন" ঠিক আছে কি না',
      'সূত্র: সূরা আলে ইমরান, আয়াত ১৩৪ (শেষ অংশ)',
    ],
    unsure: ['"মুহসিনীন" শব্দের অর্থ সৎকর্মশীল / যারা সুন্দরভাবে ভালো কাজ করে; বাচ্চাদের জন্য সহজ করে "যারা ভালো কাজ করে" বলা হয়েছে।'],
  }),

  asmaReel({
    id: 'reel09',
    theme: 'lime',
    number: 9,
    title: 'আর-রাযযাক: রিজিকদাতা',
    count: '৩',
    arabic: 'الرَّزَّاقُ',
    bangla: 'আর-রাযযাক',
    meaning: 'রিজিকদাতা',
    explain: 'যিনি সবাইকে খাবার আর সবকিছু দেন',
    ayah: {arabic: 'إِنَّ اللّٰهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ', meaning: 'নিশ্চয়ই আল্লাহই রিজিকদাতা, প্রবল শক্তির অধিকারী, পরাক্রমশালী।', source: 'সূরা আয-যারিয়াত, আয়াত ৫৮', note: 'আমাদের খাবার, পানি, সবকিছু আল্লাহই দেন', quran: {ref: '51:58'}, spokenMeaning: false},
    narration: {intro: 'আল্লাহর সুন্দর নামগুলোর একটি।', meaning: 'এর অর্থ, রিজিকদাতা।', ayah: 'আমাদের খাবার, পানি, সবকিছু, আল্লাহই দেন।'},
    scenes: [
      {
        art: 'rain-paddy',
        sound: 'rain',
        look: 'সবুজ ধানক্ষেতে নরম বৃষ্টি',
        prompt: veo('Soft rain falling on bright green rice paddies, drops landing on the young rice leaves, misty hills far away.', 'gentle rain'),
        tint: ['#BFD7B0', '#2E5A3A'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'সোনালি পাকা ধানের শিষ বাতাসে দুলছে',
        prompt: veo('Golden ripe rice stalks heavy with grain swaying in the wind at sunset, warm light, close shot.', 'wind through the rice field'),
        tint: ['#F2CF83', '#7A6230'],
      },
      {
        art: 'mango-tree',
        sound: 'leaves',
        look: 'পাকা আমে ভরা গাছের ডাল, পাতার ফাঁকে রোদ',
        prompt: veo('Ripe mangoes hanging from a leafy mango tree branch, sunlight filtering through the leaves, gentle movement in the breeze.', 'soft breeze and faint distant birdsong'),
        tint: ['#E9D58E', '#3C5C2F'],
      },
    ],
    sources: ['সূরা আয-যারিয়াত ৫১:৫৮ — إِنَّ اللّٰهَ هُوَ الرَّزَّاقُ ذُو الْقُوَّةِ الْمَتِينُ'],
    checklist: ['নামের আরবি ও হরকত: الرَّزَّاقُ', 'আয়াতের আরবি মুসহাফের সাথে মিলানো', 'বাংলা উচ্চারণ: আর-রাযযাক', 'অর্থ ও আয়াতের অনুবাদ', 'সূত্র ৫১:৫৮'],
  }),

  textReel({
    id: 'reel10',
    theme: 'mint',
    number: 10,
    kind: 'ayah',
    title: 'পানি থেকে সব প্রাণ',
    kicker: 'ছোট আয়াত · ৪',
    arabic: 'وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ',
    meaning: 'আর আমি পানি থেকে প্রত্যেক জীবন্ত জিনিস সৃষ্টি করেছি।',
    source: 'সূরা আল-আম্বিয়া, আয়াত ৩০',
    note: 'তাই আমরা পানি নষ্ট করবো না',
    // between two waqf marks; the qari pauses before it
    quran: {ref: '21:30', words: [11, 16]},
    narration: {
      intro: 'বৃষ্টির পানি কত দামি, জানো?',
      meaning: 'আল্লাহ পানি থেকে, সব জীবন্ত জিনিস বানিয়েছেন।',
      source: 'সূরা আল-আম্বিয়া, ত্রিশ নম্বর আয়াত।',
      note: 'তাই আমরা, পানি নষ্ট করবো না।',
    },
    scenes: [
      {
        art: 'rain-forest',
        sound: 'rain',
        look: 'কুয়াশা ঢাকা পাহাড়ি বনে নরম বৃষ্টি',
        prompt: veo('Gentle rain falling over a misty green hill forest, layers of trees fading into soft fog.', 'soft steady rain on leaves'),
        tint: ['#A2B2AA', '#22402F'],
      },
      {
        art: 'rain-river',
        sound: 'rain-water',
        look: 'সবুজ মাঠের মাঝ দিয়ে বয়ে যাওয়া নদীতে বৃষ্টি',
        prompt: veo('Light rain falling on a calm river winding through green fields, rings spreading on the water, soft grey sky.', 'rain falling on water'),
        tint: ['#AEBBBE', '#5D8A60'],
      },
      {
        art: 'rain-meadow',
        sound: 'rain',
        look: 'ফুলের মাঠে বৃষ্টি, তারপর মেঘ সরে আলো',
        prompt: veo('Soft rain over a green meadow dotted with small white and yellow flowers, clouds slowly parting and warm light returning.', 'gentle rain and a light breeze'),
        tint: ['#C3CBC6', '#5F9358'],
      },
    ],
    sources: ['সূরা আল-আম্বিয়া ২১:৩০ — ... فَفَتَقْنَاهُمَا ۖ وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ ۖ أَفَلَا يُؤْمِنُونَ'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: وَجَعَلْنَا مِنَ الْمَاءِ كُلَّ شَيْءٍ حَيٍّ',
      'অনুবাদ: আর আমি পানি থেকে প্রত্যেক জীবন্ত জিনিস সৃষ্টি করেছি',
      'বাচ্চাদের জন্য সহজ কথা ও শিক্ষা ("পানি নষ্ট করবো না") ঠিক আছে কি না',
      'সূত্র: সূরা আল-আম্বিয়া, আয়াত ৩০ (আয়াতের অংশ)',
    ],
    unsure: ['তিলাওয়াত আয়াতের মাঝখান থেকে (শব্দ ১১–১৬); শুরুতে কারি থামেন, শেষে টানা পড়েন, তাই শেষে আওয়াজ নরমভাবে মিলিয়ে দেওয়া হয়েছে।'],
  }),

  textReel({
    id: 'reel11',
    theme: 'coral',
    number: 11,
    kind: 'ayah',
    title: 'আমাকে স্মরণ করো',
    kicker: 'ছোট আয়াত · ৫',
    arabic: 'فَاذْكُرُونِي أَذْكُرْكُمْ',
    meaning: 'সুতরাং তোমরা আমাকে স্মরণ করো, আমিও তোমাদের স্মরণ করব।',
    source: 'সূরা আল-বাকারা, আয়াত ১৫২',
    note: 'তাই আমরা সবসময় আল্লাহকে মনে করবো',
    quran: {ref: '2:152', words: [1, 2]},
    narration: {intro: 'আল্লাহ আমাদের, একটা সুন্দর কথা বলেছেন।', meaning: 'তোমরা আমাকে মনে করো, আমিও তোমাদের মনে রাখবো।', source: 'সূরা আল-বাকারা, একশো বাহান্ন নম্বর আয়াত।', note: 'তাই আমরা, সবসময় আল্লাহকে মনে করবো।'},
    scenes: [
      {
        art: 'starry-lake',
        sound: 'night',
        look: 'পাহাড়ি হ্রদের ওপর তারাভরা রাতের আকাশ',
        prompt: veo('A deep starry night sky over a calm mountain lake, stars reflected on the water, slow time-lapse of the stars moving.', 'quiet night with soft water'),
        tint: ['#2A3765', '#0B1229'],
      },
      {
        art: 'desert-night',
        sound: 'night',
        look: 'তারাভরা আকাশের নিচে মরুভূমির বালিয়াড়ি',
        prompt: veo('Gentle sand dunes under a vast starry night sky with a thin moon, the Milky Way glowing above, very still.', 'very soft desert night wind'),
        tint: ['#18224A', '#2A2232'],
      },
      {
        art: 'fajr-horizon',
        sound: 'morning-birds',
        look: 'ভোরের আগে দিগন্তে প্রথম আলো (ফজরের সময়)',
        prompt: veo('The first light of dawn appearing on the horizon over quiet hills, deep blue sky slowly turning orange and pink, a few stars fading.', 'still early morning air and very faint distant birdsong'),
        tint: ['#F0B48A', '#2A3456'],
      },
    ],
    sources: ['সূরা আল-বাকারা ২:১৫২ — فَاذْكُرُونِي أَذْكُرْكُمْ وَاشْكُرُوا لِي وَلَا تَكْفُرُونِ'],
    checklist: ['আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো', 'বাংলা অর্থ', 'সূত্র ২:১৫২ (আয়াতের প্রথম অংশ)'],
  }),

  textReel({
    id: 'reel12',
    theme: 'sky',
    number: 12,
    kind: 'ayah',
    title: 'মুমিনরা সবাই ভাই ভাই',
    kicker: 'ছোট আয়াত · ৬',
    arabic: 'إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ',
    meaning: 'নিশ্চয়ই মুমিনরা পরস্পর ভাই ভাই।',
    source: 'সূরা আল-হুজুরাত, আয়াত ১০',
    note: 'তাই আমরা ঝগড়া না করে মিলেমিশে থাকবো',
    // from the start of 49:10; the qari reads on, so the end fades
    quran: {ref: '49:10', words: [1, 3]},
    narration: {
      intro: 'বন্ধুদের সাথে, কেমন থাকবো জানো?',
      meaning: 'মুমিনরা সবাই, ভাই ভাই।',
      source: 'সূরা আল-হুজুরাত, দশ নম্বর আয়াত।',
      note: 'তাই আমরা, ঝগড়া না করে মিলেমিশে থাকবো।',
    },
    scenes: [
      {
        art: 'sunset-beach',
        sound: 'waves',
        look: 'সূর্যাস্তে শান্ত সমুদ্রের ঢেউ তীরে আসছে',
        prompt: veo('Gentle waves rolling onto an empty sandy beach at sunset, warm golden light on the wet sand, calm sea.', 'soft waves on the shore'),
        tint: ['#F3C08F', '#3B4F6B'],
      },
      {
        art: 'streams-join',
        sound: 'stream',
        look: 'দুটি ছোট নদী মিলে একটি নদী হয়ে বয়ে যাচ্ছে',
        prompt: veo('Two small clear streams meeting and joining into one river in a green forest, slow aerial view, soft light.', 'flowing water'),
        tint: ['#C5E3D3', '#2A5244'],
      },
      {
        art: 'two-trees-sunset',
        sound: 'wind',
        look: 'পাশাপাশি দুটি গাছ, পেছনে সোনালি সূর্যাস্ত',
        prompt: veo('Two trees standing side by side on a gentle hill against a golden sunset sky, grass moving softly in the wind.', 'evening breeze'),
        tint: ['#F1BE7E', '#4A4E3A'],
      },
    ],
    sources: ['সূরা আল-হুজুরাত ৪৯:১০ — إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ فَأَصْلِحُوا بَيْنَ أَخَوَيْكُمْ ...'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: إِنَّمَا الْمُؤْمِنُونَ إِخْوَةٌ',
      'অনুবাদ: নিশ্চয়ই মুমিনরা পরস্পর ভাই ভাই',
      'বাচ্চাদের জন্য শিক্ষা ("ঝগড়া না করে মিলেমিশে থাকবো") ঠিক আছে কি না',
      'সূত্র: সূরা আল-হুজুরাত, আয়াত ১০ (আয়াতের প্রথম অংশ)',
    ],
    unsure: ['কারি "ইখওয়াহ" এর পরে না থেমে পড়েন; তিলাওয়াতের শেষে আওয়াজ নরমভাবে মিলিয়ে দেওয়া হয়েছে।'],
  }),

  asmaReel({
    id: 'reel13',
    theme: 'rose',
    number: 13,
    title: 'আর-রহিম: অতি দয়ালু',
    count: '৪',
    arabic: 'الرَّحِيمُ',
    bangla: 'আর-রহিম',
    meaning: 'অতি দয়ালু',
    explain: 'যিনি বারবার দয়া করেন',
    ayah: {
      arabic: 'الرَّحْمٰنِ الرَّحِيمِ',
      meaning: 'যিনি পরম দয়াময়, অতি দয়ালু',
      source: 'সূরা আল-ফাতিহা, আয়াত ২',
      note: 'সূরা ফাতিহায় আর-রহমানের ঠিক পরেই আছে আর-রহিম',
      // quran.com counts the basmala as 1:1, so this ayah is 1:3 there
      quran: {ref: '1:3'},
      spokenMeaning: false,
    },
    narration: {
      intro: 'আল্লাহর সুন্দর নামগুলোর আরেকটি।',
      meaning: 'এর অর্থ, অতি দয়ালু।',
      ayah: 'সূরা ফাতিহায় আর-রহমানের ঠিক পরেই আছে আর-রহিম নাম।',
    },
    scenes: [
      {
        art: 'dawn-river',
        sound: 'morning-birds',
        look: 'ভোরে শান্ত চওড়া নদী, পানিতে আকাশের নরম রং',
        prompt: veo('A wide calm river at dawn with light mist on the water. The soft pastel sky is reflected on the smooth surface, gentle ripples.', 'quiet lapping water and faint distant birdsong'),
        tint: ['#F1D3A8', '#3B6E73'],
      },
      {
        art: 'white-blossom',
        sound: 'leaves',
        look: 'নীল আকাশের নিচে ডালে ফুটে থাকা সাদা ফুল, পাপড়ি ভেসে যাচ্ছে',
        prompt: veo('Branches full of white blossoms against a clear blue sky, a few petals drifting slowly through the air.', 'soft breeze through branches'),
        tint: ['#E9EEF7', '#5A7898'],
      },
      {
        art: 'waterfall',
        sound: 'waterfall',
        look: 'সবুজ পাহাড়ি ঝরনা, পাথরের ওপর দিয়ে সাদা পানি নামছে',
        prompt: veo('A clear waterfall flowing down mossy rocks in a lush green mountain forest, white water falling into a small clear pool.', 'the steady sound of falling water'),
        tint: ['#CFE3D2', '#24513F'],
      },
    ],
    sources: [
      'নাম الرَّحِيمُ: সূরা আল-ফাতিহা আয়াত ২ (বিসমিল্লাহ ছাড়া গণনায়; মদিনার মুসহাফে ১:৩), আরও বহু আয়াতে, যেমন সূরা আল-বাকারা ২:১৬৩',
    ],
    checklist: [
      'নামের আরবি বানান ও হরকত: الرَّحِيمُ',
      'আয়াতের আরবি মুসহাফের সাথে মিলানো: الرَّحْمٰنِ الرَّحِيمِ (আল-ফাতিহা আয়াত ২)',
      'বাংলা উচ্চারণ: আর-রহিম',
      'অর্থ: অতি দয়ালু · ব্যাখ্যা "যিনি বারবার দয়া করেন" ঠিক আছে কি না',
    ],
    unsure: [
      'আর-রহমান ও আর-রহিমের পার্থক্য নিয়ে আলেমদের ব্যাখ্যা আছে (অনেকে বলেন আর-রহিম বিশেষ করে মুমিনদের প্রতি দয়া)। বাচ্চাদের জন্য সহজ ব্যাখ্যা "যিনি বারবার দয়া করেন" দেওয়া হয়েছে; আলেমের মত নিন।',
      'আল-ফাতিহার আয়াত নম্বর: বাংলাদেশে প্রচলিত গণনায় এটা আয়াত ২ (রিলে এটাই লেখা); মদিনার মুসহাফে ১:৩।',
    ],
  }),
  asmaReel({
    id: 'reel14',
    theme: 'violet',
    number: 14,
    title: 'আস-সালাম: শান্তিদাতা',
    count: '৫',
    arabic: 'السَّلَامُ',
    bangla: 'আস-সালাম',
    meaning: 'শান্তিদাতা',
    explain: 'যিনি সবাইকে শান্তি দেন',
    ayah: {
      arabic: 'هُوَ اللّٰهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ',
      meaning: 'তিনিই আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই; অধিপতি, মহাপবিত্র, শান্তিদাতা',
      source: 'সূরা আল-হাশর ৫৯:২৩ (আয়াতের অংশ)',
      note: 'সালাম দিয়ে আমরা একে অপরের জন্য শান্তি চাই',
      // from the start of the ayah (the qari reads it without a pause), so the recitation starts cleanly
      quran: {ref: '59:23', words: [1, 10]},
      spokenMeaning: false,
    },
    narration: {
      intro: 'আল্লাহর সুন্দর নামগুলোর আরেকটি।',
      meaning: 'এর অর্থ, শান্তিদাতা।',
      ayah: 'আমরা যখন সালাম দিই, তখন একে অপরের জন্য শান্তি চাই।',
    },
    scenes: [
      {
        art: 'lotus-pond',
        sound: 'morning-birds',
        look: 'শান্ত পুকুরে ফুটে থাকা পদ্ম আর শাপলা',
        prompt: veo('Pink lotus flowers and water lilies floating on a calm pond, gentle ripples, soft morning light reflecting on the water.', 'quiet water and soft wind'),
        tint: ['#F3D2DD', '#2F5D58'],
      },
      {
        art: 'turquoise-falls',
        sound: 'waterfall',
        look: 'সবুজ পাহাড় থেকে নেমে আসা ঝরনা, নিচে স্বচ্ছ নীলচে জলাশয়',
        prompt: veo('A tall graceful waterfall pouring into a clear turquoise pool surrounded by lush green plants, soft mist in the air.', 'falling water'),
        tint: ['#BFE6E2', '#21504C'],
      },
      {
        art: 'river-valley',
        sound: 'stream',
        look: 'সবুজ উপত্যকার মাঝ দিয়ে এঁকেবেঁকে যাওয়া স্বচ্ছ নদী',
        prompt: veo('A crystal clear river winding through a lush green valley in soft sunlight, slow aerial view gliding along the river.', 'flowing river and soft wind'),
        tint: ['#CDE8D6', '#2C5D47'],
      },
    ],
    sources: [
      'সূরা আল-হাশর ৫৯:২৩ — هُوَ اللّٰهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ ...',
      'নবীজি ﷺ বলেছেন, إِنَّ اللّٰهَ هُوَ السَّلَامُ (নিশ্চয়ই আল্লাহই আস-সালাম) — সহিহ বুখারি ৮৩১ (তাশাহহুদের হাদিস, ইবনে মাসউদ রা. থেকে)',
    ],
    checklist: [
      'নামের আরবি বানান ও হরকত: السَّلَامُ',
      'আয়াতাংশের আরবি মুসহাফের সাথে মিলানো: هُوَ اللّٰهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ (৫৯:২৩, শব্দ ১–১০)',
      'বাংলা উচ্চারণ: আস-সালাম',
      'অর্থ: শান্তিদাতা · ব্যাখ্যা "যিনি সবাইকে শান্তি দেন"',
      'আয়াতাংশের অনুবাদ: তিনিই আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই; অধিপতি, মহাপবিত্র, শান্তিদাতা',
      'সালামের সাথে নামটির সম্পর্ক যেভাবে বলা হয়েছে ("সালাম দিয়ে একে অপরের জন্য শান্তি চাই") ঠিক আছে কি না',
    ],
    unsure: [
      'কারি পুরো আয়াত না থেমে পড়েন; তিলাওয়াত আয়াতের শুরু থেকে আস-সালাম পর্যন্ত নেওয়া, শেষে নরমভাবে মিলিয়ে দেওয়া হয়েছে।',
      HADITH_NUMBERING,
    ],
  }),
  asmaReel({
    id: 'reel15',
    theme: 'mint',
    number: 15,
    title: 'আল-মুহাইমিন: রক্ষণাবেক্ষণকারী',
    count: '৬',
    arabic: 'الْمُهَيْمِنُ',
    bangla: 'আল-মুহাইমিন',
    meaning: 'রক্ষণাবেক্ষণকারী',
    explain: 'যিনি সবকিছু দেখে রাখেন আর হেফাজত করেন',
    ayah: {
      arabic: 'هُوَ اللّٰهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ',
      meaning: 'তিনিই আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই; অধিপতি, মহাপবিত্র, শান্তিদাতা, নিরাপত্তাদাতা, রক্ষণাবেক্ষণকারী',
      source: 'সূরা আল-হাশর ৫৯:২৩ (আয়াতের অংশ)',
      note: 'আব্দুল মুহাইমিন নামের অর্থ: রক্ষণাবেক্ষণকারীর বান্দা',
      // from the start of the ayah (the qari reads it without a pause), so the recitation starts cleanly
      quran: {ref: '59:23', words: [1, 12]},
      spokenMeaning: false,
    },
    narration: {
      intro: 'আল্লাহর সুন্দর নামগুলোর আরেকটি।',
      meaning: 'এর অর্থ, রক্ষণাবেক্ষণকারী।',
      ayah: 'আব্দুল মুহাইমিন নামের অর্থ, রক্ষণাবেক্ষণকারীর বান্দা।',
    },
    scenes: [
      {
        art: 'valley-lake',
        sound: 'mountain-wind',
        look: 'চারদিকে পাহাড়ে ঘেরা শান্ত হ্রদ',
        prompt: veo('A calm lake in a green valley surrounded by tall protective mountains, the peaks reflected on the still water, soft daylight.', 'gentle mountain wind and quiet water'),
        tint: ['#B9D6E6', '#24504F'],
      },
      {
        art: 'snowy-pines',
        sound: 'night',
        look: 'নরম তুষারপাতে পাইন গাছের বন',
        prompt: veo('Soft snow falling slowly over a quiet pine forest, layers of snowy trees fading into pale mist.', 'very quiet still air'),
        tint: ['#D3DEE6', '#2E4650'],
      },
      {
        art: 'spring-ferns',
        sound: 'stream',
        look: 'ফার্ন আর শ্যাওলার মাঝে পাথর থেকে উঠে আসা ছোট ঝরনাধারা',
        prompt: veo('A small natural spring bubbling up between mossy rocks and green ferns, clear water spilling over the stones, dappled light.', 'bubbling spring water'),
        tint: ['#D3EBC9', '#2A4E36'],
      },
    ],
    sources: [
      'সূরা আল-হাশর ৫৯:২৩ — ... الْمَلِكُ الْقُدُّوسُ السَّلَامُ الْمُؤْمِنُ الْمُهَيْمِنُ الْعَزِيزُ الْجَبَّارُ الْمُتَكَبِّرُ ...',
    ],
    checklist: [
      'নামের আরবি বানান ও হরকত: الْمُهَيْمِنُ',
      'আয়াতাংশের আরবি মুসহাফের সাথে মিলানো: هُوَ اللّٰهُ الَّذِي لَا إِلٰهَ إِلَّا هُوَ ... الْمُهَيْمِنُ (৫৯:২৩, শব্দ ১–১২)',
      'বাংলা উচ্চারণ: আল-মুহাইমিন',
      'অর্থ: রক্ষণাবেক্ষণকারী · ব্যাখ্যা "যিনি সবকিছু দেখে রাখেন আর হেফাজত করেন"',
      'আয়াতাংশের অনুবাদ: তিনিই আল্লাহ, যিনি ছাড়া কোনো ইলাহ নেই; অধিপতি, মহাপবিত্র, শান্তিদাতা, নিরাপত্তাদাতা, রক্ষণাবেক্ষণকারী',
      '"আব্দুল মুহাইমিন নামের অর্থ: রক্ষণাবেক্ষণকারীর বান্দা" ঠিক আছে কি না',
    ],
    unsure: [
      'কারি পুরো আয়াত না থেমে পড়েন; তিলাওয়াত আয়াতের শুরু থেকে আল-মুহাইমিন পর্যন্ত নেওয়া, শেষে নরমভাবে মিলিয়ে দেওয়া হয়েছে।',
      'আল-মুহাইমিনের অর্থ নিয়ে একাধিক ব্যাখ্যা আছে (সাক্ষী, তত্ত্বাবধায়ক, রক্ষক); বাচ্চাদের জন্য "রক্ষণাবেক্ষণকারী" দেওয়া হয়েছে।',
    ],
  }),
  asmaReel({
    id: 'reel16',
    theme: 'gold',
    number: 16,
    title: 'আল-আহাদ: আল্লাহ এক',
    count: '৭',
    arabic: 'الْأَحَدُ',
    bangla: 'আল-আহাদ',
    meaning: 'এক',
    explain: 'আল্লাহ একজনই, তাঁর মতো কেউ নেই',
    ayah: {
      arabic: 'قُلْ هُوَ اللّٰهُ أَحَدٌ',
      meaning: 'বলো, তিনিই আল্লাহ, এক ও অদ্বিতীয়।',
      source: 'সূরা আল-ইখলাস, আয়াত ১',
      note: 'নামাজে আমরা এই সূরা পড়ি',
      quran: {ref: '112:1'},
      spokenMeaning: false,
    },
    narration: {
      intro: 'আল্লাহর সুন্দর নামগুলোর আরেকটি।',
      meaning: 'এর অর্থ, এক। আল্লাহ একজনই, তাঁর মতো কেউ নেই।',
      ayah: 'সূরা ইখলাসের প্রথম আয়াতেই, এই কথাটা আছে।',
    },
    scenes: [
      {
        art: 'desert-day',
        sound: 'wind',
        look: 'নীল আকাশে একা সূর্য, নিচে সোনালি বালিয়াড়ি',
        prompt: veo('A single bright sun in a clear blue sky above soft golden sand dunes, gentle wind moving fine sand.', 'soft desert wind'),
        tint: ['#BBD6EA', '#B97F45'],
      },
      {
        art: 'single-peak',
        sound: 'mountain-wind',
        look: 'ভোরের আলোয় একটা উঁচু বরফঢাকা পাহাড়চূড়া',
        prompt: veo('One tall snow-capped mountain peak glowing in soft dawn light, thin mist at its foot, calm sky.', 'cool mountain wind'),
        tint: ['#C89AA6', '#2F3550'],
      },
      {
        art: 'sea-moon',
        sound: 'waves',
        look: 'রাতের শান্ত সমুদ্রের ওপর একটা পূর্ণ চাঁদ',
        prompt: veo('A single full moon above a calm night sea, its silver light shimmering in a path across the water.', 'gentle sea waves at night'),
        tint: ['#1A2A5C', '#070C22'],
      },
    ],
    sources: ['সূরা আল-ইখলাস ১১২:১ — قُلْ هُوَ اللّٰهُ أَحَدٌ'],
    checklist: [
      'নামের আরবি বানান ও হরকত: الْأَحَدُ',
      'আয়াতের আরবি মুসহাফের সাথে মিলানো: قُلْ هُوَ اللّٰهُ أَحَدٌ',
      'বাংলা উচ্চারণ: আল-আহাদ',
      'অর্থ: এক · ব্যাখ্যা "আল্লাহ একজনই, তাঁর মতো কেউ নেই"',
      'আয়াতের অনুবাদ: বলো, তিনিই আল্লাহ, এক ও অদ্বিতীয়',
    ],
    unsure: ['"আল-আহাদ" নামটি আসমাউল হুসনার প্রচলিত তালিকায় আছে; কুরআনে শব্দটি "আহাদ" রূপে (১১২:১) এসেছে।'],
  }),
  duaReel({
    id: 'reel17',
    theme: 'teal',
    number: 17,
    title: 'নামাজি হওয়ার দোয়া',
    count: '৪',
    arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي',
    bangla: 'রাব্বিজ আলনি মুকিমাস সালাতি ওয়া মিন যুররিয়্যাতি',
    meaning: 'হে আমার রব, আমাকে আর আমার সন্তানদের নামাজ কায়েমকারী বানাও',
    source: 'সূরা ইবরাহিম, আয়াত ৪০',
    // start of 14:40 to the pause after "dhurriyyati"; measured by ear because quran.com's first-word timing is off
    quran: {ref: '14:40', words: [1, 6], ms: [976000, 983300]},
    narration: {
      meaning: 'এর অর্থ, হে আমার রব, আমাকে নামাজি বানাও।',
      closing: 'নামাজের পরে, এই দোয়াটা পড়বে।',
    },
    scenes: [
      {
        art: 'dawn-field',
        sound: 'morning-birds',
        look: 'ভোরে ঘাসের মাঠের ওপারে সূর্য উঠছে',
        prompt: veo('Sunrise over a quiet grassy field at dawn, soft pink and gold light, dew sparkling on the grass.', 'still morning air and faint distant birdsong'),
        tint: ['#B886A0', '#4F6B4A'],
      },
      {
        art: 'mist-valley',
        sound: 'wind',
        look: 'সকালের কুয়াশা ঢাকা সবুজ উপত্যকা',
        prompt: veo('Soft morning mist drifting through a green valley of hills and forest, gentle sunlight above.', 'soft morning wind'),
        tint: ['#D9E2E6', '#2F4B38'],
      },
    ],
    sources: ['সূরা ইবরাহিম ১৪:৪০ — رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِن ذُرِّيَّتِي ۚ رَبَّنَا وَتَقَبَّلْ دُعَاءِ; ইবরাহিম (আ.) এর দোয়া'],
    checklist: [
      'আরবি ও হরকত: رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي',
      'বাংলা উচ্চারণ: রাব্বিজ আলনি মুকিমাস সালাতি ওয়া মিন যুররিয়্যাতি',
      'অর্থ: হে আমার রব, আমাকে আর আমার সন্তানদের নামাজ কায়েমকারী বানাও',
      'বাচ্চাদের জন্য সহজ কথা "আমাকে নামাজি বানাও" ঠিক আছে কি না',
      'সূত্র: সূরা ইবরাহিম, আয়াত ৪০ (প্রথম অংশ)',
    ],
    unsure: ['quran.com এর প্রথম শব্দের সময় ভুল ছিল; তিলাওয়াতের অংশ কানে মেপে নেওয়া (৯৭৬.০–৯৮৩.৩ সেকেন্ড)। শুনে দেখবেন শুরু ও শেষ ঠিক আছে কি না।'],
  }),
  textReel({
    id: 'reel18',
    theme: 'orange',
    number: 18,
    kind: 'ayah',
    title: 'আল্লাহ ধৈর্যশীলদের সাথে আছেন',
    kicker: 'ছোট আয়াত · ৭',
    arabic: 'إِنَّ اللّٰهَ مَعَ الصَّابِرِينَ',
    meaning: 'নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন।',
    source: 'সূরা আল-বাকারা, আয়াত ১৫৩',
    note: 'তাই রাগ না করে আমরা ধৈর্য ধরবো',
    // the qari pauses before "inna"; the ayah ends here
    quran: {ref: '2:153', words: [7, 10]},
    narration: {
      intro: 'কষ্ট হলে বা অপেক্ষা করতে হলে, এই আয়াতটা মনে রাখবে।',
      meaning: 'যারা ধৈর্য ধরে, আল্লাহ তাদের সাথে থাকেন।',
      source: 'সূরা আল-বাকারা, একশো তিপ্পান্ন নম্বর আয়াত।',
      note: 'তাই রাগ না করে, আমরা ধৈর্য ধরবো।',
    },
    scenes: [
      {
        art: 'autumn-forest',
        sound: 'leaves',
        look: 'শরতের কমলা-লাল বন, পাতা ঝরে পড়ছে',
        prompt: veo('An autumn forest with orange and red trees, leaves slowly drifting down in a light breeze, warm soft light.', 'leaves rustling and falling'),
        tint: ['#E9D2B0', '#7A3E24'],
      },
      {
        art: 'dawn-cove',
        sound: 'waves',
        look: 'ভোরে পাহাড়ঘেরা শান্ত সমুদ্র-তীর',
        prompt: veo('A calm cove at dawn with gentle waves reaching the sandy shore, dark cliffs on the side and a soft rising sun.', 'gentle waves on the shore'),
        tint: ['#D9A3A2', '#3A3F58'],
      },
    ],
    sources: ['সূরা আল-বাকারা ২:১৫৩ — يَا أَيُّهَا الَّذِينَ آمَنُوا اسْتَعِينُوا بِالصَّبْرِ وَالصَّلَاةِ ۚ إِنَّ اللّٰهَ مَعَ الصَّابِرِينَ'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: إِنَّ اللّٰهَ مَعَ الصَّابِرِينَ',
      'অনুবাদ: নিশ্চয়ই আল্লাহ ধৈর্যশীলদের সাথে আছেন',
      'বাচ্চাদের জন্য সহজ কথা ও শিক্ষা ("রাগ না করে ধৈর্য ধরবো") ঠিক আছে কি না',
      'সূত্র: সূরা আল-বাকারা, আয়াত ১৫৩ (শেষ অংশ)',
    ],
    unsure: [],
  }),
  duaReel({
    id: 'reel19',
    theme: 'rose',
    number: 19,
    title: 'কাজ সহজ হওয়ার দোয়া',
    count: '৫',
    arabic: 'وَيَسِّرْ لِي أَمْرِي',
    bangla: 'ওয়া ইয়াসসির লি আমরি',
    meaning: 'আর আমার কাজ সহজ করে দাও',
    source: 'সূরা ত্ব-হা, আয়াত ২৬',
    // the whole ayah
    quran: {ref: '20:26'},
    narration: {
      meaning: 'এর অর্থ, হে আল্লাহ, আমার কাজ সহজ করে দাও।',
      closing: 'পড়া বা কোনো কাজ কঠিন লাগলে, এই দোয়াটা পড়বে।',
    },
    scenes: [
      {
        art: 'sunflower-field',
        sound: 'wind',
        look: 'নীল আকাশের নিচে সূর্যমুখী ফুলের মাঠ',
        prompt: veo('A bright field of sunflowers swaying gently under a clear blue sky with soft white clouds.', 'light summer breeze'),
        tint: ['#A9CDEB', '#4E7E3C'],
      },
      {
        art: 'tea-hills',
        sound: 'morning-birds',
        look: 'সকালের কুয়াশায় সবুজ চা-বাগানের পাহাড়',
        prompt: veo('Rows of green tea bushes on gentle hills in soft morning mist, calm and fresh.', 'quiet morning air and faint distant birdsong'),
        tint: ['#DCE8E4', '#3E7A3E'],
      },
    ],
    sources: ['সূরা ত্ব-হা ২০:২৬ — وَيَسِّرْ لِي أَمْرِي; মূসা (আ.) এর দোয়া, আগের আয়াত رَبِّ اشْرَحْ لِي صَدْرِي (রিল ৬)'],
    checklist: [
      'আরবি ও হরকত: وَيَسِّرْ لِي أَمْرِي',
      'বাংলা উচ্চারণ: ওয়া ইয়াসসির লি আমরি',
      'অর্থ: আর আমার কাজ সহজ করে দাও',
      'সূত্র: সূরা ত্ব-হা, আয়াত ২৬',
    ],
    unsure: [],
  }),
  textReel({
    id: 'reel20',
    theme: 'lime',
    number: 20,
    kind: 'ayah',
    title: 'আল্লাহ সবসময় সাথে আছেন',
    kicker: 'ছোট আয়াত · ৮',
    arabic: 'وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
    meaning: 'তোমরা যেখানেই থাকো, তিনি তোমাদের সাথে আছেন।',
    source: 'সূরা আল-হাদিদ, আয়াত ৪',
    note: 'তাই আমরা কখনো একা নই',
    // between two waqf marks; measured by ear: the qari pauses before "wa huwa" and after "kuntum"
    quran: {ref: '57:4', words: [28, 32], ms: [57420, 62050]},
    narration: {
      intro: 'তুমি কি কখনো, একা লাগে?',
      meaning: 'তুমি যেখানেই থাকো, আল্লাহ তোমার সাথে আছেন।',
      source: 'সূরা আল-হাদিদ, চার নম্বর আয়াত।',
      note: 'তাই আমরা, কখনো একা নই।',
    },
    scenes: [
      {
        art: 'aurora-night',
        sound: 'night',
        look: 'রাতের আকাশে সবুজ আলোর ঢেউ, নিচে শান্ত হ্রদ',
        prompt: veo('Soft green northern lights glowing over dark mountains and a calm lake, stars twinkling, very slow movement.', 'very quiet night air'),
        tint: ['#0F2338', '#050B14'],
      },
      {
        art: 'red-canyon',
        sound: 'stream',
        look: 'লালচে পাহাড়ি গিরিখাতের মাঝ দিয়ে বয়ে যাওয়া নদী',
        prompt: veo('A river winding through a quiet red rock canyon under a clear blue sky, warm sunlight on the cliffs.', 'gently flowing river'),
        tint: ['#C9DCEA', '#7A3A20'],
      },
    ],
    sources: ['সূরা আল-হাদিদ ৫৭:৪ — ... وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ ۚ وَاللّٰهُ بِمَا تَعْمَلُونَ بَصِيرٌ'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: وَهُوَ مَعَكُمْ أَيْنَ مَا كُنتُمْ',
      'অনুবাদ: তোমরা যেখানেই থাকো, তিনি তোমাদের সাথে আছেন',
      'বাচ্চাদের জন্য সহজ কথা ("আমরা কখনো একা নই") ঠিক আছে কি না; আলেমরা এখানে "সাথে থাকা" বলতে জ্ঞান ও দেখাশোনার মাধ্যমে সাথে থাকা বোঝান',
      'সূত্র: সূরা আল-হাদিদ, আয়াত ৪ (আয়াতের অংশ)',
    ],
    unsure: ['তিলাওয়াতের অংশ কানে মেপে নেওয়া (৫৭.৪২–৬২.০৫ সেকেন্ড), দুই দিকেই কারির থামার জায়গায়।'],
  }),
  geminiReel({
    id: 'reel21',
    theme: 'mint',
    number: 21,
    kind: 'ayah',
    title: 'আল্লাহ কাদের ভালোবাসেন (২)',
    parts: [
      {lines: [{style: 'title', text: 'আল্লাহ কাদের ভালোবাসেন?'}]},
      {
        lines: [
          {style: 'arabic', text: 'إِنَّ اللّٰهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ'},
          {style: 'source', text: 'সূরা আল-বাকারা, আয়াত ২২২', delay: 3},
        ],
        // measured by ear: from the qari's short pause before "inna" to the end of the ayah
        quran: {ref: '2:222', words: [22, 27], ms: [5161780, 5170340]},
      },
      {
        lines: [
          {style: 'body', text: 'নিশ্চয়ই আল্লাহ তওবাকারীদের ভালোবাসেন, আর পবিত্র-পরিচ্ছন্নদের ভালোবাসেন।'},
          {style: 'note', text: 'ভুল হলে মাফ চাইবো, আর পরিষ্কার থাকবো', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'dew-leaves',
        sound: 'morning-birds',
        look: 'ভোরে সবুজ পাতার ওপর শিশিরবিন্দু, একটা ফোঁটা ধীরে গড়িয়ে পড়ছে',
        voice: 'আল্লাহ কাদের ভালোবাসেন, জানো?',
        prompt: veoVoice('Macro shot of fresh dew drops on bright green leaves in early morning, one clear drop slowly rolling down a leaf, soft golden light behind.', 'quiet morning air', 'আল্লাহ কাদের ভালোবাসেন, জানো?'),
        tint: ['#D8EBC4', '#2D5A3A'],
      },
      {
        art: 'clear-stream',
        sound: 'stream',
        look: 'পাহাড়ি ছড়ায় স্বচ্ছ পানি পাথরের ওপর দিয়ে বয়ে যাচ্ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Crystal clear water flowing over smooth round stones in a shallow mountain stream, morning sunlight sparkling on the surface, fresh green moss on the rocks.', 'clear gently flowing water'),
        tint: ['#CDE7EA', '#2F5B5E'],
      },
      {
        art: 'rain-lake',
        sound: 'rain-water',
        look: 'হালকা বৃষ্টির পর ঝকঝকে সবুজ বন আর স্বচ্ছ হ্রদ',
        voice: 'যারা ভুল করলে মাফ চায়, আর পরিষ্কার থাকে, আল্লাহ তাদের ভালোবাসেন।',
        prompt: veoVoice('A clean, fresh green forest beside a clear calm lake right after light rain, droplets falling from leaves into the water, soft light breaking through.', 'dripping water and a soft breeze', 'যারা ভুল করলে মাফ চায়, আর পরিষ্কার থাকে, আল্লাহ তাদের ভালোবাসেন।'),
        tint: ['#B8CBD0', '#2C4A4F'],
      },
    ],
    sources: ['সূরা আল-বাকারা ২:২২২ — ... إِنَّ اللّٰهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: إِنَّ اللّٰهَ يُحِبُّ التَّوَّابِينَ وَيُحِبُّ الْمُتَطَهِّرِينَ',
      'অনুবাদ: নিশ্চয়ই আল্লাহ তওবাকারীদের ভালোবাসেন, আর পবিত্র-পরিচ্ছন্নদের ভালোবাসেন',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আল-বাকারা, আয়াত ২২২ (শেষ অংশ)',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['তিলাওয়াতের অংশ কানে মেপে নেওয়া (কারির ছোট বিরতি থেকে আয়াতের শেষ পর্যন্ত)।'],
  }),
  geminiReel({
    id: 'reel22',
    theme: 'violet',
    number: 22,
    kind: 'ayah',
    title: 'আল্লাহ কাছেই আছেন',
    parts: [
      {lines: [{style: 'title', text: 'আল্লাহ কত কাছে?'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ'},
          {style: 'source', text: 'সূরা আল-বাকারা, আয়াত ১৮৬', delay: 3},
        ],
        // the start of 2:186 to the first waqf, where the qari pauses; measured by ear
        quran: {ref: '2:186', words: [1, 6], ms: [4147550, 4156050]},
      },
      {
        lines: [
          {style: 'body', text: 'আমার বান্দারা যখন তোমাকে আমার কথা জিজ্ঞেস করে, (বলো) আমি তো কাছেই আছি।'},
          {style: 'note', text: 'তাই সবকিছু আল্লাহর কাছে চাইবো', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'dawn-river',
        sound: 'morning-birds',
        look: 'ভোরে শান্ত নদীর ওপর নরম আলো',
        voice: 'তুমি কি জানো, আল্লাহ কত কাছে?',
        prompt: veoVoice('A wide calm river at dawn with light mist on the water, the soft pastel sky reflected on the smooth surface.', 'quiet lapping water', 'তুমি কি জানো, আল্লাহ কত কাছে?'),
        tint: ['#F1D3A8', '#3B6E73'],
      },
      {
        art: 'starry-lake',
        sound: 'night',
        look: 'তারাভরা রাতের আকাশ, শান্ত হ্রদে তারার ছায়া (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A deep starry night sky over a calm mountain lake, stars reflected on the still water, a slow time-lapse of the stars moving.', 'very quiet night air'),
        tint: ['#2A3765', '#0B1229'],
      },
      {
        art: 'clouds-part',
        sound: 'wind',
        look: 'মেঘ সরে আকাশ থেকে নরম আলোর রেখা নামছে',
        voice: 'আল্লাহ বলেন, আমি তো কাছেই আছি। তাই সবকিছু, আল্লাহর কাছে চাইবো।',
        prompt: veoVoice('Soft clouds slowly parting in the sky and gentle rays of warm sunlight beaming down over green hills.', 'a soft breeze', 'আল্লাহ বলেন, আমি তো কাছেই আছি। তাই সবকিছু, আল্লাহর কাছে চাইবো।'),
        tint: ['#D9D2B8', '#3A5A4C'],
      },
    ],
    sources: ['সূরা আল-বাকারা ২:১৮৬ — وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ ۖ أُجِيبُ دَعْوَةَ الدَّاعِ إِذَا دَعَانِ ...'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: وَإِذَا سَأَلَكَ عِبَادِي عَنِّي فَإِنِّي قَرِيبٌ',
      'অনুবাদ: আমার বান্দারা যখন তোমাকে আমার কথা জিজ্ঞেস করে, (বলো) আমি তো কাছেই আছি',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আল-বাকারা, আয়াত ১৮৬ (প্রথম অংশ)',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['তিলাওয়াতের অংশ কানে মেপে নেওয়া (আয়াতের শুরু থেকে প্রথম থামা পর্যন্ত)।'],
  }),
  geminiReel({
    id: 'reel23',
    theme: 'gold',
    number: 23,
    kind: 'ayah',
    title: 'তিনি কুরআন শিখিয়েছেন',
    parts: [
      {lines: [{style: 'title', text: 'কুরআন কে শিখিয়েছেন?'}]},
      {
        lines: [
          {style: 'arabic', text: 'الرَّحْمٰنُ ۝ عَلَّمَ الْقُرْآنَ'},
          {style: 'source', text: 'সূরা আর-রহমান, আয়াত ১–২', delay: 3},
        ],
        // two whole ayahs, one after the other
        quran: [{ref: '55:1'}, {ref: '55:2'}],
      },
      {
        lines: [
          {style: 'body', text: 'দয়াময় আল্লাহ, তিনি কুরআন শিখিয়েছেন।'},
          {style: 'note', text: 'তাই আমরা প্রতিদিন একটু কুরআন শিখবো', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'sunrise-hills',
        sound: 'morning-birds',
        look: 'কুয়াশা ঢাকা সবুজ পাহাড়ের ওপারে সোনালি সূর্যোদয়',
        voice: 'কুরআন আমাদের কে শিখিয়েছেন, জানো?',
        prompt: veoVoice('A golden sunrise over layers of misty green hills, warm light slowly spreading across the valley.', 'a soft morning breeze', 'কুরআন আমাদের কে শিখিয়েছেন, জানো?'),
        tint: ['#F3C77B', '#2F5D47'],
      },
      {
        art: 'white-blossom',
        sound: 'leaves',
        look: 'নীল আকাশের নিচে ডালে ফুটে থাকা সাদা ফুল (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Branches full of soft white blossoms against a clear blue sky, a few petals drifting slowly through the air.', 'a soft breeze through branches'),
        tint: ['#E9EEF7', '#5A7898'],
      },
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'সোনালি বিকেলে বাতাসে দোল খাওয়া ঘাসের মাঠ',
        voice: 'দয়াময় আল্লাহ, আমাদের কুরআন শিখিয়েছেন। তাই প্রতিদিন, একটু কুরআন শিখবো।',
        prompt: veoVoice('A wide meadow of tall golden grass swaying gently in the wind at golden hour, warm low sunlight shining through.', 'wind moving through the grass', 'দয়াময় আল্লাহ, আমাদের কুরআন শিখিয়েছেন। তাই প্রতিদিন, একটু কুরআন শিখবো।'),
        tint: ['#F0C987', '#5B6B3A'],
      },
    ],
    sources: ['সূরা আর-রহমান ৫৫:১–২ — الرَّحْمٰنُ ۝ عَلَّمَ الْقُرْآنَ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: الرَّحْمٰنُ ۝ عَلَّمَ الْقُرْآنَ',
      'অনুবাদ: দয়াময় আল্লাহ, তিনি কুরআন শিখিয়েছেন',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আর-রহমান, আয়াত ১–২',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: [],
  }),
  geminiReel({
    id: 'reel24',
    theme: 'peach',
    number: 24,
    kind: 'ayah',
    title: 'শুকরিয়া করলে আল্লাহ আরও দেন',
    parts: [
      {lines: [{style: 'title', text: 'আল্লাহকে ধন্যবাদ দিলে কী হয়?'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ'},
          {style: 'source', text: 'সূরা ইবরাহিম, আয়াত ৭', delay: 3},
        ],
        // the start of 14:7 to the first waqf, where the qari pauses; measured by ear
        quran: {ref: '14:7', words: [1, 6], ms: [143350, 151300]},
      },
      {
        lines: [
          {style: 'body', text: 'যখন তোমাদের রব ঘোষণা করলেন: তোমরা কৃতজ্ঞ হলে, আমি অবশ্যই তোমাদের আরও দেবো।'},
          {style: 'note', text: 'তাই সবসময় আল্লাহকে ধন্যবাদ দেবো', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'orange-tree',
        sound: 'morning-birds',
        look: 'সকালের রোদে পাকা ফলে ভরা গাছের ডাল',
        voice: 'আল্লাহকে ধন্যবাদ দিলে, কী হয় জানো?',
        prompt: veoVoice('Branches of a fruit tree heavy with ripe oranges glowing in soft morning sunlight, leaves moving slightly in the breeze.', 'a gentle breeze through leaves', 'আল্লাহকে ধন্যবাদ দিলে, কী হয় জানো?'),
        tint: ['#F4D29A', '#3E5E34'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'সোনালি পাকা ধানের মাঠে বাতাস (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A wide field of golden ripe rice swaying gently in the wind at sunset, warm soft light over the field.', 'wind through the rice field'),
        tint: ['#F2CF83', '#7A6230'],
      },
      {
        art: 'rain-paddy',
        sound: 'rain',
        look: 'সবুজ ধানক্ষেতে নরম বৃষ্টি, তারপর আলো',
        voice: 'আল্লাহকে ধন্যবাদ দিলে, আল্লাহ আরও বেশি দেন। তাই সবসময়, আল্লাহকে ধন্যবাদ দেবো।',
        prompt: veoVoice('Soft rain falling over bright green rice paddies, then warm sunlight breaking through the clouds and making the wet leaves glow.', 'gentle rain', 'আল্লাহকে ধন্যবাদ দিলে, আল্লাহ আরও বেশি দেন। তাই সবসময়, আল্লাহকে ধন্যবাদ দেবো।'),
        tint: ['#BFD7B0', '#2E5A3A'],
      },
    ],
    sources: ['সূরা ইবরাহিম ১৪:৭ — وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ ۖ وَلَئِن كَفَرْتُمْ إِنَّ عَذَابِي لَشَدِيدٌ'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: وَإِذْ تَأَذَّنَ رَبُّكُمْ لَئِن شَكَرْتُمْ لَأَزِيدَنَّكُمْ',
      'অনুবাদ: যখন তোমাদের রব ঘোষণা করলেন: তোমরা কৃতজ্ঞ হলে, আমি অবশ্যই তোমাদের আরও দেবো',
      'বাচ্চাদের জন্য সহজ কথা ("আল্লাহকে ধন্যবাদ দিলে আল্লাহ আরও বেশি দেন") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা ইবরাহিম, আয়াত ৭ (প্রথম অংশ)',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['তিলাওয়াতের অংশ কানে মেপে নেওয়া (আয়াতের শুরু থেকে প্রথম থামা পর্যন্ত)।'],
  }),
  geminiReel({
    id: 'reel25',
    theme: 'rose',
    number: 25,
    kind: 'ayah',
    title: 'বাবা-মায়ের সাথে সুন্দর ব্যবহার',
    parts: [
      {lines: [{style: 'title', text: 'বাবা-মায়ের সাথে কেমন ব্যবহার করবো?'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا'},
          {style: 'source', text: 'সূরা আল-ইসরা, আয়াত ২৩', delay: 3},
        ],
        // the start of 17:23 to the first waqf, where the qari pauses; measured by ear
        quran: {ref: '17:23', words: [1, 8], ms: [443850, 455200]},
      },
      {
        lines: [
          {style: 'body', text: 'তোমার রব আদেশ দিয়েছেন: তাঁকে ছাড়া কারো ইবাদত করো না, আর বাবা-মায়ের সাথে সুন্দর ব্যবহার করো।'},
          {style: 'note', text: 'তাই বাবা-মায়ের কথা শুনবো, তাঁদের ভালোবাসবো', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'lone-tree',
        sound: 'leaves',
        look: 'সবুজ মাঠে একা দাঁড়িয়ে থাকা বড় ছায়াঘেরা গাছ',
        voice: 'বাবা-মায়ের সাথে, কেমন ব্যবহার করবো জানো?',
        prompt: veoVoice('A single large leafy tree standing in a green meadow on a sunny morning, its branches moving gently in the breeze, giving soft shade.', 'wind in the leaves', 'বাবা-মায়ের সাথে, কেমন ব্যবহার করবো জানো?'),
        tint: ['#CBE3B6', '#35603C'],
      },
      {
        art: 'two-trees-sunset',
        sound: 'wind',
        look: 'সূর্যাস্তে পাহাড়ের ওপর পাশাপাশি দুটো গাছ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Two trees standing side by side on a gentle hill against a warm golden sunset sky, grass moving softly in the wind.', 'evening breeze'),
        tint: ['#F1BE7E', '#4A4E3A'],
      },
      {
        art: 'rose-garden',
        sound: 'morning-birds',
        look: 'সকালের আলোয় শিশিরভেজা গোলাপি আর সাদা ফুলের বাগান',
        voice: 'আল্লাহ বলেছেন, বাবা-মায়ের সাথে সবসময় সুন্দর ব্যবহার করবে।',
        prompt: veoVoice('A garden of soft pink and white roses covered in morning dew, petals moving very slightly in the breeze, warm morning light.', 'a light morning breeze', 'আল্লাহ বলেছেন, বাবা-মায়ের সাথে সবসময় সুন্দর ব্যবহার করবে।'),
        tint: ['#F6D5DC', '#4F6A4A'],
      },
    ],
    sources: ['সূরা আল-ইসরা ১৭:২৩ — وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ ...'],
    checklist: [
      'আয়াতাংশের আরবি ও হরকত মুসহাফের সাথে মিলানো: وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا',
      'অনুবাদ: তোমার রব আদেশ দিয়েছেন: তাঁকে ছাড়া কারো ইবাদত করো না, আর বাবা-মায়ের সাথে সুন্দর ব্যবহার করো',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আল-ইসরা, আয়াত ২৩ (প্রথম অংশ)',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['quran.com এর শব্দের সময় এই আয়াতে মেলে না; তিলাওয়াতের অংশ কানে মেপে নেওয়া (আয়াতের শুরু থেকে প্রথম থামা পর্যন্ত)।'],
  }),
  geminiReel({
    id: 'reel26',
    theme: 'sky',
    number: 26,
    kind: 'ayah',
    title: 'আল্লাহ সব দেখেন',
    parts: [
      {lines: [{style: 'title', text: 'কেউ না দেখলেও, কে দেখেন?'}]},
      {
        lines: [
          {style: 'arabic', text: 'أَلَمْ يَعْلَم بِأَنَّ اللّٰهَ يَرَىٰ'},
          {style: 'source', text: 'সূরা আল-আলাক, আয়াত ১৪', delay: 2},
        ],
        // the whole ayah
        quran: {ref: '96:14'},
      },
      {
        lines: [
          {style: 'body', text: 'সে কি জানে না যে, আল্লাহ দেখেন?'},
          {style: 'note', text: 'আল্লাহ সব দেখেন, তাই আমরা ভালো কাজ করবো', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'starry-hills',
        sound: 'night',
        look: 'পাহাড়ের ওপর তারাভরা রাতের আকাশ',
        voice: 'কেউ না দেখলেও, কে আমাদের দেখেন জানো?',
        prompt: veoVoice('A clear starry night sky with the Milky Way slowly turning above the dark silhouette of quiet hills.', 'quiet night air', 'কেউ না দেখলেও, কে আমাদের দেখেন জানো?'),
        tint: ['#2B3A67', '#0E1530'],
      },
      {
        art: 'single-peak',
        sound: 'mountain-wind',
        look: 'ভোরের আলোয় উঁচু পাহাড়চূড়া (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A tall mountain peak glowing in soft dawn light above a sea of clouds, very calm and wide.', 'soft high mountain wind'),
        tint: ['#C89AA6', '#2F3550'],
      },
      {
        art: 'sunflower-field',
        sound: 'wind',
        look: 'নীল আকাশের নিচে সূর্যমুখী ফুলের মাঠ',
        voice: 'আল্লাহ সব দেখেন। তাই আমরা সবসময়, ভালো কাজ করবো।',
        prompt: veoVoice('A bright field of sunflowers swaying gently under a clear blue sky with soft white clouds.', 'a light summer breeze', 'আল্লাহ সব দেখেন। তাই আমরা সবসময়, ভালো কাজ করবো।'),
        tint: ['#A9CDEB', '#4E7E3C'],
      },
    ],
    sources: ['সূরা আল-আলাক ৯৬:১৪ — أَلَمْ يَعْلَم بِأَنَّ اللّٰهَ يَرَىٰ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: أَلَمْ يَعْلَم بِأَنَّ اللّٰهَ يَرَىٰ',
      'অনুবাদ: সে কি জানে না যে, আল্লাহ দেখেন?',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ সব দেখেন, তাই ভালো কাজ করবো") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আল-আলাক, আয়াত ১৪',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: [],
  }),
  geminiReel({
    id: 'reel27',
    theme: 'coral',
    number: 27,
    kind: 'ayah',
    title: 'ভালো কাজের প্রতিদান ভালো',
    parts: [
      {lines: [{style: 'title', text: 'ভালো কাজ করলে কী পাই?'}]},
      {
        lines: [
          {style: 'arabic', text: 'هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ'},
          {style: 'source', text: 'সূরা আর-রহমান, আয়াত ৬০', delay: 2},
        ],
        // the whole ayah
        quran: {ref: '55:60'},
      },
      {
        lines: [
          {style: 'body', text: 'ভালো কাজের প্রতিদান, ভালো ছাড়া আর কী হতে পারে?'},
          {style: 'note', text: 'ভালো করলে আল্লাহ আরও ভালো দেন', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'white-blossom',
        sound: 'wind',
        look: 'বসন্তের হাওয়ায় গোলাপি ফুলে ভরা ডাল',
        voice: 'ভালো কাজ করলে, আল্লাহ আমাদের কী দেন জানো?',
        prompt: veoVoice('Branches full of soft pink spring blossoms swaying gently in a light breeze, with a few petals drifting in warm morning sunlight.', 'a soft spring breeze and rustling petals', 'ভালো কাজ করলে, আল্লাহ আমাদের কী দেন জানো?'),
        tint: ['#F4C3C8', '#7A4A5A'],
      },
      {
        art: 'dawn-cove',
        sound: 'waves',
        look: 'সকালের নরম আলোয় শান্ত ফিরোজা রঙের সাগর-উপহ্রদ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A calm turquoise lagoon with small gentle waves on white sand, under soft morning light, very peaceful and wide.', 'very soft gentle waves'),
        tint: ['#8FD3D0', '#2E5E6E'],
      },
      {
        art: 'wildflowers',
        sound: 'wind',
        look: 'সোনালি বিকেলে রঙিন বুনো ফুলের মাঠ',
        voice: 'ভালো কাজ করলে, আল্লাহ আরও ভালো দেন। তাই এসো, আমরা সবাই ভালো কাজ করি।',
        prompt: veoVoice('A wide meadow of colourful wildflowers glowing in golden late-afternoon sunlight, swaying slowly in the breeze.', 'a warm gentle breeze through grass', 'ভালো কাজ করলে, আল্লাহ আরও ভালো দেন। তাই এসো, আমরা সবাই ভালো কাজ করি।'),
        tint: ['#F2B880', '#6E5A2E'],
      },
    ],
    sources: ['সূরা আর-রহমান ৫৫:৬০ — هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: هَلْ جَزَاءُ الْإِحْسَانِ إِلَّا الْإِحْسَانُ',
      'অনুবাদ: উত্তম কাজের প্রতিদান উত্তম ছাড়া আর কী হতে পারে?',
      'বাচ্চাদের জন্য শিক্ষা ("ভালো করলে আল্লাহ আরও ভালো দেন") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আর-রহমান, আয়াত ৬০',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: [],
  }),
  geminiReel({
    id: 'reel28',
    theme: 'lime',
    number: 28,
    kind: 'ayah',
    title: 'আল্লাহর নিয়ামত গুনে শেষ হয় না',
    parts: [
      {lines: [{style: 'title', text: 'আল্লাহ আমাদের কত কিছু দিয়েছেন!'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَإِن تَعُدُّوا نِعْمَةَ اللّٰهِ لَا تُحْصُوهَا ۗ إِنَّ اللّٰهَ لَغَفُورٌ رَّحِيمٌ'},
          {style: 'source', text: 'সূরা আন-নাহল, আয়াত ১৮', delay: 2},
        ],
        // the whole ayah
        quran: {ref: '16:18'},
      },
      {
        lines: [
          {style: 'body', text: 'তোমরা আল্লাহর নিয়ামত গুনে শেষ করতে পারবে না।'},
          {style: 'note', text: 'তাই সবসময় বলি: আলহামদুলিল্লাহ', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'river-valley',
        sound: 'stream',
        look: 'রোদে ঝিকমিক করা চওড়া নদী',
        voice: 'আল্লাহ আমাদের কত কিছু দিয়েছেন, গুনে দেখবে?',
        prompt: veoVoice('Countless tiny sparkles of sunlight glittering on the surface of a wide, slow river winding through green hills.', 'a gently flowing river', 'আল্লাহ আমাদের কত কিছু দিয়েছেন, গুনে দেখবে?'),
        tint: ['#BFE3A0', '#3E6B3A'],
      },
      {
        art: 'canopy',
        sound: 'leaves',
        look: 'কুয়াশাভরা সবুজ বনে গাছের ফাঁক দিয়ে রোদের রেখা (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A lush green forest of tall trees with soft sunbeams shining through light morning mist, very calm.', 'soft rustling leaves'),
        tint: ['#9CCB7A', '#24432A'],
      },
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'রোদে পাকা আঙুরে ভরা লতা',
        voice: 'আল্লাহর দেওয়া জিনিস, গুনে শেষ করা যায় না। তাই বলি, আলহামদুলিল্লাহ।',
        prompt: veoVoice('Green vines heavy with bunches of ripe purple grapes glowing in warm golden sunlight, leaves moving gently in the breeze.', 'a warm gentle breeze through leaves', 'আল্লাহর দেওয়া জিনিস, গুনে শেষ করা যায় না। তাই বলি, আলহামদুলিল্লাহ।'),
        tint: ['#D8E59A', '#5A3E5E'],
      },
    ],
    sources: ['সূরা আন-নাহল ১৬:১৮ — وَإِن تَعُدُّوا نِعْمَةَ اللّٰهِ لَا تُحْصُوهَا ۗ إِنَّ اللّٰهَ لَغَفُورٌ رَّحِيمٌ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: وَإِن تَعُدُّوا نِعْمَةَ اللّٰهِ لَا تُحْصُوهَا ۗ إِنَّ اللّٰهَ لَغَفُورٌ رَّحِيمٌ',
      'অনুবাদ: আর যদি তোমরা আল্লাহর নিয়ামত গণনা করো, তবে তা গুনে শেষ করতে পারবে না। নিশ্চয়ই আল্লাহ ক্ষমাশীল, পরম দয়ালু।',
      'পর্দায় শুধু প্রথম অংশের সহজ অনুবাদ দেখানো হয়েছে; এটা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("তাই সবসময় বলি: আলহামদুলিল্লাহ") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আন-নাহল, আয়াত ১৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['পর্দায় অনুবাদে আয়াতের শেষ অংশ (নিশ্চয়ই আল্লাহ ক্ষমাশীল, পরম দয়ালু) ছোট রাখার জন্য বাদ দেওয়া হয়েছে; তিলাওয়াতে পুরো আয়াত আছে'],
  }),
  geminiReel({
    id: 'reel29',
    theme: 'peach',
    number: 29,
    kind: 'ayah',
    title: 'আমাদের রব সবচেয়ে মহান',
    parts: [
      {lines: [{style: 'title', text: 'সবচেয়ে মহান কে?'}]},
      {
        lines: [
          {style: 'arabic', text: 'سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى'},
          {style: 'source', text: 'সূরা আল-আ\'লা, আয়াত ১', delay: 1.5},
        ],
        // the whole ayah
        quran: {ref: '87:1'},
      },
      {
        lines: [
          {style: 'body', text: 'তোমার মহান রবের নামের পবিত্রতা ঘোষণা করো।'},
          {style: 'note', text: 'তাই এসো বলি: সুবহানাল্লাহ', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'snow-peaks',
        sound: 'mountain-wind',
        look: 'সূর্যোদয়ের সোনালি আলোয় বরফঢাকা উঁচু পাহাড়ের সারি',
        voice: 'সবচেয়ে মহান কে, জানো?',
        prompt: veoVoice('A row of tall snowy mountain peaks lit by warm golden sunrise light, with a clear pale sky above.', 'soft high mountain wind', 'সবচেয়ে মহান কে, জানো?'),
        tint: ['#F6CBA8', '#5E4A5A'],
      },
      {
        art: 'clouds-valley',
        sound: 'wind',
        look: 'বিশাল আকাশে ধীরে ভেসে চলা গোলাপি-কমলা মেঘ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Soft pink and orange clouds drifting slowly high in a vast open sky at sunset, seen from above the clouds, very calm.', 'a very soft high wind'),
        tint: ['#F4B9A0', '#6A4E6E'],
      },
      {
        art: 'misty-lake',
        sound: 'water',
        look: 'ভোরের হালকা রঙ প্রতিফলিত শান্ত হ্রদ',
        voice: 'আমাদের রব আল্লাহ সবচেয়ে মহান। তাই এসো বলি, সুবহানাল্লাহ।',
        prompt: veoVoice('A calm lake perfectly reflecting a soft pastel peach and lilac sunrise sky, with tiny gentle ripples and light mist on the water.', 'tiny gentle ripples of water', 'আমাদের রব আল্লাহ সবচেয়ে মহান। তাই এসো বলি, সুবহানাল্লাহ।'),
        tint: ['#F7D2B6', '#5C5A7A'],
      },
    ],
    sources: ['সূরা আল-আ\'লা ৮৭:১ — سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: سَبِّحِ اسْمَ رَبِّكَ الْأَعْلَى',
      'অনুবাদ: তোমার সর্বোচ্চ (মহান) রবের নামের পবিত্রতা ঘোষণা করো।',
      'বাচ্চাদের জন্য শিক্ষা ("তাই এসো বলি: সুবহানাল্লাহ") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না',
      'সূত্র: সূরা আল-আ\'লা, আয়াত ১',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['"الْأَعْلَى" অর্থ "সর্বোচ্চ"; বাচ্চাদের জন্য সহজ করে "মহান" লেখা হয়েছে'],
  }),
  geminiReel({
    id: 'reel30',
    theme: 'teal',
    number: 30,
    kind: 'dua',
    title: 'মাফ ও দয়া চাওয়ার দোয়া',
    parts: [
      {lines: [{style: 'title', text: 'একটা ছোট্ট দোয়া শিখি'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ'},
          {style: 'source', text: 'সূরা আল-মুমিনুন, আয়াত ১১৮', delay: 2},
        ],
        // the whole ayah
        quran: {ref: '23:118'},
      },
      {
        lines: [
          {style: 'body', text: 'বলো: হে আমার রব, মাফ করো, দয়া করো। তুমিই সবচেয়ে বড় দয়ালু।'},
          {style: 'note', text: 'প্রতিদিন এই দোয়াটা পড়ি', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'lotus-pond',
        sound: 'rain',
        look: 'শান্ত সবুজ পুকুরে পদ্মপাতার ওপর হালকা বৃষ্টি',
        voice: 'এসো, আল্লাহর কাছে চাওয়ার একটা ছোট্ট দোয়া শিখি।',
        prompt: veoVoice('Gentle rain falling on a calm green pond covered with round lily pads, small rings spreading softly on the water.', 'soft gentle rain on water', 'এসো, আল্লাহর কাছে চাওয়ার একটা ছোট্ট দোয়া শিখি।'),
        tint: ['#8FCFC4', '#24524E'],
      },
      {
        art: 'sea-moon',
        sound: 'waves',
        look: 'শান্ত সাগরের ওপর মেঘ ভেদ করে নামা রোদের রেখা (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Soft rays of sunlight breaking through clouds and shining down on a quiet, calm sea, very peaceful and wide.', 'very soft distant waves'),
        tint: ['#A7D8D6', '#2B4E5E'],
      },
      {
        art: 'white-blossom',
        sound: 'wind',
        look: 'ভোরের নরম আলোয় শিশিরভেজা সাদা জুঁই ফুল',
        voice: 'আল্লাহ সবচেয়ে বড় দয়ালু। তাই এসো, প্রতিদিন এই দোয়াটা পড়ি।',
        prompt: veoVoice('Small white jasmine flowers with tiny dewdrops on green leaves, glowing in soft early morning light, moving very gently.', 'quiet fresh morning air and a light breeze', 'আল্লাহ সবচেয়ে বড় দয়ালু। তাই এসো, প্রতিদিন এই দোয়াটা পড়ি।'),
        tint: ['#D6EFE8', '#3E6A5E'],
      },
    ],
    sources: ['সূরা আল-মুমিনুন ২৩:১১৮ — وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: وَقُل رَّبِّ اغْفِرْ وَارْحَمْ وَأَنتَ خَيْرُ الرَّاحِمِينَ',
      'অনুবাদ: আর বলো, হে আমার রব, ক্ষমা করো ও দয়া করো, আর তুমিই শ্রেষ্ঠ দয়ালু।',
      'বাচ্চাদের জন্য সহজ অনুবাদ ("মাফ করো, দয়া করো; তুমিই সবচেয়ে বড় দয়ালু") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-মুমিনুন, আয়াত ১১৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, ব্যাঙ, পোকা, লেখা বা মিউজিক নেই',
    ],
    unsure: [],
  }),
  geminiReel({
    id: 'reel31',
    theme: 'gold',
    number: 31,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-কাওসার',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-কাওসার'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nإِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ ۝\nفَصَلِّ لِرَبِّكَ وَانْحَرْ ۝\nإِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ'},
          {style: 'source', text: 'সূরা আল-কাওসার, আয়াত ১–৩', delay: 2},
        ],
        // the whole surah, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '108:1'}, {ref: '108:2'}, {ref: '108:3'}],
      },
      {
        lines: [
          {style: 'body', text: 'আমি তোমাকে কাওসার (অনেক কল্যাণ) দিয়েছি। তাই তোমার রবের জন্য নামাজ পড়ো ও কুরবানি করো। তোমার শত্রুই তো শিকড়কাটা।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'forest-stream',
        sound: 'stream',
        look: 'সবুজ উপত্যকায় মসৃণ পাথরের মাঝে স্বচ্ছ ঝরনার পানি',
        voice: 'এসো, কুরআনের সবচেয়ে ছোট সূরাটা শিখি।',
        prompt: veoVoice('A small clear spring of fresh water bubbling up between smooth round stones in a green valley, sparkling in soft morning light.', 'gently bubbling fresh water', 'এসো, কুরআনের সবচেয়ে ছোট সূরাটা শিখি।'),
        tint: ['#E8D9A0', '#4E5E3A'],
      },
      {
        art: 'river-valley',
        sound: 'stream',
        look: 'সোনালি আকাশের নিচে সবুজ পাড়ের মাঝ দিয়ে ধীরে বয়ে চলা স্বচ্ছ নদী (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A wide clear river with sparkling water flowing slowly between soft green banks under a warm golden sky, very calm and wide.', 'a softly flowing river'),
        tint: ['#F0D9A0', '#3E5A50'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'ভোরের আলোয় বাতাসে ঢেউ খেলা সবুজ গমের মাঠ',
        voice: 'আল্লাহ আমাদের অনেক কিছু দেন। তাই আমরা আল্লাহর জন্য নামাজ পড়ি।',
        prompt: veoVoice('A vast field of young green wheat moving in soft waves in the wind, glowing in warm sunrise light under a clear sky.', 'a gentle wind over the field', 'আল্লাহ আমাদের অনেক কিছু দেন। তাই আমরা আল্লাহর জন্য নামাজ পড়ি।'),
        tint: ['#F2E2A6', '#5A6A30'],
      },
    ],
    sources: [
      'সূরা আল-কাওসার ১০৮:১ — إِنَّا أَعْطَيْنَاكَ الْكَوْثَرَ',
      'সূরা আল-কাওসার ১০৮:২ — فَصَلِّ لِرَبِّكَ وَانْحَرْ',
      'সূরা আল-কাওসার ১০৮:৩ — إِنَّ شَانِئَكَ هُوَ الْأَبْتَرُ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'তিন আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: নিশ্চয়ই আমি তোমাকে কাওসার দান করেছি। অতএব তোমার রবের উদ্দেশ্যে নামাজ পড়ো ও কুরবানি করো। নিশ্চয়ই তোমার প্রতি বিদ্বেষ পোষণকারীই শিকড়কাটা (নির্বংশ)।',
      '"কাওসার (অনেক কল্যাণ)" ব্যাখ্যা বাচ্চাদের জন্য ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহর জন্য নামাজ পড়ি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-কাওসার, আয়াত ১–৩',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: [
      '"কাওসার" শব্দের ব্যাখ্যা হিসেবে শুধু আভিধানিক অর্থ "অনেক কল্যাণ" দেওয়া হয়েছে (হাদিসের ব্যাখ্যা যোগ করা হয়নি)',
      'শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই',
    ],
  }),
  geminiReel({
    id: 'reel32',
    theme: 'orange',
    number: 32,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-আসর',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-আসর'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nوَالْعَصْرِ ۝\nإِنَّ الْإِنسَانَ لَفِي خُسْرٍ ۝\nإِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ'},
          {style: 'source', text: 'সূরা আল-আসর, আয়াত ১–৩', delay: 2},
        ],
        // the whole surah, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '103:1'}, {ref: '103:2'}, {ref: '103:3'}],
      },
      {
        lines: [
          {style: 'body', text: 'সময়ের শপথ। মানুষ অবশ্যই ক্ষতির মধ্যে আছে। তবে তারা নয়, যারা ঈমান আনে, ভালো কাজ করে, একে অপরকে সত্যের কথা বলে আর ধৈর্যের কথা বলে।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'clouds-part',
        sound: 'wind',
        look: 'সবুজ পাহাড়ের ওপর নীল বিকেলের আকাশে দ্রুত ভেসে যাওয়া মেঘ (টাইমল্যাপস)',
        voice: 'এসো, সময় নিয়ে একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('A gentle timelapse of soft white clouds moving across a blue afternoon sky above quiet green hills, with light and shadow sliding over the land.', 'a soft steady breeze', 'এসো, সময় নিয়ে একটা ছোট্ট সূরা শিখি।'),
        tint: ['#F6C38A', '#4E5E7A'],
      },
      {
        art: 'dusk-lake',
        sound: 'water',
        look: 'শান্ত হ্রদের ওপর বিকেলের উষ্ণ সোনালি রোদ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Warm late-afternoon sun shining low over a calm lake, long golden light on gentle ripples, very peaceful and wide.', 'tiny gentle ripples of water'),
        tint: ['#F4B070', '#4A3E5A'],
      },
      {
        art: 'autumn-forest',
        sound: 'leaves',
        look: 'বিকেলের নরম আলোয় শান্ত বনে ধীরে ঝরে পড়া রঙিন পাতা',
        voice: 'সময় খুব দামি। তাই আমরা ভালো কাজ করবো, আর সবাইকে ভালো কথা বলবো।',
        prompt: veoVoice('Colourful orange and yellow autumn leaves falling slowly in a quiet forest, glowing in soft warm afternoon light.', 'soft rustling leaves', 'সময় খুব দামি। তাই আমরা ভালো কাজ করবো, আর সবাইকে ভালো কথা বলবো।'),
        tint: ['#F2A65A', '#5A3A2A'],
      },
    ],
    sources: [
      'সূরা আল-আসর ১০৩:১ — وَالْعَصْرِ',
      'সূরা আল-আসর ১০৩:২ — إِنَّ الْإِنسَانَ لَفِي خُسْرٍ',
      'সূরা আল-আসর ১০৩:৩ — إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ وَتَوَاصَوْا بِالْحَقِّ وَتَوَاصَوْا بِالصَّبْرِ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'তিন আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: সময়ের শপথ। নিশ্চয়ই মানুষ ক্ষতির মধ্যে আছে। তবে তারা নয়, যারা ঈমান এনেছে, সৎকাজ করেছে, পরস্পরকে সত্যের উপদেশ দিয়েছে এবং ধৈর্যের উপদেশ দিয়েছে।',
      'বাচ্চাদের জন্য সহজ অনুবাদ ("সত্যের কথা বলে আর ধৈর্যের কথা বলে") ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("সময় খুব দামি, তাই ভালো কাজ করবো") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আসর, আয়াত ১–৩',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই'],
  }),
  geminiReel({
    id: 'reel33',
    theme: 'violet',
    number: 33,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-ইখলাস',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-ইখলাস'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nقُلْ هُوَ اللّٰهُ أَحَدٌ ۝\nاللّٰهُ الصَّمَدُ ۝\nلَمْ يَلِدْ وَلَمْ يُولَدْ ۝\nوَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ'},
          {style: 'source', text: 'সূরা আল-ইখলাস, আয়াত ১–৪', delay: 2},
        ],
        // the whole surah, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '112:1'}, {ref: '112:2'}, {ref: '112:3'}, {ref: '112:4'}],
      },
      {
        lines: [
          {style: 'body', text: 'বলো, তিনি আল্লাহ, এক। আল্লাহ কারও মুখাপেক্ষী নন, সবাই তাঁর কাছে চায়। তিনি কাউকে জন্ম দেননি, তাঁকেও কেউ জন্ম দেয়নি। আর তাঁর সমান কেউ নেই।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'fajr-horizon',
        sound: 'water',
        look: 'ভোরের আকাশে শান্ত পানির ওপর জ্বলজ্বলে একটি শুকতারা',
        voice: 'এসো, আল্লাহকে চেনার একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('A single bright morning star shining alone in a soft violet dawn sky above a calm, still lake, with a faint glow on the horizon.', 'very quiet still water', 'এসো, আল্লাহকে চেনার একটা ছোট্ট সূরা শিখি।'),
        tint: ['#C8B6E8', '#2E2A50'],
      },
      {
        art: 'desert-day',
        sound: 'wind',
        look: 'পরিষ্কার আকাশের নিচে মসৃণ সোনালি বালিয়াড়ি, বাতাসে হালকা বালি উড়ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A vast desert of smooth golden sand dunes under a clear soft sky, with a light wind gently moving fine sand over the ridges, very calm and wide.', 'a soft desert wind'),
        tint: ['#D8C0E0', '#5A4060'],
      },
      {
        art: 'sunrise-hills',
        sound: 'waves',
        look: 'বিশাল খোলা সাগরের দিগন্তে উঠে আসা একটি সূর্য',
        voice: 'আল্লাহ এক। তাঁর মতো আর কেউ নেই। তাই আমরা শুধু আল্লাহর ইবাদত করি।',
        prompt: veoVoice('One bright sun slowly rising over a wide open ocean horizon, soft lilac and gold colours spreading across the calm water.', 'very soft gentle waves', 'আল্লাহ এক। তাঁর মতো আর কেউ নেই। তাই আমরা শুধু আল্লাহর ইবাদত করি।'),
        tint: ['#E2C6F0', '#3E3A6A'],
      },
    ],
    sources: [
      'সূরা আল-ইখলাস ১১২:1 — قُلْ هُوَ اللّٰهُ أَحَدٌ',
      'সূরা আল-ইখলাস ১১২:2 — اللّٰهُ الصَّمَدُ',
      'সূরা আল-ইখলাস ১১২:3 — لَمْ يَلِدْ وَلَمْ يُولَدْ',
      'সূরা আল-ইখলাস ১১২:4 — وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'চার আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: বলো, তিনি আল্লাহ, এক। আল্লাহ অমুখাপেক্ষী (সবাই তাঁর মুখাপেক্ষী)। তিনি কাউকে জন্ম দেননি এবং তাঁকেও জন্ম দেওয়া হয়নি। এবং তাঁর সমতুল্য কেউ নেই।',
      '"আস-সামাদ" এর সহজ অনুবাদ ("কারও মুখাপেক্ষী নন, সবাই তাঁর কাছে চায়") ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ এক, তাই শুধু আল্লাহর ইবাদত করি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ ঠিক কথাগুলো ঠিক উচ্চারণে বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-ইখলাস, আয়াত ১–৪',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই'],
  }),
  geminiReel({
    id: 'reel34',
    theme: 'mint',
    number: 34,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-ফালাক',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-ফালাক'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ الْفَلَقِ ۝\nمِن شَرِّ مَا خَلَقَ ۝\nوَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ ۝\nوَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ ۝\nوَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ'},
          {style: 'source', text: 'সূরা আল-ফালাক, আয়াত ১–৫', delay: 2},
        ],
        // the whole surah, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '113:1'}, {ref: '113:2'}, {ref: '113:3'}, {ref: '113:4'}, {ref: '113:5'}],
      },
      {
        lines: [
          {style: 'body', text: 'বলো, আমি ভোরের রবের কাছে আশ্রয় চাই: তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে, অন্ধকার রাতের অনিষ্ট থেকে, যারা গিঁটে ফুঁ দিয়ে জাদু করে তাদের অনিষ্ট থেকে, আর হিংসুকের অনিষ্ট থেকে।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'fajr-horizon',
        sound: 'wind',
        look: 'অন্ধকার পাহাড়ের ওপর ভোরের প্রথম আলো ফুটছে',
        voice: 'এসো, আল্লাহর কাছে আশ্রয় চাওয়ার একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('The first light of dawn breaking over dark mountain ridges, the sky slowly turning from deep blue to soft gold.', 'a quiet early morning breeze', 'এসো, আল্লাহর কাছে আশ্রয় চাওয়ার একটা ছোট্ট সূরা শিখি।'),
        tint: ['#A8E0C8', '#1E3A4A'],
      },
      {
        art: 'starry-lake',
        sound: 'water',
        look: 'শান্ত হ্রদের ওপর তারাভরা রাতের আকাশ ধীরে ভোর হয়ে যাচ্ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A gentle timelapse of a dark starry night sky over a calm lake slowly brightening into a soft dawn, the stars fading as the light grows, very calm and wide.', 'very quiet still water'),
        tint: ['#9ED6C0', '#1C2E44'],
      },
      {
        art: 'canopy',
        sound: 'leaves',
        look: 'কুয়াশা সরে যাওয়া শান্ত বনে উঁচু গাছের ফাঁক দিয়ে সকালের উজ্জ্বল রোদ',
        voice: 'ভয় পেলে আমরা আল্লাহর কাছে আশ্রয় চাই। আল্লাহই আমাদের রক্ষা করেন।',
        prompt: veoVoice('Bright morning sunlight shining through tall green trees in a peaceful forest, soft mist slowly lifting from the ground.', 'soft rustling leaves', 'ভয় পেলে আমরা আল্লাহর কাছে আশ্রয় চাই। আল্লাহই আমাদের রক্ষা করেন।'),
        tint: ['#C4ECD8', '#2E5A44'],
      },
    ],
    sources: [
      'সূরা আল-ফালাক ১১৩:1 — قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ',
      'সূরা আল-ফালাক ১১৩:2 — مِن شَرِّ مَا خَلَقَ',
      'সূরা আল-ফালাক ১১৩:3 — وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ',
      'সূরা আল-ফালাক ১১৩:4 — وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ',
      'সূরা আল-ফালাক ১১৩:5 — وَمِن شَرِّ حَاسِدٍ إِذَا حَسَدَ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'পাঁচ আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: বলো, আমি আশ্রয় চাই ভোরের রবের কাছে, তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে, অন্ধকার রাতের অনিষ্ট থেকে যখন তা ছেয়ে যায়, গিঁটে ফুঁ দেওয়া নারীদের অনিষ্ট থেকে, এবং হিংসুকের অনিষ্ট থেকে যখন সে হিংসা করে।',
      '"النَّفَّاثَاتِ فِي الْعُقَدِ" এর সহজ অনুবাদ ("যারা গিঁটে ফুঁ দিয়ে জাদু করে") বাচ্চাদের জন্য ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("ভয় পেলে আল্লাহর কাছে আশ্রয় চাই") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-ফালাক, আয়াত ১–৫',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', 'অনুবাদে "যখন তা ছেয়ে যায়" ও "যখন সে হিংসা করে" অংশ ছোট রাখার জন্য বাদ দেওয়া হয়েছে'],
  }),
  geminiReel({
    id: 'reel35',
    theme: 'rose',
    number: 35,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আন-নাস',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আন-নাস'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nقُلْ أَعُوذُ بِرَبِّ النَّاسِ ۝\nمَلِكِ النَّاسِ ۝\nإِلٰهِ النَّاسِ ۝'},
          {style: 'source', text: 'সূরা আন-নাস, আয়াত ১–৩', delay: 2},
        ],
        // the surah in two halves, ayah by ayah (41 s is too long for one clip)
        quran: [{ref: '1:1'}, {ref: '114:1'}, {ref: '114:2'}, {ref: '114:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ ۝\nالَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ ۝\nمِنَ الْجِنَّةِ وَالنَّاسِ'},
          {style: 'source', text: 'সূরা আন-নাস, আয়াত ৪–৬', delay: 2},
        ],
        quran: [{ref: '114:4'}, {ref: '114:5'}, {ref: '114:6'}],
      },
      {
        lines: [
          {style: 'body', text: 'বলো, আমি আশ্রয় চাই মানুষের রবের কাছে, মানুষের বাদশাহর কাছে, মানুষের ইলাহের কাছে: কুমন্ত্রণা দিয়ে লুকিয়ে যাওয়া শয়তানের অনিষ্ট থেকে, যে মানুষের মনে কুমন্ত্রণা দেয়, জিন ও মানুষের মধ্য থেকে।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'dawn-cove',
        sound: 'waves',
        look: 'ভোরের নরম আলোয় নুড়ি-পাথরের শান্ত সৈকতে ছোট ছোট ঢেউ',
        voice: 'এসো, কুরআনের শেষ সূরাটা শিখি।',
        prompt: veoVoice('Small gentle waves washing softly over a quiet shore of smooth round pebbles in soft pink dawn light.', 'very soft gentle waves on pebbles', 'এসো, কুরআনের শেষ সূরাটা শিখি।'),
        tint: ['#F2C2C8', '#4A3E5A'],
      },
      {
        art: 'river-valley',
        sound: 'stream',
        look: 'সকালের আলোয় আঁকাবাঁকা নদীসহ বিশাল শান্ত উপত্যকা, আকাশে ধীরে ভাসছে মেঘ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A wide peaceful green valley with a winding river, soft clouds drifting slowly across the sky in gentle morning light, very calm and wide.', 'a softly flowing distant river'),
        tint: ['#F0C8CC', '#3E4E5A'],
      },
      {
        art: 'misty-lake',
        sound: 'water',
        look: 'সূর্যোদয়ে শান্ত পাহাড়ি হ্রদের ওপর ধীরে ভেসে যাওয়া কুয়াশা (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A calm mountain lake at sunrise with soft mist drifting slowly across the still water, gentle pink and gold light, very calm and wide.', 'very quiet still water'),
        tint: ['#F4CCD2', '#3A4A5E'],
      },
      {
        art: 'wildflowers',
        sound: 'wind',
        look: 'উজ্জ্বল নীল আকাশের নিচে সাদা ডেইজি ফুলের শান্ত মাঠ',
        voice: 'মনে খারাপ চিন্তা এলে আমরা আল্লাহর কাছে আশ্রয় চাই। আল্লাহ আমাদের ভালো রাখেন।',
        prompt: veoVoice('A calm field of small white daisies swaying gently under a bright clear blue sky with soft white clouds.', 'a light gentle breeze', 'মনে খারাপ চিন্তা এলে আমরা আল্লাহর কাছে আশ্রয় চাই। আল্লাহ আমাদের ভালো রাখেন।'),
        tint: ['#F6D6DA', '#4E6A4A'],
      },
    ],
    sources: [
      'সূরা আন-নাস ১১৪:1 — قُلْ أَعُوذُ بِرَبِّ النَّاسِ',
      'সূরা আন-নাস ১১৪:2 — مَلِكِ النَّاسِ',
      'সূরা আন-নাস ১১৪:3 — إِلٰهِ النَّاسِ',
      'সূরা আন-নাস ১১৪:4 — مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ',
      'সূরা আন-নাস ১১৪:5 — الَّذِي يُوَسْوِسُ فِي صُدُورِ النَّاسِ',
      'সূরা আন-নাস ১১৪:6 — مِنَ الْجِنَّةِ وَالنَّاسِ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'ছয় আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: বলো, আমি আশ্রয় চাই মানুষের রবের কাছে, মানুষের অধিপতির কাছে, মানুষের ইলাহের কাছে, আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট থেকে, যে মানুষের অন্তরে কুমন্ত্রণা দেয়, জিনের মধ্য থেকে ও মানুষের মধ্য থেকে।',
      '"الْوَسْوَاسِ الْخَنَّاسِ" এর সহজ অনুবাদ ("কুমন্ত্রণা দিয়ে লুকিয়ে যাওয়া শয়তান") ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("মনে খারাপ চিন্তা এলে আল্লাহর কাছে আশ্রয় চাই") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আন-নাস, আয়াত ১–৬',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"আল-ওয়াসওয়াস" কে সহজ করে "শয়তান" বলা হয়েছে'],
  }),
  geminiReel({
    id: 'reel36',
    theme: 'coral',
    number: 36,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: কুরাইশ',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: কুরাইশ'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nلِإِيلَافِ قُرَيْشٍ ۝\nإِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ ۝'},
          {style: 'source', text: 'সূরা কুরাইশ, আয়াত ১–২', delay: 2},
        ],
        // the surah in two halves, ayah by ayah (33 s is too long for one clip)
        quran: [{ref: '1:1'}, {ref: '106:1'}, {ref: '106:2'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ ۝\nالَّذِي أَطْعَمَهُم مِّن جُوعٍ\nوَآمَنَهُم مِّنْ خَوْفٍ'},
          {style: 'source', text: 'সূরা কুরাইশ, আয়াত ৩–৪', delay: 2},
        ],
        quran: [{ref: '106:3'}, {ref: '106:4'}],
      },
      {
        lines: [
          {style: 'body', text: 'কুরাইশরা শীত ও গরমের সফরে অভ্যস্ত ছিল। তাই তারা যেন এই ঘরের (কাবার) রবের ইবাদত করে, যিনি তাদের ক্ষুধায় খাবার দিয়েছেন আর ভয় থেকে নিরাপদ রেখেছেন।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'snowy-pines',
        sound: 'wind',
        look: 'শান্ত পাইন বনে আস্তে আস্তে তুষার পড়ছে (শীত)',
        voice: 'এসো, আরেকটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Soft snow gently falling in a quiet pine forest in winter, white snow resting on the green branches, calm grey-blue light.', 'a very soft winter breeze', 'এসো, আরেকটা ছোট্ট সূরা শিখি।'),
        tint: ['#F2C0B0', '#3A4A5E'],
      },
      {
        art: 'desert-day',
        sound: 'wind',
        look: 'গ্রীষ্মের উজ্জ্বল আকাশের নিচে স্বচ্ছ পানির পাশে খেজুর গাছের মরূদ্যান (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A peaceful desert oasis with tall date palm trees beside a small pool of clear water, golden sand around it, under a bright summer sky, very calm and wide.', 'a warm soft desert breeze through palm leaves'),
        tint: ['#F4B49A', '#5A4A3A'],
      },
      {
        art: 'valley-lake',
        sound: 'water',
        look: 'সবুজ পাহাড়ের মাঝে শান্ত, নিরাপদ হ্রদ, নরম সকালের আলো (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A calm, sheltered lake surrounded by soft green hills in gentle morning light, the water perfectly still with tiny ripples, very peaceful and wide.', 'very quiet still water'),
        tint: ['#F0BCA8', '#2E4A4A'],
      },
      {
        art: 'orange-tree',
        sound: 'leaves',
        look: 'উষ্ণ রোদে পাকা লাল ডালিমে ভরা ডাল',
        voice: 'আল্লাহ আমাদের খাবার দেন, নিরাপদে রাখেন। তাই আমরা আল্লাহর ইবাদত করি।',
        prompt: veoVoice('Green branches heavy with ripe red pomegranates glowing in warm golden sunlight, leaves moving gently in the breeze.', 'soft rustling leaves', 'আল্লাহ আমাদের খাবার দেন, নিরাপদে রাখেন। তাই আমরা আল্লাহর ইবাদত করি।'),
        tint: ['#F6C2AE', '#5E3A34'],
      },
    ],
    sources: [
      'সূরা কুরাইশ ১০৬:1 — لِإِيلَافِ قُرَيْشٍ',
      'সূরা কুরাইশ ১০৬:2 — إِيلَافِهِمْ رِحْلَةَ الشِّتَاءِ وَالصَّيْفِ',
      'সূরা কুরাইশ ১০৬:3 — فَلْيَعْبُدُوا رَبَّ هٰذَا الْبَيْتِ',
      'সূরা কুরাইশ ১০৬:4 — الَّذِي أَطْعَمَهُم مِّن جُوعٍ وَآمَنَهُم مِّنْ خَوْفٍ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'চার আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: কুরাইশের আসক্তির কারণে, শীত ও গ্রীষ্মের সফরে তাদের আসক্তির কারণে, তারা যেন এই ঘরের রবের ইবাদত করে, যিনি তাদের ক্ষুধায় আহার দিয়েছেন এবং ভয় থেকে নিরাপদ করেছেন।',
      'বাচ্চাদের জন্য সহজ অনুবাদ ("কুরাইশরা শীত ও গরমের সফরে অভ্যস্ত ছিল") ও "এই ঘর (কাবা)" ব্যাখ্যা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ খাবার দেন, নিরাপদে রাখেন, তাই ইবাদত করি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা কুরাইশ, আয়াত ১–৪',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', 'প্রথম দুই আয়াতের অনুবাদ বাচ্চাদের জন্য সহজ করে একটা বাক্যে লেখা হয়েছে'],
  }),
  geminiReel({
    id: 'reel37',
    theme: 'sky',
    number: 37,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আন-নাসর',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আন-নাসর'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nإِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ ۝\nوَرَأَيْتَ النَّاسَ يَدْخُلُونَ\nفِي دِينِ اللّٰهِ أَفْوَاجًا ۝\nفَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ\nإِنَّهُ كَانَ تَوَّابًا'},
          {style: 'source', text: 'সূরা আন-নাসর, আয়াত ১–৩', delay: 2},
        ],
        // the whole surah, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '110:1'}, {ref: '110:2'}, {ref: '110:3'}],
      },
      {
        lines: [
          {style: 'body', text: 'যখন আল্লাহর সাহায্য ও বিজয় আসবে, আর তুমি দেখবে মানুষ দলে দলে আল্লাহর দ্বীনে আসছে, তখন তোমার রবের প্রশংসা করো আর তাঁর কাছে মাফ চাও। তিনি তো তওবা কবুল করেন।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'clouds-part',
        sound: 'wind',
        look: 'কালো মেঘ সরে গিয়ে সবুজ মাঠের ওপর উজ্জ্বল রোদ',
        voice: 'এসো, আল্লাহর সাহায্যের একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Dark grey clouds slowly parting to let bright golden sunlight pour down over wide green fields, the land lighting up.', 'a soft breeze after rain', 'এসো, আল্লাহর সাহায্যের একটা ছোট্ট সূরা শিখি।'),
        tint: ['#A9CDEB', '#3A4E6A'],
      },
      {
        art: 'streams-join',
        sound: 'stream',
        look: 'সবুজ উপত্যকায় কয়েকটা ছোট পাহাড়ি ঝরনা মিলে এক চওড়া স্বচ্ছ নদী (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Several small clear mountain streams flowing together and joining into one wide, clear river in a green valley, seen from above, very calm and wide.', 'gently flowing water'),
        tint: ['#9CC8E8', '#2E4A5E'],
      },
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'সকালের উজ্জ্বল রোদে হলুদ সরিষা ফুলের বিশাল মাঠ',
        voice: 'আল্লাহ আমাদের সাহায্য করেন। তাই আমরা আল্লাহর প্রশংসা করি, আর তাঁর কাছে মাফ চাই।',
        prompt: veoVoice('A vast field of bright yellow mustard flowers swaying gently under a clear blue morning sky with soft white clouds.', 'a light gentle breeze', 'আল্লাহ আমাদের সাহায্য করেন। তাই আমরা আল্লাহর প্রশংসা করি, আর তাঁর কাছে মাফ চাই।'),
        tint: ['#C6E0F4', '#6A6A2E'],
      },
    ],
    sources: [
      'সূরা আন-নাসর ১১০:1 — إِذَا جَاءَ نَصْرُ اللّٰهِ وَالْفَتْحُ',
      'সূরা আন-নাসর ১১০:2 — وَرَأَيْتَ النَّاسَ يَدْخُلُونَ فِي دِينِ اللّٰهِ أَفْوَاجًا',
      'সূরা আন-নাসর ১১০:3 — فَسَبِّحْ بِحَمْدِ رَبِّكَ وَاسْتَغْفِرْهُ ۚ إِنَّهُ كَانَ تَوَّابًا',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'তিন আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: যখন আল্লাহর সাহায্য ও বিজয় আসবে, এবং তুমি মানুষকে দলে দলে আল্লাহর দ্বীনে প্রবেশ করতে দেখবে, তখন তোমার রবের প্রশংসাসহ তাসবিহ পাঠ করো এবং তাঁর কাছে ক্ষমা প্রার্থনা করো; নিশ্চয়ই তিনি তওবা কবুলকারী।',
      '"فَسَبِّحْ بِحَمْدِ رَبِّكَ" এর সহজ অনুবাদ ("তোমার রবের প্রশংসা করো") বাচ্চাদের জন্য ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ সাহায্য করেন, তাই প্রশংসা করি ও মাফ চাই") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আন-নাসর, আয়াত ১–৩',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"তাসবিহ পাঠ করো" অংশটা সহজ করে "প্রশংসা করো" লেখা হয়েছে'],
  }),
  geminiReel({
    id: 'reel38',
    theme: 'teal',
    number: 38,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-কাফিরুন',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-কাফিরুন'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nقُلْ يَا أَيُّهَا الْكَافِرُونَ ۝\nلَا أَعْبُدُ مَا تَعْبُدُونَ ۝\nوَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝'},
          {style: 'source', text: 'সূরা আল-কাফিরুন, আয়াত ১–৩', delay: 2},
        ],
        // the surah in two halves, ayah by ayah (44 s is too long for one clip)
        quran: [{ref: '1:1'}, {ref: '109:1'}, {ref: '109:2'}, {ref: '109:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ ۝\nوَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ ۝\nلَكُمْ دِينُكُمْ وَلِيَ دِينِ'},
          {style: 'source', text: 'সূরা আল-কাফিরুন, আয়াত ৪–৬', delay: 2},
        ],
        quran: [{ref: '109:4'}, {ref: '109:5'}, {ref: '109:6'}],
      },
      {
        lines: [
          {style: 'body', text: 'বলো, হে অবিশ্বাসীরা! তোমরা যার ইবাদত করো, আমি তার ইবাদত করি না, আর কখনো করব না। আর আমি যাঁর ইবাদত করি, তোমরা তাঁর ইবাদত করো না। তোমাদের ধর্ম তোমাদের, আমার ধর্ম আমার।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'lone-tree',
        sound: 'wind',
        look: 'ভোরের আলোয় সবুজ পাহাড়ের ওপর একটা সোজা, শক্ত গাছ, নিচে কুয়াশা',
        voice: 'এসো, আজ নতুন একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('A single tall, straight tree standing firm on top of a green hill at sunrise, soft mist in the valley below, golden light on its leaves.', 'a soft morning breeze', 'এসো, আজ নতুন একটা ছোট্ট সূরা শিখি।'),
        tint: ['#9EDCD4', '#24484A'],
      },
      {
        art: 'river-valley',
        sound: 'water',
        look: 'সবুজ উপত্যকায় পাশাপাশি বয়ে চলা দুই রঙের দুটো নদী, একটা নীল আরেকটা সবুজ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Two rivers of different colours, one clear blue and one emerald green, flowing calmly side by side through a wide green valley, seen from high above, very calm and wide.', 'gently flowing water'),
        tint: ['#92D4CC', '#1E4446'],
      },
      {
        art: 'sunset-beach',
        sound: 'waves',
        look: 'শান্ত সমুদ্রের পানিতে সূর্যের আলোর সোজা উজ্জ্বল পথ (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A calm turquoise sea at golden hour, a straight shining path of sunlight on the gentle water leading to the horizon, very peaceful and wide.', 'soft gentle waves'),
        tint: ['#A6E0D8', '#2A4E50'],
      },
      {
        art: 'canopy',
        sound: 'leaves',
        look: 'রোদ পড়া সবুজ বনের মাঝ দিয়ে একটা পরিষ্কার সোজা পথ',
        voice: 'আমরা শুধু আল্লাহরই ইবাদত করি, আর কারো না।',
        prompt: veoVoice('A clear, straight path running through a bright green forest, warm sunbeams falling through the leaves onto the path, leaves moving gently.', 'soft rustling leaves', 'আমরা শুধু আল্লাহরই ইবাদত করি, আর কারো না।'),
        tint: ['#B0E4DC', '#2E4A3A'],
      },
    ],
    sources: [
      'সূরা আল-কাফিরুন ১০৯:1 — قُلْ يَا أَيُّهَا الْكَافِرُونَ',
      'সূরা আল-কাফিরুন ১০৯:2 — لَا أَعْبُدُ مَا تَعْبُدُونَ',
      'সূরা আল-কাফিরুন ১০৯:3 — وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ',
      'সূরা আল-কাফিরুন ১০৯:4 — وَلَا أَنَا عَابِدٌ مَّا عَبَدتُّمْ',
      'সূরা আল-কাফিরুন ১০৯:5 — وَلَا أَنتُمْ عَابِدُونَ مَا أَعْبُدُ',
      'সূরা আল-কাফিরুন ১০৯:6 — لَكُمْ دِينُكُمْ وَلِيَ دِينِ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'ছয় আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো (বিশেষ করে عَابِدٌ مَّا ও عَبَدتُّمْ এর তাশদিদ)',
      'অনুবাদ: বলো, হে কাফিররা! আমি তার ইবাদত করি না যার ইবাদত তোমরা করো, এবং তোমরাও তাঁর ইবাদতকারী নও যাঁর ইবাদত আমি করি। আর আমি তার ইবাদতকারী হব না যার ইবাদত তোমরা করেছ, এবং তোমরাও তাঁর ইবাদতকারী নও যাঁর ইবাদত আমি করি। তোমাদের দ্বীন তোমাদের, আমার দ্বীন আমার।',
      'বাচ্চাদের জন্য সহজ অনুবাদ (৩ ও ৫ নং আয়াত একবার বলা, "দ্বীন" কে "ধর্ম" লেখা) ঠিক আছে কি না',
      '"কাফিরুন" কে "অবিশ্বাসীরা" অনুবাদ করা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আমরা শুধু আল্লাহরই ইবাদত করি, আর কারো না") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-কাফিরুন, আয়াত ১–৬',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '৩ ও ৫ নং আয়াত একই, তাই বাংলা অনুবাদে একবারই বলা হয়েছে', 'তিলাওয়াত ৪৪ সেকেন্ড, তাই রিলটা প্রায় ১ মিনিটের হবে'],
  }),
  geminiReel({
    id: 'reel39',
    theme: 'orange',
    number: 39,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-ফাতিহা',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-ফাতিহা'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ ۝\nالْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ ۝\nالرَّحْمٰنِ الرَّحِيمِ ۝\nمَالِكِ يَوْمِ الدِّينِ ۝'},
          {style: 'source', text: 'সূরা আল-ফাতিহা, আয়াত ১–৪', delay: 2},
        ],
        // the surah in two halves, ayah by ayah (46 s is too long for one clip); here the Bismillah is ayah 1
        quran: [{ref: '1:1'}, {ref: '1:2'}, {ref: '1:3'}, {ref: '1:4'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ ۝\nاهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ ۝\nصِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ\nغَيْرِ الْمَغْضُوبِ عَلَيْهِمْ\nوَلَا الضَّالِّينَ'},
          {style: 'source', text: 'সূরা আল-ফাতিহা, আয়াত ৫–৭', delay: 2},
        ],
        quran: [{ref: '1:5'}, {ref: '1:6'}, {ref: '1:7'}],
      },
      {
        lines: [
          {style: 'body', text: 'সব প্রশংসা আল্লাহর, যিনি সব জগতের রব, পরম দয়ালু, অতি দয়াময়, বিচার দিনের মালিক। আমরা শুধু তোমারই ইবাদত করি, শুধু তোমার কাছেই সাহায্য চাই। আমাদের সরল পথ দেখাও, তাদের পথ যাদের তুমি নিয়ামত দিয়েছ; যারা রাগের পাত্র বা পথহারা, তাদের পথ নয়।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'fajr-horizon',
        sound: 'wind',
        look: 'ভোরে দূরের পাহাড়ের পেছন থেকে প্রথম সোনালি আলো উঠছে',
        voice: 'এসো, কুরআনের প্রথম সূরাটা শিখি।',
        prompt: veoVoice('The very first golden light of dawn rising slowly behind distant layered hills, the sky turning from deep blue to soft orange.', 'a quiet early morning breeze', 'এসো, কুরআনের প্রথম সূরাটা শিখি।'),
        tint: ['#F8C89A', '#4A3626'],
      },
      {
        art: 'sunrise-hills',
        sound: 'wind',
        look: 'সূর্যের আলো ধীরে ধীরে বিশাল সবুজ ঢেউখেলানো পাহাড়ের ওপর ছড়িয়ে পড়ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Warm morning sunlight slowly sweeping across vast rolling green hills that stretch to the horizon, long soft shadows, very calm and wide.', 'a soft wind over the hills'),
        tint: ['#F6C08E', '#3E4A2A'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'সোনালি গমের মাঠের মাঝ দিয়ে দিগন্ত পর্যন্ত একটা লম্বা সোজা পথ (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A long, straight path running through a golden wheat field all the way to the horizon under a warm evening sky, the wheat swaying gently, very peaceful and wide.', 'wheat rustling in a gentle breeze'),
        tint: ['#FACE9E', '#5A4226'],
      },
      {
        art: 'misty-lake',
        sound: 'water',
        look: 'ভোরের গোলাপি-সোনালি আকাশের ছায়া পড়া শান্ত হ্রদ, হালকা কুয়াশা',
        voice: 'আমরা শুধু আল্লাহর কাছেই সাহায্য চাই, আর সঠিক পথ চাই।',
        prompt: veoVoice('A calm lake in the early morning with light mist drifting over the water, the soft pink and golden sky mirrored on its still surface.', 'very quiet still water', 'আমরা শুধু আল্লাহর কাছেই সাহায্য চাই, আর সঠিক পথ চাই।'),
        tint: ['#F8CCA6', '#3A3A4A'],
      },
    ],
    sources: [
      'সূরা আল-ফাতিহা ১:1 — بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ',
      'সূরা আল-ফাতিহা ১:2 — الْحَمْدُ لِلّٰهِ رَبِّ الْعَالَمِينَ',
      'সূরা আল-ফাতিহা ১:3 — الرَّحْمٰنِ الرَّحِيمِ',
      'সূরা আল-ফাতিহা ১:4 — مَالِكِ يَوْمِ الدِّينِ',
      'সূরা আল-ফাতিহা ১:5 — إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ',
      'সূরা আল-ফাতিহা ১:6 — اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ',
      'সূরা আল-ফাতিহা ১:7 — صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ',
    ],
    checklist: [
      'সাত আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো (বিশেষ করে مَالِكِ এর আলিফ, الضَّالِّينَ এর তাশদিদ)',
      'অনুবাদ: পরম করুণাময় অতি দয়ালু আল্লাহর নামে। সমস্ত প্রশংসা আল্লাহর, যিনি সকল জগতের রব। পরম করুণাময়, অতি দয়ালু। বিচার দিবসের মালিক। আমরা শুধু তোমারই ইবাদত করি এবং শুধু তোমারই সাহায্য চাই। আমাদের সরল পথ দেখাও, তাদের পথ যাদের তুমি অনুগ্রহ করেছ, যারা ক্রোধের পাত্র নয় এবং পথভ্রষ্টও নয়।',
      'বাচ্চাদের জন্য সহজ অনুবাদ (বিসমিল্লাহর অনুবাদ বাদ, শেষ আয়াত ছোট করে লেখা) ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("শুধু আল্লাহর কাছেই সাহায্য চাই, আর সঠিক পথ চাই") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-ফাতিহা, আয়াত ১–৭',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['এখানে বিসমিল্লাহকে সূরার প্রথম আয়াত ধরা হয়েছে (হাফস অনুযায়ী), তাই এর পাশে আয়াত চিহ্ন আছে', 'তিলাওয়াতের শেষে "আমিন" নেই (এটা কুরআনের অংশ নয়)', 'বাংলা অনুবাদ বাচ্চাদের জন্য ছোট করা হয়েছে; বিসমিল্লাহর অনুবাদ আলাদা করে লেখা হয়নি'],
  }),
  geminiReel({
    id: 'reel40',
    theme: 'peach',
    number: 40,
    kind: 'dua',
    title: 'দুনিয়া ও আখিরাতের ভালো চাওয়ার দোয়া',
    parts: [
      {lines: [{style: 'title', text: 'একটা ছোট্ট দোয়া শিখি'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَمِنْهُم مَّن يَقُولُ\nرَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً\nوَفِي الْآخِرَةِ حَسَنَةً\nوَقِنَا عَذَابَ النَّارِ'},
          {style: 'source', text: 'সূরা আল-বাকারা, আয়াত ২০১', delay: 2},
        ],
        // the whole ayah (the qari reads straight on into رَبَّنَا, so the dua alone cannot be cut cleanly)
        quran: {ref: '2:201'},
      },
      {
        lines: [
          {style: 'body', text: 'তাদের কেউ কেউ বলে: হে আমাদের রব, আমাদের দুনিয়াতেও ভালো দাও, আখিরাতেও ভালো দাও, আর আগুনের শাস্তি থেকে বাঁচাও।'},
          {style: 'note', text: 'দোয়াটা শুরু হয় "রব্বানা" থেকে, এসো প্রতিদিন পড়ি', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'tea-hills',
        sound: 'wind',
        look: 'সকালের নরম রোদে সবুজ ধানের সিঁড়ি-খেত, হালকা কুয়াশা',
        voice: 'এসো, দুনিয়া আর পরকালের ভালো চাওয়ার একটা দোয়া শিখি।',
        prompt: veoVoice('Green rice terraces stepping down a hillside, glowing in soft morning sunlight with light mist drifting between them.', 'a soft morning breeze', 'এসো, দুনিয়া আর পরকালের ভালো চাওয়ার একটা দোয়া শিখি।'),
        tint: ['#F8CDB4', '#3E4A30'],
      },
      {
        art: 'forest-stream',
        sound: 'stream',
        look: 'ফুলে ভরা গাছের মাঝ দিয়ে বয়ে চলা স্বচ্ছ ঝরনা, সবুজ উপত্যকা (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A lush green valley with a clear stream winding gently between blossoming trees full of soft pink and white flowers, warm soft light, very calm and wide.', 'a gently flowing stream'),
        tint: ['#F6C6AE', '#2E4A3E'],
      },
      {
        art: 'two-trees-sunset',
        sound: 'wind',
        look: 'শান্ত ঘাসের মাঠের ওপর দিয়ে ধীরে ভেসে যাওয়া গোলাপি-কমলা সন্ধ্যার মেঘ',
        voice: 'হে আল্লাহ, আমাদের দুনিয়াতেও ভালো দাও, পরকালেও ভালো দাও, আর আগুনের শাস্তি থেকে বাঁচাও।',
        prompt: veoVoice('Soft pink and orange sunset clouds drifting slowly across a wide sky above a calm grassy meadow, the grass moving gently.', 'a light evening breeze', 'হে আল্লাহ, আমাদের দুনিয়াতেও ভালো দাও, পরকালেও ভালো দাও, আর আগুনের শাস্তি থেকে বাঁচাও।'),
        tint: ['#FAD2BC', '#5A3A3A'],
      },
    ],
    sources: ['সূরা আল-বাকারা ২:২০১ — وَمِنْهُم مَّن يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: وَمِنْهُم مَّن يَقُولُ رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
      'অনুবাদ: আর তাদের মধ্যে কেউ কেউ বলে, হে আমাদের রব, আমাদের দুনিয়াতে কল্যাণ দাও এবং আখিরাতেও কল্যাণ দাও, এবং আমাদের আগুনের শাস্তি থেকে রক্ষা করো।',
      '"হাসানাহ" কে বাচ্চাদের জন্য "ভালো" লেখা ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই; "আখিরাত" এর বদলে "পরকাল" বলা)',
      'সূত্র: সূরা আল-বাকারা, আয়াত ২০১',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['পুরো আয়াত নেওয়া হয়েছে, কারণ শায়খ "রব্বানা" এর আগে থামেননি; দোয়া অংশ শুরু হয় "রব্বানা" থেকে, তা নোটে বলা আছে'],
  }),
  geminiReel({
    id: 'reel41',
    theme: 'violet',
    number: 41,
    kind: 'dua',
    title: 'বিপদের সময়ের দোয়া (ইউনুস আ.)',
    parts: [
      {lines: [{style: 'title', text: 'একটা ছোট্ট দোয়া শিখি'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا\nفَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ\nفَنَادَىٰ فِي الظُّلُمَاتِ\nأَن لَّا إِلٰهَ إِلَّا أَنتَ سُبْحَانَكَ\nإِنِّي كُنتُ مِنَ الظَّالِمِينَ'},
          {style: 'source', text: 'সূরা আল-আম্বিয়া, আয়াত ৮৭', delay: 2},
        ],
        // the whole ayah (the qari reads straight on into أَن لَّا إِلٰهَ, so the dua alone cannot be cut cleanly)
        quran: {ref: '21:87'},
      },
      {
        lines: [
          {style: 'body', text: 'আর মাছের সাথী ইউনুসের কথা মনে করো। সে রাগ করে চলে গিয়েছিল, আর ভেবেছিল আমি তাকে কষ্টে ফেলব না। তারপর সে অন্ধকারের মধ্যে ডেকে বলল: তুমি ছাড়া কোনো উপাস্য নেই, তুমি পবিত্র, আমি তো অন্যায়কারীদের একজন ছিলাম।'},
          {style: 'note', text: 'দোয়াটা শুরু হয় "লা ইলাহা ইল্লা আনতা" থেকে, বিপদে পড়লে পড়ি', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'sea-moon',
        sound: 'waves',
        look: 'ঘন মেঘের নিচে রাতের অন্ধকার সমুদ্র, ধীরে ঢেউ উঠছে, হালকা চাঁদের আলো',
        voice: 'এসো, বিপদে পড়লে একটা দোয়া শিখি।',
        prompt: veoVoice('A dark sea at night under heavy clouds, big waves rolling slowly, a faint silver moonlight glowing through a gap in the clouds.', 'deep slow ocean waves', 'এসো, বিপদে পড়লে একটা দোয়া শিখি।'),
        tint: ['#C4B2EC', '#241E44'],
      },
      {
        art: 'night-river',
        sound: 'water',
        look: 'গভীর নীল পানির নিচে, ওপর থেকে নরম আলোর রেখা নেমে আসছে, কোনো মাছ নেই (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A deep blue underwater view of empty open water, soft rays of sunlight shining down from the surface far above, tiny bubbles rising slowly, no fish or sea creatures at all, very calm.', 'soft muffled underwater sound'),
        tint: ['#B6A8E6', '#1C2448'],
      },
      {
        art: 'dawn-cove',
        sound: 'waves',
        look: 'অন্ধকার রাতের পর শান্ত সমুদ্রের ওপর সোনালি সূর্য উঠছে',
        voice: 'হে আল্লাহ, তুমি ছাড়া কোনো উপাস্য নেই, তুমি পবিত্র, আমি তো অন্যায়কারীদের একজন ছিলাম।',
        prompt: veoVoice('After the night, a golden sun rising slowly over a calm sea, the dark sky turning bright and the light spreading across the gentle water.', 'soft gentle waves on a calm morning', 'হে আল্লাহ, তুমি ছাড়া কোনো উপাস্য নেই, তুমি পবিত্র, আমি তো অন্যায়কারীদের একজন ছিলাম।'),
        tint: ['#D2C4F2', '#4A3A5E'],
      },
    ],
    sources: ['সূরা আল-আম্বিয়া ২১:৮৭ — وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: وَذَا النُّونِ إِذ ذَّهَبَ مُغَاضِبًا فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ فَنَادَىٰ فِي الظُّلُمَاتِ أَن لَّا إِلٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ',
      'অনুবাদ: আর মাছওয়ালা (ইউনুস)-কে স্মরণ করো, যখন সে রাগান্বিত হয়ে চলে গিয়েছিল এবং মনে করেছিল আমি তাকে সংকটে ফেলব না (তার ওপর সংকীর্ণতা আরোপ করব না)। তারপর সে অন্ধকারের মধ্য থেকে ডেকে বলল: তুমি ছাড়া কোনো ইলাহ নেই, তুমি পবিত্র, নিশ্চয়ই আমি জালিমদের অন্তর্ভুক্ত ছিলাম।',
      '"فَظَنَّ أَن لَّن نَّقْدِرَ عَلَيْهِ" এর বাচ্চাদের অনুবাদ ("ভেবেছিল আমি তাকে কষ্টে ফেলব না") তাফসির অনুযায়ী ঠিক আছে কি না',
      '"ইলাহ" কে "উপাস্য" আর "জালিম" কে "অন্যায়কারী" লেখা ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর পুরো দোয়ার অর্থ ঠিকমতো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আম্বিয়া, আয়াত ৮৭',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, মাছ, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['পুরো আয়াত নেওয়া হয়েছে, কারণ শায়খ "আল্লা ইলাহা" এর আগে থামেননি; দোয়া অংশ কোথা থেকে শুরু, তা নোটে বলা আছে', '"নাকদিরা আলাইহি" এর অর্থ নিয়ে তাফসিরে ব্যাখ্যা আছে; বাচ্চাদের জন্য সবচেয়ে প্রচলিত অর্থ ("কষ্টে/সংকটে ফেলব না") নেওয়া হয়েছে, আলেমকে দিয়ে যাচাই জরুরি'],
  }),
  geminiReel({
    id: 'reel42',
    theme: 'lime',
    number: 42,
    kind: 'dua',
    title: 'অন্তর ঠিক পথে রাখার দোয়া',
    parts: [
      {lines: [{style: 'title', text: 'একটা ছোট্ট দোয়া শিখি'}]},
      {
        lines: [
          {style: 'arabic', text: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا\nبَعْدَ إِذْ هَدَيْتَنَا\nوَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ\nإِنَّكَ أَنتَ الْوَهَّابُ'},
          {style: 'source', text: 'সূরা আলে ইমরান, আয়াত ৮', delay: 2},
        ],
        // the whole ayah, which is the whole dua
        quran: {ref: '3:8'},
      },
      {
        lines: [
          {style: 'body', text: 'হে আমাদের রব, তুমি আমাদের সঠিক পথ দেখানোর পর আমাদের অন্তর বাঁকা করে দিয়ো না, আর তোমার কাছ থেকে আমাদের দয়া দাও। নিশ্চয়ই তুমিই সবচেয়ে বড় দাতা।'},
          {style: 'note', text: 'প্রতিদিন এই দোয়াটা পড়ি', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'mist-valley',
        sound: 'wind',
        look: 'ভোরের কুয়াশা ঢাকা বনের ভেতর দিয়ে সূর্যের আলো ঢুকছে',
        voice: 'এসো, অন্তর ঠিক পথে রাখার একটা দোয়া শিখি।',
        prompt: veoVoice('Golden morning sunlight slowly breaking through thick fog in a quiet green forest, soft beams of light spreading between the tall trees.', 'a soft morning breeze in the trees', 'এসো, অন্তর ঠিক পথে রাখার একটা দোয়া শিখি।'),
        tint: ['#D6E8A0', '#34442A'],
      },
      {
        art: 'snow-peaks',
        sound: 'wind',
        look: 'উজ্জ্বল নীল আকাশের নিচে বরফঢাকা পাহাড়ের ছায়া পড়া স্বচ্ছ শান্ত হ্রদ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A perfectly clear, calm mountain lake reflecting snowy peaks under a bright blue sky, the water like a mirror, very calm and wide.', 'a very soft mountain breeze'),
        tint: ['#CDE4A4', '#2A4450'],
      },
      {
        art: 'wildflowers',
        sound: 'wind',
        look: 'উজ্জ্বল রোদে রংবেরঙের বুনো ফুলে ভরা মাঠ, হালকা বাতাসে দুলছে',
        voice: 'হে আমাদের রব, সঠিক পথ দেখানোর পর আমাদের অন্তর বাঁকা করো না, তোমার দয়া দাও, তুমিই সবচেয়ে বড় দাতা।',
        prompt: veoVoice('A sunny meadow full of colourful wildflowers swaying gently in a light breeze, soft green hills behind under a clear sky.', 'a light gentle breeze', 'হে আমাদের রব, সঠিক পথ দেখানোর পর আমাদের অন্তর বাঁকা করো না, তোমার দয়া দাও, তুমিই সবচেয়ে বড় দাতা।'),
        tint: ['#E0EEB2', '#4A5A2E'],
      },
    ],
    sources: ['সূরা আলে ইমরান ৩:৮ — رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِن لَّدُنكَ رَحْمَةً ۚ إِنَّكَ أَنتَ الْوَهَّابُ',
      'অনুবাদ: হে আমাদের রব, তুমি আমাদের হিদায়াত দেওয়ার পর আমাদের অন্তরকে বক্র করো না এবং তোমার পক্ষ থেকে আমাদের রহমত দান করো; নিশ্চয়ই তুমিই মহাদাতা।',
      '"لَا تُزِغْ قُلُوبَنَا" এর বাচ্চাদের অনুবাদ ("অন্তর বাঁকা করো না") আর "الْوَهَّابُ" কে "সবচেয়ে বড় দাতা" লেখা ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর পুরো দোয়ার অর্থ বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আলে ইমরান, আয়াত ৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শেষের বাংলা কণ্ঠে সময়ের জন্য "তোমার কাছ থেকে দয়া দাও" কে ছোট করে "তোমার দয়া দাও" বলা হয়েছে; পর্দার অনুবাদে পুরোটা আছে'],
  }),
  geminiReel({
    id: 'reel43',
    theme: 'mint',
    number: 43,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-কদর',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-কদর'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nإِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ ۝\nوَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ ۝\nلَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ ۝'},
          {style: 'source', text: 'সূরা আল-কদর, আয়াত ১–৩', delay: 2},
        ],
        // Bismillah, then the surah in two halves, ayah by ayah (42 s is too long for one clip)
        quran: [{ref: '1:1'}, {ref: '97:1'}, {ref: '97:2'}, {ref: '97:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا\nبِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ ۝\nسَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ'},
          {style: 'source', text: 'সূরা আল-কদর, আয়াত ৪–৫', delay: 2},
        ],
        quran: [{ref: '97:4'}, {ref: '97:5'}],
      },
      {
        lines: [
          {style: 'body', text: 'আল্লাহ বলেন: আমি কুরআন নাজিল করেছি কদরের রাতে। তুমি কি জানো কদরের রাত কী? কদরের রাত হাজার মাসের চেয়েও ভালো। সে রাতে ফেরেশতারা আর রুহ (জিবরাইল) রবের আদেশে সব কাজ নিয়ে নেমে আসে। ভোর হওয়া পর্যন্ত শুধু শান্তি।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'starry-hills',
        sound: 'night',
        look: 'শান্ত অন্ধকার পাহাড়ের ওপর অগণিত তারায় ভরা রাতের আকাশ',
        voice: 'এসো, এক মহান রাতের ছোট্ট সূরা শিখি।',
        prompt: veoVoice('A clear night sky full of countless bright stars slowly turning above dark, quiet hills, a soft glow on the horizon.', 'a very quiet night breeze', 'এসো, এক মহান রাতের ছোট্ট সূরা শিখি।'),
        tint: ['#A8E6CC', '#1E3A40'],
      },
      {
        art: 'desert-night',
        sound: 'wind',
        look: 'রাতের মরুভূমির বালিয়াড়ির ওপর ছায়াপথ আর তারা (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('The Milky Way and countless stars shining over soft sand dunes in a quiet desert at night, the dunes lit gently by starlight, very calm and wide.', 'a soft desert night wind'),
        tint: ['#9EDEC4', '#1A2E3E'],
      },
      {
        art: 'moon-clouds',
        sound: 'wind',
        look: 'চাঁদের আলোয় উজ্জ্বল নরম মেঘ ধীরে ভেসে যাচ্ছে, মাঝে মাঝে তারা (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Soft silver clouds glowing in bright moonlight, drifting slowly across a deep blue night sky with stars shining between them, very peaceful and wide.', 'a very soft night breeze'),
        tint: ['#B2EAD2', '#22344A'],
      },
      {
        art: 'dawn-river',
        sound: 'water',
        look: 'তারাভরা রাতের পর কুয়াশা ঢাকা নদীর উপত্যকায় ভোরের প্রথম নরম আলো',
        voice: 'এই রাত হাজার মাসের চেয়েও ভালো, আর ভোর হওয়া পর্যন্ত শান্তি থাকে।',
        prompt: veoVoice('The first soft light of dawn slowly appearing over a misty river valley after a starry night, the sky turning from deep blue to gentle pink and gold.', 'a quiet flowing river at dawn', 'এই রাত হাজার মাসের চেয়েও ভালো, আর ভোর হওয়া পর্যন্ত শান্তি থাকে।'),
        tint: ['#BEEED8', '#3A4A4A'],
      },
    ],
    sources: [
      'সূরা আল-কদর ৯৭:1 — إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ',
      'সূরা আল-কদর ৯৭:2 — وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ',
      'সূরা আল-কদর ৯৭:3 — لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ',
      'সূরা আল-কদর ৯৭:4 — تَنَزَّلُ الْمَلَائِكَةُ وَالرُّوحُ فِيهَا بِإِذْنِ رَبِّهِم مِّن كُلِّ أَمْرٍ',
      'সূরা আল-কদর ৯৭:5 — سَلَامٌ هِيَ حَتَّىٰ مَطْلَعِ الْفَجْرِ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'পাঁচ আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: নিশ্চয়ই আমি একে (কুরআন) নাজিল করেছি কদরের রাতে। আর তুমি কি জানো কদরের রাত কী? কদরের রাত হাজার মাসের চেয়ে উত্তম। সে রাতে ফেরেশতাগণ ও রুহ (জিবরাইল) তাদের রবের অনুমতিক্রমে প্রত্যেক বিষয় নিয়ে অবতরণ করে। শান্তি, ফজরের উদয় পর্যন্ত।',
      '"الرُّوحُ" কে "জিবরাইল" বলা আর "مِّن كُلِّ أَمْرٍ" কে "সব কাজ নিয়ে" লেখা ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-কদর, আয়াত ১–৫',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"রুহ" এর ব্যাখ্যা হিসেবে "জিবরাইল" লেখা হয়েছে (অধিকাংশ তাফসির অনুযায়ী)'],
  }),
  geminiReel({
    id: 'reel44',
    theme: 'coral',
    number: 44,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-মাউন',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-মাউন'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nأَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ ۝\nفَذٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ ۝\nوَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ ۝'},
          {style: 'source', text: 'সূরা আল-মাউন, আয়াত ১–৩', delay: 2},
        ],
        // Bismillah, then the surah in two halves, ayah by ayah (54 s is too long for one clip)
        quran: [{ref: '1:1'}, {ref: '107:1'}, {ref: '107:2'}, {ref: '107:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'فَوَيْلٌ لِّلْمُصَلِّينَ ۝\nالَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ ۝\nالَّذِينَ هُمْ يُرَاءُونَ ۝\nوَيَمْنَعُونَ الْمَاعُونَ'},
          {style: 'source', text: 'সূরা আল-মাউন, আয়াত ৪–৭', delay: 2},
        ],
        quran: [{ref: '107:4'}, {ref: '107:5'}, {ref: '107:6'}, {ref: '107:7'}],
      },
      {
        lines: [
          {style: 'body', text: 'তুমি কি তাকে দেখেছ, যে বিচার দিনকে মিথ্যা বলে? সে-ই এতিমকে ধাক্কা দিয়ে তাড়িয়ে দেয়, আর গরিবকে খাবার দিতে উৎসাহ দেয় না। তাই দুর্ভোগ সেই নামাজিদের, যারা নিজেদের নামাজে উদাসীন, যারা লোক দেখানোর জন্য কাজ করে, আর ছোটখাটো জিনিস দিয়েও সাহায্য করে না।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'mango-tree',
        sound: 'leaves',
        look: 'বিকেলের উষ্ণ রোদে পাকা সোনালি আমে ভরা আমগাছের ডাল',
        voice: 'এসো, সবাইকে সাহায্য করার একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Green branches of a big mango tree heavy with ripe golden mangoes, glowing in warm afternoon sunlight, leaves moving gently.', 'soft rustling leaves', 'এসো, সবাইকে সাহায্য করার একটা ছোট্ট সূরা শিখি।'),
        tint: ['#F6B8A8', '#4A3A2E'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'উষ্ণ আকাশের নিচে কাটার জন্য তৈরি পাকা সোনালি ধানের খেত দুলছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A wide field of ripe golden rice ready for harvest, the heavy grain heads swaying gently under a warm late-afternoon sky, very calm and wide.', 'rice plants rustling in a soft breeze'),
        tint: ['#F4B09E', '#5A4426'],
      },
      {
        art: 'rain-lake',
        sound: 'rain',
        look: 'সন্ধ্যার নরম আলোয় শান্ত পুকুরে হালকা বৃষ্টি পড়ছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Gentle rain falling on a still pond at dusk, small rings spreading softly across the water, green trees reflected in it, very calm and peaceful.', 'soft gentle rain on water'),
        tint: ['#F0B4A6', '#2E3E4A'],
      },
      {
        art: 'sunflower-field',
        sound: 'wind',
        look: 'উষ্ণ রোদের দিকে মুখ করে থাকা লম্বা সূর্যমুখী ফুলের মাঠ, হালকা দুলছে',
        voice: 'আমরা এতিম আর গরিবদের সাহায্য করব, আর মন দিয়ে নামাজ পড়ব।',
        prompt: veoVoice('A field of tall bright sunflowers facing the warm sun, swaying gently in a light breeze under a clear blue sky.', 'a light warm breeze', 'আমরা এতিম আর গরিবদের সাহায্য করব, আর মন দিয়ে নামাজ পড়ব।'),
        tint: ['#F8C2B2', '#5A4A2A'],
      },
    ],
    sources: [
      'সূরা আল-মাউন ১০৭:1 — أَرَأَيْتَ الَّذِي يُكَذِّبُ بِالدِّينِ',
      'সূরা আল-মাউন ১০৭:2 — فَذٰلِكَ الَّذِي يَدُعُّ الْيَتِيمَ',
      'সূরা আল-মাউন ১০৭:3 — وَلَا يَحُضُّ عَلَىٰ طَعَامِ الْمِسْكِينِ',
      'সূরা আল-মাউন ১০৭:4 — فَوَيْلٌ لِّلْمُصَلِّينَ',
      'সূরা আল-মাউন ১০৭:5 — الَّذِينَ هُمْ عَن صَلَاتِهِمْ سَاهُونَ',
      'সূরা আল-মাউন ১০৭:6 — الَّذِينَ هُمْ يُرَاءُونَ',
      'সূরা আল-মাউন ১০৭:7 — وَيَمْنَعُونَ الْمَاعُونَ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'সাত আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: তুমি কি তাকে দেখেছ, যে প্রতিদান দিবসকে অস্বীকার করে? সে-ই তো এতিমকে রূঢ়ভাবে তাড়িয়ে দেয়, এবং মিসকিনকে খাদ্য দানে উৎসাহিত করে না। সুতরাং দুর্ভোগ সেই নামাজিদের, যারা নিজেদের নামাজ সম্পর্কে উদাসীন, যারা লোক দেখানোর জন্য (কাজ) করে, এবং নিত্যপ্রয়োজনীয় ছোটখাটো জিনিস দিতে নিষেধ করে।',
      '"الدِّينِ" কে "বিচার দিন", "الْمَاعُونَ" কে "ছোটখাটো জিনিস" আর "وَيْلٌ" কে "দুর্ভোগ" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("এতিম আর গরিবদের সাহায্য করব, মন দিয়ে নামাজ পড়ব") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-মাউন, আয়াত ১–৭',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"আল-মাউন" এর অর্থ নিয়ে তাফসিরে কয়েকটা মত আছে; বাচ্চাদের জন্য প্রচলিত অর্থ "ছোটখাটো দরকারি জিনিস" নেওয়া হয়েছে'],
  }),
  geminiReel({
    id: 'reel45',
    theme: 'gold',
    number: 45,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আল-ফীল',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আল-ফীল'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nأَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ\nبِأَصْحَابِ الْفِيلِ ۝\nأَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ ۝'},
          {style: 'source', text: 'সূরা আল-ফীল, আয়াত ১–২', delay: 2},
        ],
        // Bismillah, then the surah in two halves, ayah by ayah (45 s is too long for one clip)
        quran: [{ref: '1:1'}, {ref: '105:1'}, {ref: '105:2'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ ۝\nتَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ ۝\nفَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ'},
          {style: 'source', text: 'সূরা আল-ফীল, আয়াত ৩–৫', delay: 2},
        ],
        quran: [{ref: '105:3'}, {ref: '105:4'}, {ref: '105:5'}],
      },
      {
        lines: [
          {style: 'body', text: 'তুমি কি দেখোনি, তোমার রব হাতিওয়ালাদের (যারা কাবা ভাঙতে এসেছিল) সাথে কী করেছিলেন? তিনি কি তাদের চক্রান্ত নষ্ট করে দেননি? তিনি তাদের ওপর ঝাঁকে ঝাঁকে পাখি পাঠালেন, যারা তাদের ওপর পোড়া মাটির পাথর ছুড়ছিল। তারপর তিনি তাদের বানিয়ে দিলেন খাওয়া ভুসির মতো।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'red-canyon',
        sound: 'wind',
        look: 'সোনালি আলোয় উঁচু পাথুরে পাহাড়ে ঘেরা বিশাল মরু উপত্যকা',
        voice: 'এসো, একটা আশ্চর্য ঘটনার ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Warm golden light falling across a vast desert valley surrounded by tall rocky mountains, long shadows on the sand.', 'a soft desert wind', 'এসো, একটা আশ্চর্য ঘটনার ছোট্ট সূরা শিখি।'),
        tint: ['#F2D08A', '#4A3620'],
      },
      {
        art: 'desert-day',
        sound: 'wind',
        look: 'ঝাপসা আকাশের নিচে খালি বালিয়াড়ির ওপর দিয়ে ধীরে বালি উড়ে যাচ্ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Fine sand blowing slowly across empty golden desert dunes under a hazy pale sky, ripples forming on the sand, very calm and wide.', 'a soft steady desert wind'),
        tint: ['#EECA84', '#5A4426'],
      },
      {
        art: 'storm-mountains',
        sound: 'wind',
        look: 'শুকনো পাথুরে মরু উপত্যকার ওপর দিয়ে ঘন কালো মেঘ গড়িয়ে যাচ্ছে, মাঝে আলো ফুটছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Dark heavy clouds rolling slowly over a dry rocky desert valley, beams of sunlight breaking through gaps in the clouds onto the ground, dramatic but calm, wide view.', 'a low distant wind'),
        tint: ['#E6C47E', '#2E2A30'],
      },
      {
        art: 'single-peak',
        sound: 'wind',
        look: 'সূর্যাস্তের সোনালি আলোয় শান্ত মরু পাহাড়, পরিষ্কার আকাশ',
        voice: 'আল্লাহ সবচেয়ে শক্তিশালী, তিনি তাঁর ঘর কাবাকে রক্ষা করেছেন।',
        prompt: veoVoice('Calm desert mountains glowing in warm golden sunset light under a clear, peaceful sky, the sand still and quiet.', 'a very soft evening breeze', 'আল্লাহ সবচেয়ে শক্তিশালী, তিনি তাঁর ঘর কাবাকে রক্ষা করেছেন।'),
        tint: ['#F6D896', '#5A3A2A'],
      },
    ],
    sources: [
      'সূরা আল-ফীল ১০৫:1 — أَلَمْ تَرَ كَيْفَ فَعَلَ رَبُّكَ بِأَصْحَابِ الْفِيلِ',
      'সূরা আল-ফীল ১০৫:2 — أَلَمْ يَجْعَلْ كَيْدَهُمْ فِي تَضْلِيلٍ',
      'সূরা আল-ফীল ১০৫:3 — وَأَرْسَلَ عَلَيْهِمْ طَيْرًا أَبَابِيلَ',
      'সূরা আল-ফীল ১০৫:4 — تَرْمِيهِم بِحِجَارَةٍ مِّن سِجِّيلٍ',
      'সূরা আল-ফীল ১০৫:5 — فَجَعَلَهُمْ كَعَصْفٍ مَّأْكُولٍ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'পাঁচ আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: তুমি কি দেখোনি তোমার রব হাতিওয়ালাদের সাথে কেমন আচরণ করেছিলেন? তিনি কি তাদের চক্রান্ত ব্যর্থ করে দেননি? আর তিনি তাদের ওপর ঝাঁকে ঝাঁকে পাখি পাঠিয়েছিলেন, যারা তাদের ওপর পোড়া মাটির পাথর নিক্ষেপ করছিল। অতঃপর তিনি তাদের করে দিলেন ভক্ষিত তৃণভূসির মতো।',
      '"(যারা কাবা ভাঙতে এসেছিল)" ব্যাখ্যাটা তাফসির অনুযায়ী ঠিক আছে কি না',
      '"سِجِّيلٍ" কে "পোড়া মাটির পাথর" আর "عَصْفٍ مَّأْكُولٍ" কে "খাওয়া ভুসি" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ সবচেয়ে শক্তিশালী, তিনি তাঁর ঘর কাবাকে রক্ষা করেছেন") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-ফীল, আয়াত ১–৫',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী (হাতি নয়), পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', 'অনুবাদে বন্ধনীর ব্যাখ্যা "(যারা কাবা ভাঙতে এসেছিল)" কুরআনের শব্দ নয়, তাফসির থেকে নেওয়া'],
  }),
  geminiReel({
    id: 'reel46',
    theme: 'sky',
    number: 46,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আশ-শারহ',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আশ-শারহ'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nأَلَمْ نَشْرَحْ لَكَ صَدْرَكَ ۝\nوَوَضَعْنَا عَنكَ وِزْرَكَ ۝\nالَّذِي أَنقَضَ ظَهْرَكَ ۝\nوَرَفَعْنَا لَكَ ذِكْرَكَ ۝'},
          {style: 'source', text: 'সূরা আশ-শারহ, আয়াত ১–৪', delay: 2},
        ],
        // Bismillah, then the surah in two halves, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '94:1'}, {ref: '94:2'}, {ref: '94:3'}, {ref: '94:4'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝\nإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝\nفَإِذَا فَرَغْتَ فَانصَبْ ۝\nوَإِلَىٰ رَبِّكَ فَارْغَب'},
          {style: 'source', text: 'সূরা আশ-শারহ, আয়াত ৫–৮', delay: 2},
        ],
        quran: [{ref: '94:5'}, {ref: '94:6'}, {ref: '94:7'}, {ref: '94:8'}],
      },
      {
        lines: [
          {style: 'body', text: 'আল্লাহ তাঁর প্রিয় নবীকে বলছেন: আমি কি তোমার বুক খুলে দিইনি? আমি তোমার ভারী বোঝা নামিয়ে দিয়েছি, যা তোমার পিঠ ভেঙে দিচ্ছিল। আর আমি তোমার নাম উঁচু করেছি। নিশ্চয়ই কষ্টের সাথে আছে স্বস্তি। নিশ্চয়ই কষ্টের সাথে আছে স্বস্তি। তাই যখন কাজ শেষ হয়, (ইবাদতে) মন দিয়ে লেগে যাও, আর শুধু তোমার রবের দিকেই আশা রাখো।'},
          {style: 'note', text: 'এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // four Gemini clips; clips 1 and 4 carry Gemini's Bengali voice, clips 2 and 3 carry the qari's recitation
    scenes: [
      {
        art: 'sunrise-hills',
        sound: 'wind',
        look: 'ভোরের নরম আলোয় কুয়াশা-ঢাকা সবুজ পাহাড়, সূর্য উঠছে',
        voice: 'এসো, মন ভালো করার একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Soft early sunrise over rolling green hills covered in thin morning mist, the sun just rising and lighting the hilltops gold.', 'a gentle morning breeze', 'এসো, মন ভালো করার একটা ছোট্ট সূরা শিখি।'),
        tint: ['#BFE0F4', '#24405A'],
      },
      {
        art: 'clouds-part',
        sound: 'wind',
        look: 'সবুজ মাঠের ওপর ধূসর মেঘ ধীরে সরে গিয়ে নীল আকাশ বের হচ্ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Grey clouds slowly drifting apart above a wide green meadow, revealing a bright clear blue sky and soft sunlight spreading over the grass.', 'a soft gentle wind over grass'),
        tint: ['#B4D8F0', '#2A4458'],
      },
      {
        art: 'rain-field-clear',
        sound: 'rain-water',
        look: 'বৃষ্টির পর ভেজা ঘাসে সূর্যের আলো, ঘাসের ডগায় পানির ফোঁটা ঝিকমিক করছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Just after the rain: warm sunlight shining on fresh wet green grass, tiny water drops sparkling on the blades, a clear blue sky above, very calm and fresh.', 'soft water drips and a light breeze'),
        tint: ['#C4E4F6', '#1E3C50'],
      },
      {
        art: 'valley-lake',
        sound: 'water',
        look: 'পরিষ্কার নীল আকাশের নিচে শান্ত হ্রদ, পানিতে আকাশের ছায়া',
        voice: 'কষ্ট এলে মন খারাপ কোরো না, আল্লাহ কষ্টের সাথে স্বস্তিও দেন।',
        prompt: veoVoice('A calm clear lake under a bright blue sky with a few soft white clouds, the sky reflected perfectly in the still water, green hills around it.', 'very soft lapping water', 'কষ্ট এলে মন খারাপ কোরো না, আল্লাহ কষ্টের সাথে স্বস্তিও দেন।'),
        tint: ['#CDE8F8', '#20405C'],
      },
    ],
    sources: [
      'সূরা আশ-শারহ ৯৪:1 — أَلَمْ نَشْرَحْ لَكَ صَدْرَكَ',
      'সূরা আশ-শারহ ৯৪:2 — وَوَضَعْنَا عَنكَ وِزْرَكَ',
      'সূরা আশ-শারহ ৯৪:3 — الَّذِي أَنقَضَ ظَهْرَكَ',
      'সূরা আশ-শারহ ৯৪:4 — وَرَفَعْنَا لَكَ ذِكْرَكَ',
      'সূরা আশ-শারহ ৯৪:5 — فَإِنَّ مَعَ الْعُسْرِ يُسْرًا',
      'সূরা আশ-শারহ ৯৪:6 — إِنَّ مَعَ الْعُسْرِ يُسْرًا',
      'সূরা আশ-শারহ ৯৪:7 — فَإِذَا فَرَغْتَ فَانصَبْ',
      'সূরা আশ-শারহ ৯৪:8 — وَإِلَىٰ رَبِّكَ فَارْغَب',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'আট আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: আমি কি আপনার বক্ষ আপনার জন্য প্রশস্ত করে দিইনি? আর আপনার থেকে আপনার বোঝা নামিয়ে দিয়েছি, যা আপনার পিঠ ভারী করে দিয়েছিল। আর আমি আপনার আলোচনাকে সমুচ্চ করেছি। নিশ্চয়ই কষ্টের সাথে স্বস্তি আছে। নিশ্চয়ই কষ্টের সাথে স্বস্তি আছে। অতএব যখন আপনি অবসর হন, তখন (ইবাদতে) পরিশ্রম করুন। আর আপনার রবের প্রতিই মনোনিবেশ করুন।',
      '"আল্লাহ তাঁর প্রিয় নবীকে বলছেন" ভূমিকাটা ঠিক আছে কি না (সূরাটি নবী ﷺ-কে সম্বোধন করে)',
      '"(ইবাদতে)" ব্যাখ্যা আর "পিঠ ভেঙে দিচ্ছিল" (أَنقَضَ ظَهْرَكَ) শব্দচয়ন ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("কষ্ট এলে মন খারাপ কোরো না, আল্লাহ কষ্টের সাথে স্বস্তিও দেন") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আশ-শারহ, আয়াত ১–৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', 'অনুবাদের "আল্লাহ তাঁর প্রিয় নবীকে বলছেন" আর বন্ধনীর "(ইবাদতে)" কুরআনের শব্দ নয়, তাফসির থেকে নেওয়া'],
  }),
  geminiReel({
    id: 'reel47',
    theme: 'rose',
    number: 47,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আদ-দুহা',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আদ-দুহা'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nوَالضُّحَىٰ ۝ وَاللَّيْلِ إِذَا سَجَىٰ ۝\nمَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ ۝\nوَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ ۝\nوَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ ۝'},
          {style: 'source', text: 'সূরা আদ-দুহা, আয়াত ১–৫', delay: 2},
        ],
        // Bismillah, then the surah in two halves, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '93:1'}, {ref: '93:2'}, {ref: '93:3'}, {ref: '93:4'}, {ref: '93:5'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ ۝\nوَوَجَدَكَ ضَالًّا فَهَدَىٰ ۝\nوَوَجَدَكَ عَائِلًا فَأَغْنَىٰ ۝'},
          {style: 'source', text: 'সূরা আদ-দুহা, আয়াত ৬–৮', delay: 2},
        ],
        quran: [{ref: '93:6'}, {ref: '93:7'}, {ref: '93:8'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ ۝\nوَأَمَّا السَّائِلَ فَلَا تَنْهَرْ ۝\nوَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ'},
          {style: 'source', text: 'সূরা আদ-দুহা, আয়াত ৯–১১', delay: 2},
        ],
        quran: [{ref: '93:9'}, {ref: '93:10'}, {ref: '93:11'}],
      },
      {
        lines: [
          {style: 'body', text: 'আল্লাহ তাঁর প্রিয় নবীকে বলছেন: সকালের আলোর কসম, আর রাতের কসম যখন তা শান্ত হয়ে চারদিক ঢেকে দেয়। তোমার রব তোমাকে ছেড়ে যাননি, তোমার ওপর অসন্তুষ্টও হননি। তোমার জন্য পরের জীবন আগের চেয়ে ভালো। আর তোমার রব তোমাকে এত দেবেন যে তুমি খুশি হয়ে যাবে। তিনি কি তোমাকে এতিম পেয়ে আশ্রয় দেননি? তিনি তোমাকে পথ না জানা অবস্থায় পেয়ে পথ দেখিয়েছেন। তোমাকে অভাবী পেয়ে অভাব দূর করেছেন। তাই এতিমের সাথে কঠোর হয়ো না, যে কিছু চায় তাকে ধমক দিও না, আর তোমার রবের দেওয়া নিয়ামতের কথা বলো।'},
          {style: 'note', text: 'সূরার অর্থ · এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // five Gemini clips; clips 1 and 5 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation; the meaning shows only over the last voiced clip
    scenes: [
      {
        art: 'dawn-river',
        sound: 'water',
        look: 'সকালের উজ্জ্বল রোদে ঝিকমিক করা শান্ত নদী, দুই পাশে সবুজ',
        voice: 'এসো, আল্লাহর ভালোবাসার একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Bright warm morning sunshine sparkling on a calm wide river, green trees and soft hills on both banks, a fresh clear sky.', 'a softly flowing river', 'এসো, আল্লাহর ভালোবাসার একটা ছোট্ট সূরা শিখি।'),
        tint: ['#F6C9CF', '#4A2A34'],
      },
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'সকালের সোনালি রোদ ধীরে ধীরে খোলা মাঠ আর পাহাড়ে ছড়িয়ে পড়ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Golden morning sunlight slowly spreading across a wide open meadow and gentle hills, light mist lifting from the grass, calm and bright.', 'a soft morning breeze'),
        tint: ['#F4CDB8', '#4A3030'],
      },
      {
        art: 'moon-clouds',
        sound: 'night',
        look: 'শান্ত রাতে পাতলা মেঘের ফাঁকে চাঁদ, নিচে চুপচাপ হ্রদে চাঁদের আলো (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A calm quiet night: a bright full moon glowing softly behind thin drifting clouds, its silver light reflected on a still lake below, peaceful and gentle, not dark or scary.', 'a very soft night breeze'),
        tint: ['#E2C4D8', '#1E1A2E'],
      },
      {
        art: 'clear-stream',
        sound: 'stream',
        look: 'সকালের আলোয় পাথরের ওপর দিয়ে বয়ে যাওয়া স্বচ্ছ ছোট্ট ঝরনা (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A small crystal-clear stream flowing gently over smooth round stones in soft morning light, green ferns along the banks, calm and fresh.', 'a gently babbling stream'),
        tint: ['#F0C8D0', '#2E2830'],
      },
      {
        art: 'sunflower-field',
        sound: 'wind',
        look: 'নীল আকাশের নিচে উজ্জ্বল সূর্যমুখী ফুলের মাঠ',
        voice: 'আল্লাহ কখনো আমাদের ভুলে যান না। এসো, আমরাও এতিম আর গরিবদের ভালোবাসি।',
        prompt: veoVoice('A bright field of sunflowers facing the sun under a clear blue sky, the flowers swaying softly, warm and happy light.', 'a soft summer breeze', 'আল্লাহ কখনো আমাদের ভুলে যান না। এসো, আমরাও এতিম আর গরিবদের ভালোবাসি।'),
        tint: ['#F8D2C0', '#4A2E28'],
      },
    ],
    sources: [
      'সূরা আদ-দুহা ৯৩:1 — وَالضُّحَىٰ',
      'সূরা আদ-দুহা ৯৩:2 — وَاللَّيْلِ إِذَا سَجَىٰ',
      'সূরা আদ-দুহা ৯৩:3 — مَا وَدَّعَكَ رَبُّكَ وَمَا قَلَىٰ',
      'সূরা আদ-দুহা ৯৩:4 — وَلَلْآخِرَةُ خَيْرٌ لَّكَ مِنَ الْأُولَىٰ',
      'সূরা আদ-দুহা ৯৩:5 — وَلَسَوْفَ يُعْطِيكَ رَبُّكَ فَتَرْضَىٰ',
      'সূরা আদ-দুহা ৯৩:6 — أَلَمْ يَجِدْكَ يَتِيمًا فَآوَىٰ',
      'সূরা আদ-দুহা ৯৩:7 — وَوَجَدَكَ ضَالًّا فَهَدَىٰ',
      'সূরা আদ-দুহা ৯৩:8 — وَوَجَدَكَ عَائِلًا فَأَغْنَىٰ',
      'সূরা আদ-দুহা ৯৩:9 — فَأَمَّا الْيَتِيمَ فَلَا تَقْهَرْ',
      'সূরা আদ-দুহা ৯৩:10 — وَأَمَّا السَّائِلَ فَلَا تَنْهَرْ',
      'সূরা আদ-দুহা ৯৩:11 — وَأَمَّا بِنِعْمَةِ رَبِّكَ فَحَدِّثْ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'এগারো আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: শপথ পূর্বাহ্নের, আর শপথ রাতের যখন তা নিঝুম হয়। আপনার রব আপনাকে পরিত্যাগ করেননি এবং অসন্তুষ্টও হননি। আপনার জন্য পরকাল ইহকালের চেয়ে উত্তম। আপনার রব শীঘ্রই আপনাকে দান করবেন, ফলে আপনি সন্তুষ্ট হবেন। তিনি কি আপনাকে এতিম পাননি, অতঃপর আশ্রয় দিয়েছেন? তিনি আপনাকে পথহারা (পথ না জানা) পেয়েছেন, অতঃপর পথ দেখিয়েছেন। তিনি আপনাকে নিঃস্ব পেয়েছেন, অতঃপর অভাবমুক্ত করেছেন। সুতরাং এতিমের প্রতি কঠোর হবেন না, সাহায্যপ্রার্থীকে ধমক দেবেন না, আর আপনার রবের নিয়ামতের কথা বর্ণনা করুন।',
      '"ضَالًّا" কে "পথ না জানা অবস্থায়" লেখা ঠিক আছে কি না (নবী ﷺ-এর ক্ষেত্রে আদব রক্ষা করে)',
      '"الْآخِرَةُ / الْأُولَىٰ" কে "পরের জীবন / আগের" লেখা ঠিক আছে কি না (কিছু তাফসিরে "পরবর্তী অবস্থা / পূর্ববর্তী অবস্থা")',
      '"আল্লাহ তাঁর প্রিয় নবীকে বলছেন" ভূমিকাটা ঠিক আছে কি না (সূরাটি নবী ﷺ-কে সম্বোধন করে)',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ কখনো আমাদের ভুলে যান না। এসো, আমরাও এতিম আর গরিবদের ভালোবাসি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আদ-দুহা, আয়াত ১–১১',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"ضَالًّا" শব্দের অনুবাদ নিয়ে আলেমদের কয়েকটা মত আছে; নবী ﷺ-এর সম্মান রেখে "পথ না জানা অবস্থায়" লেখা হয়েছে', '"আল্লাহ তাঁর প্রিয় নবীকে বলছেন" কথাটা কুরআনের শব্দ নয়, তাফসির থেকে নেওয়া'],
  }),
  geminiReel({
    id: 'reel48',
    theme: 'teal',
    number: 48,
    kind: 'ayah',
    title: 'চেষ্টা করলে আল্লাহ পথ দেখান',
    parts: [
      {lines: [{style: 'title', text: 'চেষ্টা করলে আল্লাহ পথ দেখান'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَالَّذِينَ جَاهَدُوا فِينَا\nلَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ\nوَإِنَّ اللّٰهَ لَمَعَ الْمُحْسِنِينَ'},
          {style: 'source', text: 'সূরা আল-আনকাবুত, আয়াত ৬৯', delay: 2},
        ],
        // the whole ayah, the last of the surah
        quran: {ref: '29:69'},
      },
      {
        lines: [
          {style: 'body', text: 'যারা আমার জন্য চেষ্টা করে, আমি অবশ্যই তাদের আমার পথগুলো দেখিয়ে দেব। আর নিশ্চয়ই আল্লাহ ভালো কাজ করা মানুষদের সাথে আছেন।'},
          {style: 'note', text: 'হাল ছেড়ো না, চেষ্টা করে যাও', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'single-peak',
        sound: 'mountain-wind',
        look: 'ভোরের আলোয় সবুজ পাহাড়ের গা বেয়ে ওপরে উঠে যাওয়া সরু প্রাকৃতিক পথ',
        voice: 'এসো, চেষ্টা করার একটা সুন্দর আয়াত শিখি।',
        prompt: veoVoice('A narrow natural dirt trail winding up a green mountainside in soft early morning light, mist in the valley below, the peak glowing ahead.', 'a soft mountain wind', 'এসো, চেষ্টা করার একটা সুন্দর আয়াত শিখি।'),
        tint: ['#A8E0DA', '#1E3E40'],
      },
      {
        art: 'canopy',
        sound: 'leaves',
        look: 'ঘন বনের ভেতর দিয়ে যাওয়া পথ, গাছের ফাঁক দিয়ে সূর্যের আলোর রেখা পথের ওপর পড়ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A quiet natural path through a deep green forest, bright beams of sunlight falling between the tall trees and lighting up the path ahead, calm and hopeful.', 'soft rustling leaves and a gentle breeze'),
        tint: ['#9ED8D0', '#1A3634'],
      },
      {
        art: 'snow-peaks',
        sound: 'mountain-wind',
        look: 'পাহাড়ের চূড়া থেকে দেখা সূর্যোদয়, নিচে মেঘের সাগর',
        voice: 'চেষ্টা করলে আল্লাহ পথ দেখান, আর আল্লাহ ভালো মানুষদের সাথে থাকেন।',
        prompt: veoVoice('The view from a mountain top at sunrise, a sea of soft clouds below, the golden sun rising over distant peaks, wide and peaceful.', 'a gentle high mountain breeze', 'চেষ্টা করলে আল্লাহ পথ দেখান, আর আল্লাহ ভালো মানুষদের সাথে থাকেন।'),
        tint: ['#B4E6DE', '#24404A'],
      },
    ],
    sources: ['সূরা আল-আনকাবুত ২৯:৬৯ — وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللّٰهَ لَمَعَ الْمُحْسِنِينَ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: وَالَّذِينَ جَاهَدُوا فِينَا لَنَهْدِيَنَّهُمْ سُبُلَنَا ۚ وَإِنَّ اللّٰهَ لَمَعَ الْمُحْسِنِينَ',
      'অনুবাদ: আর যারা আমার পথে প্রচেষ্টা চালায়, আমি অবশ্যই তাদের আমার পথসমূহে পরিচালিত করব। আর নিশ্চয়ই আল্লাহ সৎকর্মশীলদের সাথে আছেন।',
      '"جَاهَدُوا فِينَا" কে বাচ্চাদের জন্য "আমার জন্য চেষ্টা করে" লেখা ঠিক আছে কি না',
      '"الْمُحْسِنِينَ" কে "ভালো কাজ করা মানুষ" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("হাল ছেড়ো না, চেষ্টা করে যাও") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আনকাবুত, আয়াত ৬৯ (সূরার শেষ আয়াত)',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['"جَاهَدُوا" শব্দের মূল অর্থ "চেষ্টা-সংগ্রাম করা"; বাচ্চাদের জন্য সহজ করে শুধু "চেষ্টা করে" লেখা হয়েছে'],
  }),
  geminiReel({
    id: 'reel49',
    theme: 'violet',
    number: 49,
    kind: 'dua',
    title: 'ভুল হলে ক্ষমা চাওয়ার দোয়া',
    parts: [
      {lines: [{style: 'title', text: 'একটা ছোট্ট দোয়া শিখি'}]},
      {
        lines: [
          {style: 'arabic', text: 'قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا\nوَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا\nلَنَكُونَنَّ مِنَ الْخَاسِرِينَ'},
          {style: 'source', text: 'সূরা আল-আ‘রাফ, আয়াত ২৩', delay: 2},
        ],
        // the whole ayah: the dua of Adam and Hawwa, with the qari's "they both said" before it
        quran: {ref: '7:23'},
      },
      {
        lines: [
          {style: 'body', text: 'তারা দুজন (আদম ও হাওয়া) বলল: হে আমাদের রব, আমরা নিজেদের ওপর অন্যায় করেছি। তুমি যদি আমাদের ক্ষমা না করো আর আমাদের দয়া না করো, তাহলে আমরা অবশ্যই ক্ষতিগ্রস্তদের দলে চলে যাব।'},
          {style: 'note', text: 'ভুল হলে সাথে সাথে আল্লাহর কাছে ক্ষমা চাই', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'dawn-cove',
        sound: 'waves',
        look: 'ভোরের নরম আলোয় শান্ত সমুদ্রের ছোট্ট উপসাগর, ঢেউ আস্তে আস্তে তীরে আসছে',
        voice: 'এসো, ভুল হয়ে গেলে আল্লাহর কাছে ক্ষমা চাওয়ার একটা দোয়া শিখি।',
        prompt: veoVoice('Soft lavender and pink dawn light over a calm little sea cove, small gentle waves rolling slowly onto a smooth sandy shore.', 'soft gentle waves', 'এসো, ভুল হয়ে গেলে আল্লাহর কাছে ক্ষমা চাওয়ার একটা দোয়া শিখি।'),
        tint: ['#D8C4F0', '#2C2440'],
      },
      {
        art: 'rain-lake',
        sound: 'rain',
        look: 'শান্ত হ্রদে হালকা বৃষ্টি পড়ছে, পানিতে ছোট ছোট গোল ঢেউ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Light gentle rain falling on a calm lake, small round ripples spreading softly across the water, misty green hills in the background, calm and cleansing.', 'soft gentle rain on water'),
        tint: ['#C8BCE6', '#24283C'],
      },
      {
        art: 'rainbow-valley',
        sound: 'wind',
        look: 'বৃষ্টির পর সবুজ উপত্যকার ওপর রংধনু, মেঘ সরে রোদ উঠছে',
        voice: 'হে আমাদের রব, আমরা নিজেদের ওপর অন্যায় করেছি। তুমি ক্ষমা না করলে আর দয়া না করলে আমরা ক্ষতিগ্রস্ত হয়ে যাব।',
        prompt: veoVoice('A soft rainbow over a fresh green valley just after the rain, clouds drifting away and warm sunlight returning, wet grass glistening, peaceful and hopeful.', 'a light breeze and a few soft drips', 'হে আমাদের রব, আমরা নিজেদের ওপর অন্যায় করেছি। তুমি ক্ষমা না করলে আর দয়া না করলে আমরা ক্ষতিগ্রস্ত হয়ে যাব।'),
        tint: ['#E0D0F6', '#3A3058'],
      },
    ],
    sources: ['সূরা আল-আ‘রাফ ৭:২৩ — قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ'],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: قَالَا رَبَّنَا ظَلَمْنَا أَنفُسَنَا وَإِن لَّمْ تَغْفِرْ لَنَا وَتَرْحَمْنَا لَنَكُونَنَّ مِنَ الْخَاسِرِينَ',
      'অনুবাদ: তারা উভয়ে বলল, হে আমাদের রব, আমরা নিজেদের প্রতি জুলুম করেছি। আর যদি আপনি আমাদের ক্ষমা না করেন এবং আমাদের প্রতি দয়া না করেন, তবে আমরা অবশ্যই ক্ষতিগ্রস্তদের অন্তর্ভুক্ত হব।',
      'বন্ধনীর "(আদম ও হাওয়া)" ঠিক আছে কি না (আগের আয়াতগুলো থেকে বোঝা যায়)',
      '"ظَلَمْنَا أَنفُسَنَا" কে "নিজেদের ওপর অন্যায় করেছি" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("ভুল হলে সাথে সাথে আল্লাহর কাছে ক্ষমা চাই") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর পুরো দোয়ার অর্থ বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আ‘রাফ, আয়াত ২৩',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['আয়াতের শুরুর "قَالَا" (তারা দুজন বলল) দোয়ার অংশ নয়; শায়খের তিলাওয়াতে এর পরে থামা নেই বলে পুরো আয়াত রাখা হয়েছে', 'শেষের বাংলা কণ্ঠে সময়ের জন্য দোয়ার অর্থ একটু ছোট করে বলা হয়েছে; পর্দার অনুবাদে পুরোটা আছে'],
  }),
  geminiReel({
    id: 'reel50',
    theme: 'orange',
    number: 50,
    kind: 'dua',
    title: 'শয়তান থেকে আশ্রয় চাওয়ার দোয়া',
    parts: [
      {lines: [{style: 'title', text: 'একটা ছোট্ট দোয়া শিখি'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَقُل رَّبِّ أَعُوذُ بِكَ\nمِنْ هَمَزَاتِ الشَّيَاطِينِ ۝\nوَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ'},
          {style: 'source', text: 'সূরা আল-মুমিনুন, আয়াত ৯৭–৯৮', delay: 2},
        ],
        // the dua runs over two whole ayahs, so both are recited
        quran: [{ref: '23:97'}, {ref: '23:98'}],
      },
      {
        lines: [
          {style: 'body', text: 'আর বলো: হে আমার রব, আমি শয়তানদের কুমন্ত্রণা (খারাপ কাজের ফিসফিস) থেকে তোমার কাছে আশ্রয় চাই। আর হে আমার রব, তারা আমার কাছে আসা থেকেও তোমার কাছে আশ্রয় চাই।'},
          {style: 'note', text: 'রাগ বা খারাপ চিন্তা এলে এই দোয়াটা পড়ি', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'autumn-forest',
        sound: 'leaves',
        look: 'বিকেলের সোনালি আলোয় কমলা-লাল পাতার শান্ত বন',
        voice: 'এসো, শয়তান থেকে আল্লাহর কাছে আশ্রয় চাওয়ার একটা দোয়া শিখি।',
        prompt: veoVoice('A calm autumn forest glowing in warm golden afternoon light, orange and red leaves on the trees, a few leaves drifting slowly down.', 'soft rustling leaves', 'এসো, শয়তান থেকে আল্লাহর কাছে আশ্রয় চাওয়ার একটা দোয়া শিখি।'),
        tint: ['#F6C08A', '#4A2A18'],
      },
      {
        art: 'lone-tree',
        sound: 'wind',
        look: 'খোলা পাহাড়ি মাঠে একটা বড় শক্ত গাছ, বাতাসেও স্থির দাঁড়িয়ে আছে, পেছনে মেঘ সরে যাচ্ছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A single large strong old tree standing firm on an open grassy hill while a breeze moves the grass and clouds drift past behind it in warm evening light, calm and safe.', 'a steady soft wind over grass'),
        tint: ['#F2B880', '#3E2818'],
      },
      {
        art: 'two-trees-sunset',
        sound: 'wind',
        look: 'সূর্যাস্তের কমলা আলোয় শান্ত পাহাড় আর উপত্যকা, আকাশ পরিষ্কার',
        voice: 'হে আমার রব, শয়তানের কুমন্ত্রণা থেকে তোমার কাছে আশ্রয় চাই, আর তারা আমার কাছে আসা থেকেও তোমার কাছে আশ্রয় চাই।',
        prompt: veoVoice('Calm hills and a quiet valley bathed in soft orange sunset light under a clear peaceful sky, everything still and safe.', 'a very soft evening breeze', 'হে আমার রব, শয়তানের কুমন্ত্রণা থেকে তোমার কাছে আশ্রয় চাই, আর তারা আমার কাছে আসা থেকেও তোমার কাছে আশ্রয় চাই।'),
        tint: ['#F8C896', '#4A2C1C'],
      },
    ],
    sources: [
      'সূরা আল-মুমিনুন ২৩:৯৭ — وَقُل رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ',
      'সূরা আল-মুমিনুন ২৩:৯৮ — وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ',
    ],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: وَقُل رَّبِّ أَعُوذُ بِكَ مِنْ هَمَزَاتِ الشَّيَاطِينِ ۝ وَأَعُوذُ بِكَ رَبِّ أَن يَحْضُرُونِ',
      'অনুবাদ: আর বলুন, হে আমার রব, আমি শয়তানদের প্ররোচনা থেকে আপনার আশ্রয় চাই। আর হে আমার রব, তারা আমার কাছে উপস্থিত হওয়া থেকেও আপনার আশ্রয় চাই।',
      '"هَمَزَاتِ الشَّيَاطِينِ" কে "শয়তানদের কুমন্ত্রণা (খারাপ কাজের ফিসফিস)" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("রাগ বা খারাপ চিন্তা এলে এই দোয়াটা পড়ি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর পুরো দোয়ার অর্থ বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-মুমিনুন, আয়াত ৯৭–৯৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['আয়াতের শুরুর "وَقُل" (আর বলো) আল্লাহর আদেশ, দোয়ার অংশ নয়; আয়াত না কেটে পুরোটা রাখা হয়েছে', 'বন্ধনীর "(খারাপ কাজের ফিসফিস)" বাচ্চাদের বোঝার জন্য দেওয়া ব্যাখ্যা'],
  }),
  geminiReel({
    id: 'reel51',
    theme: 'peach',
    number: 51,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আত-তীন',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আত-তীন'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nوَالتِّينِ وَالزَّيْتُونِ ۝\nوَطُورِ سِينِينَ ۝\nوَهَٰذَا الْبَلَدِ الْأَمِينِ ۝'},
          {style: 'source', text: 'সূরা আত-তীন, আয়াত ১–৩', delay: 2},
        ],
        // Bismillah, then the surah in three parts, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '95:1'}, {ref: '95:2'}, {ref: '95:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ ۝\nثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ ۝\nإِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ\nفَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ ۝'},
          {style: 'source', text: 'সূরা আত-তীন, আয়াত ৪–৬', delay: 2},
        ],
        quran: [{ref: '95:4'}, {ref: '95:5'}, {ref: '95:6'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ ۝\nأَلَيْسَ اللّٰهُ بِأَحْكَمِ الْحَاكِمِينَ'},
          {style: 'source', text: 'সূরা আত-তীন, আয়াত ৭–৮', delay: 2},
        ],
        quran: [{ref: '95:7'}, {ref: '95:8'}],
      },
      {
        lines: [
          {style: 'body', text: 'ডুমুর আর জয়তুনের কসম, সিনাই পাহাড়ের কসম, আর এই নিরাপদ শহরের (মক্কার) কসম। আমি মানুষকে সবচেয়ে সুন্দর গঠনে সৃষ্টি করেছি।'},
          {style: 'note', text: 'আয়াত ১–৪ এর অর্থ', delay: 2},
        ],
      },
      {
        lines: [
          {style: 'body', text: 'তারপর তাকে নামিয়ে দিই সবচেয়ে নিচে, তবে যারা ঈমান আনে আর ভালো কাজ করে তাদের নয়; তাদের জন্য আছে কখনো শেষ না হওয়া পুরস্কার। তাহলে এরপর কিসে তোমাকে বিচার দিনকে অস্বীকার করায়? আল্লাহ কি সবচেয়ে বড় বিচারক নন?'},
          {style: 'note', text: 'আয়াত ৫–৮ এর অর্থ · এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // six Gemini clips; clips 1 and 6 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation, clip 5 only natural sound under the first half of the meaning
    scenes: [
      {
        art: 'orange-tree',
        sound: 'leaves',
        look: 'সকালের নরম রোদে পাহাড়ের গায়ে জয়তুন গাছের বাগান',
        voice: 'এসো, ডুমুর আর জয়তুনের নামে একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('An old olive grove on gentle sunny hills in soft morning light, silvery-green leaves moving slightly in the breeze, warm and calm.', 'a soft breeze through leaves', 'এসো, ডুমুর আর জয়তুনের নামে একটা ছোট্ট সূরা শিখি।'),
        tint: ['#F6CCA8', '#4A3024'],
      },
      {
        art: 'mango-tree',
        sound: 'leaves',
        look: 'রোদে ঝলমলে ডুমুর গাছের ডালে পাকা ডুমুর, পেছনে পাথুরে পাহাড় (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Close view of a fig tree branch with ripe purple figs and broad green leaves glowing in warm sunlight, tall rocky mountains softly blurred in the background.', 'a gentle breeze in the leaves'),
        tint: ['#F2C6A0', '#3E2A22'],
      },
      {
        art: 'misty-lake',
        sound: 'water',
        look: 'সূর্যোদয়ে আয়নার মতো শান্ত হ্রদ, চারপাশে পাহাড়ের ছায়া (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A perfectly still lake at sunrise like a mirror, reflecting soft pink and peach clouds and the mountains around it, thin mist on the water, beautiful and calm.', 'very soft lapping water'),
        tint: ['#F8D0B4', '#2E2A34'],
      },
      {
        art: 'starry-hills',
        sound: 'night',
        look: 'শান্ত পাহাড়ের ওপর তারায় ভরা বিশাল রাতের আকাশ (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A vast clear night sky full of countless bright stars and the soft band of the Milky Way above quiet dark hills, majestic and peaceful, not scary.', 'a very soft night breeze'),
        tint: ['#E8C8B8', '#141828'],
      },
      {
        art: 'white-blossom',
        sound: 'leaves',
        look: 'বসন্তের রোদে সাদা-গোলাপি ফুলে ভরা গাছের ডাল, হালকা বাতাসে দুলছে (অর্থের সময়, কোনো কথা নেই)',
        prompt: veo('Branches covered in soft white and pale pink blossoms swaying gently in a light spring breeze, warm sunlight and a clear blue sky behind, calm and fresh.', 'a gentle spring breeze'),
        tint: ['#F8D6C4', '#4A3030'],
      },
      {
        art: 'wildflowers',
        sound: 'wind',
        look: 'বিকেলের সোনালি আলোয় রংবেরঙের বুনো ফুলে ভরা সবুজ মাঠ',
        voice: 'আল্লাহ আমাদের সবচেয়ে সুন্দর করে বানিয়েছেন। এসো, ঈমান আনি আর ভালো কাজ করি।',
        prompt: veoVoice('A green meadow full of colourful wildflowers in warm golden afternoon light, soft hills behind under a clear sky, the flowers swaying gently.', 'a light gentle breeze', 'আল্লাহ আমাদের সবচেয়ে সুন্দর করে বানিয়েছেন। এসো, ঈমান আনি আর ভালো কাজ করি।'),
        tint: ['#F8D8BC', '#4A3424'],
      },
    ],
    sources: [
      'সূরা আত-তীন ৯৫:1 — وَالتِّينِ وَالزَّيْتُونِ',
      'সূরা আত-তীন ৯৫:2 — وَطُورِ سِينِينَ',
      'সূরা আত-তীন ৯৫:3 — وَهَٰذَا الْبَلَدِ الْأَمِينِ',
      'সূরা আত-তীন ৯৫:4 — لَقَدْ خَلَقْنَا الْإِنسَانَ فِي أَحْسَنِ تَقْوِيمٍ',
      'সূরা আত-তীন ৯৫:5 — ثُمَّ رَدَدْنَاهُ أَسْفَلَ سَافِلِينَ',
      'সূরা আত-তীন ৯৫:6 — إِلَّا الَّذِينَ آمَنُوا وَعَمِلُوا الصَّالِحَاتِ فَلَهُمْ أَجْرٌ غَيْرُ مَمْنُونٍ',
      'সূরা আত-তীন ৯৫:7 — فَمَا يُكَذِّبُكَ بَعْدُ بِالدِّينِ',
      'সূরা আত-তীন ৯৫:8 — أَلَيْسَ اللّٰهُ بِأَحْكَمِ الْحَاكِمِينَ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'আট আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: শপথ তীন (ডুমুর) ও যাইতুনের, শপথ সিনাই পর্বতের, আর শপথ এই নিরাপদ নগরীর। আমি মানুষকে সৃষ্টি করেছি সর্বোত্তম গঠনে। অতঃপর তাকে ফিরিয়ে দিয়েছি নীচদের নীচে। তবে যারা ঈমান এনেছে ও সৎকর্ম করেছে, তাদের জন্য আছে নিরবচ্ছিন্ন পুরস্কার। অতঃপর কিসে তোমাকে প্রতিদান দিবস সম্পর্কে অবিশ্বাসী করে? আল্লাহ কি বিচারকদের মধ্যে শ্রেষ্ঠ বিচারক নন?',
      '"أَسْفَلَ سَافِلِينَ" কে "সবচেয়ে নিচে" লেখা ঠিক আছে কি না (তাফসিরে বার্ধক্য বা জাহান্নাম, দুই মতই আছে)',
      'বন্ধনীর "(মক্কার)" আর "الدِّينِ" কে "বিচার দিন" লেখা ঠিক আছে কি না',
      '"أَحْكَمِ الْحَاكِمِينَ" কে "সবচেয়ে বড় বিচারক" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ আমাদের সবচেয়ে সুন্দর করে বানিয়েছেন। এসো, ঈমান আনি আর ভালো কাজ করি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আত-তীন, আয়াত ১–৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"أَسْفَلَ سَافِلِينَ" এর অর্থ নিয়ে তাফসিরে কয়েকটা মত আছে; বাচ্চাদের জন্য শুধু শব্দের অর্থ "সবচেয়ে নিচে" রাখা হয়েছে', 'বন্ধনীর "(মক্কার)" কুরআনের শব্দ নয়, তাফসির থেকে নেওয়া'],
  }),
  geminiReel({
    id: 'reel52',
    theme: 'lime',
    number: 52,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আয-যিলযাল',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আয-যিলযাল'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nإِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا ۝\nوَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا ۝\nوَقَالَ الْإِنسَانُ مَا لَهَا ۝'},
          {style: 'source', text: 'সূরা আয-যিলযাল, আয়াত ১–৩', delay: 2},
        ],
        // Bismillah, then the surah in three parts, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '99:1'}, {ref: '99:2'}, {ref: '99:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا ۝\nبِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا ۝\nيَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا\nلِّيُرَوْا أَعْمَالَهُمْ ۝'},
          {style: 'source', text: 'সূরা আয-যিলযাল, আয়াত ৪–৬', delay: 2},
        ],
        quran: [{ref: '99:4'}, {ref: '99:5'}, {ref: '99:6'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ ۝\nوَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ'},
          {style: 'source', text: 'সূরা আয-যিলযাল, আয়াত ৭–৮', delay: 2},
        ],
        quran: [{ref: '99:7'}, {ref: '99:8'}],
      },
      {
        lines: [
          {style: 'body', text: 'যখন পৃথিবীকে ভীষণভাবে কাঁপিয়ে দেওয়া হবে, আর পৃথিবী তার ভেতরের ভারী জিনিসগুলো বের করে দেবে, আর মানুষ বলবে: এর কী হলো? সেদিন পৃথিবী তার সব খবর বলে দেবে, কারণ তোমার রব তাকে এমনটা করতে বলেছেন।'},
          {style: 'note', text: 'আয়াত ১–৫ এর অর্থ', delay: 2},
        ],
      },
      {
        lines: [
          {style: 'body', text: 'সেদিন মানুষ দলে দলে বের হবে, যেন তাদের কাজগুলো তাদের দেখানো হয়। তাই কেউ অণু পরিমাণ ভালো কাজ করলে সে তা দেখবে, আর কেউ অণু পরিমাণ খারাপ কাজ করলে সেটাও দেখবে।'},
          {style: 'note', text: 'আয়াত ৬–৮ এর অর্থ · এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // six Gemini clips; clips 1 and 6 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation, clip 5 only natural sound under the first half of the meaning
    scenes: [
      {
        art: 'tea-hills',
        sound: 'wind',
        look: 'সকালের নরম আলোয় কুয়াশা মাখা বিশাল সবুজ পাহাড় আর উপত্যকা',
        voice: 'এসো, ছোট্ট ভালো কাজের কথা বলা একটা সূরা শিখি।',
        prompt: veoVoice('Soft morning light over wide rolling green hills and valleys, gentle mist lying in the low places, fresh and calm.', 'a soft morning breeze', 'এসো, ছোট্ট ভালো কাজের কথা বলা একটা সূরা শিখি।'),
        tint: ['#D8EAA4', '#34442A'],
      },
      {
        art: 'red-canyon',
        sound: 'mountain-wind',
        look: 'কালো পাথুরে আগ্নেয় ভূমির ফাটল থেকে ধীরে ধীরে ধোঁয়ার মতো বাষ্প উঠছে, নাটকীয় আকাশ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A vast rugged volcanic landscape of dark rocks, soft white steam rising slowly from cracks in the ground under a dramatic cloudy sky, powerful but calm, not scary.', 'a low distant wind'),
        tint: ['#CFE0A0', '#262A24'],
      },
      {
        art: 'dawn-field',
        sound: 'wind',
        look: 'ভোরের আলোয় বিশাল খোলা প্রান্তর, ওপরে বিরাট আকাশে মেঘ ধীরে চলছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A huge empty open plain at dawn under an enormous sky, soft clouds moving slowly overhead, first light on the horizon, wide and quiet.', 'a soft steady breeze'),
        tint: ['#D4E6A6', '#2C3A30'],
      },
      {
        art: 'dew-leaves',
        sound: 'leaves',
        look: 'সবুজ পাতার ওপর একটা ছোট্ট শিশিরবিন্দু রোদে ঝিকমিক করছে, খুব কাছ থেকে (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('An extreme close-up of a single tiny dewdrop resting on a fresh green leaf, sparkling in soft morning sunlight, the background softly blurred, calm and delicate.', 'a very faint gentle breeze'),
        tint: ['#DEEEB0', '#30402A'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'বিকেলের রোদে সোনালি গমের খেত হালকা বাতাসে ঢেউ খেলছে (অর্থের সময়, কোনো কথা নেই)',
        prompt: veo('A golden wheat field waving softly in a light breeze under warm afternoon sunlight, a clear sky above, peaceful and wide.', 'a soft breeze through the wheat'),
        tint: ['#E2EEB0', '#44442A'],
      },
      {
        art: 'spring-ferns',
        sound: 'leaves',
        look: 'রোদে মাটি থেকে বের হওয়া ছোট্ট সবুজ চারাগাছ, খুব কাছ থেকে',
        voice: 'ছোট্ট একটা ভালো কাজও আল্লাহ দেখেন। এসো, প্রতিদিন ভালো কাজ করি।',
        prompt: veoVoice('A close view of a small fresh green seedling growing out of dark rich soil in warm sunlight, its two little leaves opening, the background softly blurred.', 'a gentle breeze and soft leaves', 'ছোট্ট একটা ভালো কাজও আল্লাহ দেখেন। এসো, প্রতিদিন ভালো কাজ করি।'),
        tint: ['#E0F0B4', '#34482C'],
      },
    ],
    sources: [
      'সূরা আয-যিলযাল ৯৯:1 — إِذَا زُلْزِلَتِ الْأَرْضُ زِلْزَالَهَا',
      'সূরা আয-যিলযাল ৯৯:2 — وَأَخْرَجَتِ الْأَرْضُ أَثْقَالَهَا',
      'সূরা আয-যিলযাল ৯৯:3 — وَقَالَ الْإِنسَانُ مَا لَهَا',
      'সূরা আয-যিলযাল ৯৯:4 — يَوْمَئِذٍ تُحَدِّثُ أَخْبَارَهَا',
      'সূরা আয-যিলযাল ৯৯:5 — بِأَنَّ رَبَّكَ أَوْحَىٰ لَهَا',
      'সূরা আয-যিলযাল ৯৯:6 — يَوْمَئِذٍ يَصْدُرُ النَّاسُ أَشْتَاتًا لِّيُرَوْا أَعْمَالَهُمْ',
      'সূরা আয-যিলযাল ৯৯:7 — فَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ خَيْرًا يَرَهُ',
      'সূরা আয-যিলযাল ৯৯:8 — وَمَن يَعْمَلْ مِثْقَالَ ذَرَّةٍ شَرًّا يَرَهُ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'আট আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: যখন পৃথিবী তার প্রবল কম্পনে প্রকম্পিত হবে, আর পৃথিবী তার ভেতরের বোঝা বের করে দেবে, আর মানুষ বলবে, এর কী হলো? সেদিন পৃথিবী তার বৃত্তান্ত বর্ণনা করবে, কারণ আপনার রব তাকে আদেশ করবেন। সেদিন মানুষ বিভিন্ন দলে বের হবে, যাতে তাদের কর্ম তাদের দেখানো হয়। অতএব কেউ অণু পরিমাণ সৎকর্ম করলে তা দেখবে, আর কেউ অণু পরিমাণ অসৎকর্ম করলে তাও দেখবে।',
      '"أَثْقَالَهَا" কে "ভেতরের ভারী জিনিসগুলো" লেখা ঠিক আছে কি না (তাফসিরে মৃত মানুষ ও গুপ্তধন, দুটোই বলা হয়েছে)',
      '"أَوْحَىٰ لَهَا" কে "এমনটা করতে বলেছেন" লেখা ঠিক আছে কি না',
      '"مِثْقَالَ ذَرَّةٍ" কে "অণু পরিমাণ" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("ছোট্ট একটা ভালো কাজও আল্লাহ দেখেন। এসো, প্রতিদিন ভালো কাজ করি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আয-যিলযাল, আয়াত ১–৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই, আর কোনো ধ্বংস বা ভয়ের দৃশ্য নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', '"أَثْقَالَهَا" এর অর্থ নিয়ে তাফসিরে কয়েকটা মত আছে; বাচ্চাদের জন্য শব্দের অর্থ "ভেতরের ভারী জিনিস" রাখা হয়েছে', 'ভূমিকম্পের বিষয় বলে ভিডিওতে কোনো ধ্বংস দেখানো হয়নি, শুধু শান্ত প্রকৃতি'],
  }),
  geminiReel({
    id: 'reel53',
    theme: 'coral',
    number: 53,
    kind: 'ayah',
    title: 'সকাল-বিকেল আল্লাহকে মনে করি',
    parts: [
      {lines: [{style: 'title', text: 'সকাল-বিকেল আল্লাহকে মনে করি'}]},
      {
        lines: [
          {style: 'arabic', text: 'يَا أَيُّهَا الَّذِينَ آمَنُوا\nاذْكُرُوا اللّٰهَ ذِكْرًا كَثِيرًا ۝\nوَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا'},
          {style: 'source', text: 'সূরা আল-আহযাব, আয়াত ৪১–৪২', delay: 2},
        ],
        // two whole ayahs, one command
        quran: [{ref: '33:41'}, {ref: '33:42'}],
      },
      {
        lines: [
          {style: 'body', text: 'হে ঈমানদাররা, তোমরা আল্লাহকে বেশি বেশি স্মরণ করো, আর সকাল-বিকেল তাঁর পবিত্রতা ঘোষণা করো।'},
          {style: 'note', text: 'ঘুম থেকে উঠে আর বিকেলে আল্লাহকে মনে করি', delay: 1.5},
        ],
      },
    ],
    // three Gemini clips; clips 1 and 3 carry Gemini's Bengali voice, clip 2 carries the qari's recitation
    scenes: [
      {
        art: 'sunrise-hills',
        sound: 'waves',
        look: 'ভোরে শান্ত সমুদ্রের ওপর সূর্য উঠছে, আকাশ প্রবাল-গোলাপি',
        voice: 'এসো, সকাল-বিকেল আল্লাহকে মনে রাখার একটা আয়াত শিখি।',
        prompt: veoVoice('The sun rising slowly over a calm sea at dawn, the sky glowing soft coral pink and gold, small gentle waves catching the first light.', 'soft gentle waves', 'এসো, সকাল-বিকেল আল্লাহকে মনে রাখার একটা আয়াত শিখি।'),
        tint: ['#F8BCA8', '#3E2428'],
      },
      {
        art: 'misty-lake',
        sound: 'water',
        look: 'পাহাড়ি হ্রদের ওপর দিয়ে গোলাপি মেঘ ধীরে ভেসে যাচ্ছে, পানিতে তার ছায়া (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Soft coral-pink clouds drifting slowly over a calm mountain lake, their colours reflected in the still water, gentle light, peaceful and wide.', 'very soft lapping water'),
        tint: ['#F4B6A6', '#2E2430'],
      },
      {
        art: 'sunset-beach',
        sound: 'waves',
        look: 'বিকেলের শেষ আলোয় সমুদ্রতীরে সূর্য ডুবছে, ঢেউ আস্তে আস্তে আসছে',
        voice: 'এসো, সকাল-বিকেল বেশি বেশি আল্লাহকে মনে করি।',
        prompt: veoVoice('A peaceful sunset over the sea in the late afternoon, the sun sinking low and warm, soft waves rolling gently onto a quiet sandy beach.', 'soft rolling waves', 'এসো, সকাল-বিকেল বেশি বেশি আল্লাহকে মনে করি।'),
        tint: ['#F8C4AC', '#44282C'],
      },
    ],
    sources: [
      'সূরা আল-আহযাব ৩৩:৪১ — يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللّٰهَ ذِكْرًا كَثِيرًا',
      'সূরা আল-আহযাব ৩৩:৪২ — وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا',
    ],
    checklist: [
      'আরবি ও হরকত মুসহাফের সাথে মিলানো: يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللّٰهَ ذِكْرًا كَثِيرًا ۝ وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا',
      'অনুবাদ: হে মুমিনগণ, তোমরা আল্লাহকে অধিক পরিমাণে স্মরণ করো, এবং সকাল-সন্ধ্যা তাঁর পবিত্রতা ঘোষণা করো।',
      '"أَصِيلًا" কে "বিকেল" লেখা ঠিক আছে কি না (অনেক অনুবাদে "সন্ধ্যা")',
      '"سَبِّحُوهُ" কে "তাঁর পবিত্রতা ঘোষণা করো" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("ঘুম থেকে উঠে আর বিকেলে আল্লাহকে মনে করি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আহযাব, আয়াত ৪১–৪২',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['"أَصِيلًا" এর অর্থ বিকেল থেকে সন্ধ্যা পর্যন্ত সময়; বাচ্চাদের জন্য "বিকেল" লেখা হয়েছে'],
  }),
  geminiReel({
    id: 'reel54',
    theme: 'teal',
    number: 54,
    kind: 'ayah',
    title: 'আয়াতুল কুরসি',
    parts: [
      {lines: [{style: 'title', text: 'আয়াতুল কুরসি'}]},
      {
        lines: [
          {style: 'arabic', text: 'اللّٰهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ\nلَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ\nلَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ'},
          {style: 'source', text: 'সূরা আল-বাকারা, আয়াত ২৫৫ (১ম অংশ)', delay: 2},
        ],
        // one long ayah in three parts, each cut at the qari's stop (waqf)
        quran: {ref: '2:255', words: [1, 19]},
      },
      {
        lines: [
          {style: 'arabic', text: 'مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ\nيَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ\nوَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ'},
          {style: 'source', text: 'সূরা আল-বাকারা, আয়াত ২৫৫ (২য় অংশ)', delay: 2},
        ],
        quran: {ref: '2:255', words: [20, 40]},
      },
      {
        lines: [
          {style: 'arabic', text: 'وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ\nوَلَا يَئُودُهُ حِفْظُهُمَا ۚ\nوَهُوَ الْعَلِيُّ الْعَظِيمُ'},
          {style: 'source', text: 'সূরা আল-বাকারা, আয়াত ২৫৫ (শেষ অংশ)', delay: 2},
        ],
        quran: {ref: '2:255', words: [41, 50]},
      },
      {
        lines: [
          {style: 'body', text: 'আল্লাহ, তিনি ছাড়া কোনো উপাস্য নেই। তিনি চিরঞ্জীব, সবকিছুর ধারক। তাঁকে তন্দ্রাও ধরে না, ঘুমও না। আসমান আর জমিনে যা কিছু আছে সব তাঁর। তাঁর অনুমতি ছাড়া কে তাঁর কাছে সুপারিশ করতে পারে?'},
          {style: 'note', text: 'আয়াতের ১ম অর্ধেকের অর্থ', delay: 2},
        ],
      },
      {
        lines: [
          {style: 'body', text: 'তাদের সামনে আর পেছনে যা আছে, তিনি সব জানেন। তিনি যতটুকু চান, তার বাইরে তাঁর জ্ঞানের কিছুই কেউ জানতে পারে না। তাঁর কুরসি আসমান আর জমিন জুড়ে আছে, আর এগুলো দেখে রাখতে তাঁর একটুও কষ্ট হয় না। তিনিই সবচেয়ে উঁচু, সবচেয়ে মহান।'},
          {style: 'note', text: 'বাকি অর্ধেকের অর্থ · এসো, আয়াতটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // six Gemini clips; clips 1 and 6 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation, clip 5 only natural sound under the first half of the meaning
    scenes: [
      {
        art: 'snow-peaks',
        sound: 'mountain-wind',
        look: 'সূর্যোদয়ে মেঘের সাগরের ওপর মাথা তুলে থাকা বিশাল পাহাড়ের সারি',
        voice: 'এসো, আল্লাহর মহত্ত্বের একটা সুন্দর আয়াত শিখি।',
        prompt: veoVoice('A vast range of tall mountains rising above a sea of clouds at sunrise, golden light on the peaks, enormous and calm.', 'a soft high mountain wind', 'এসো, আল্লাহর মহত্ত্বের একটা সুন্দর আয়াত শিখি।'),
        tint: ['#A8E0DA', '#1E3A40'],
      },
      {
        art: 'starry-lake',
        sound: 'night',
        look: 'শান্ত হ্রদের ওপর তারায় ভরা রাতের আকাশ, তারাগুলো ধীরে ঘুরছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A clear night sky full of bright stars slowly turning above a calm mountain lake, the stars reflected in the still water, peaceful and majestic, not dark or scary.', 'a very soft night breeze'),
        tint: ['#9ED8D4', '#121C2C'],
      },
      {
        art: 'clouds-part',
        sound: 'waves',
        look: 'বিশাল সমুদ্রের ওপর মেঘের ফাঁক দিয়ে সূর্যের আলোর রেখা নামছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Bright beams of sunlight breaking through big clouds and shining down onto a vast calm ocean, the light moving slowly over the water, wide and awe-inspiring.', 'soft distant waves'),
        tint: ['#A4DCD8', '#1C3440'],
      },
      {
        art: 'clouds-valley',
        sound: 'wind',
        look: 'ওপর থেকে দেখা বিশাল সবুজ উপত্যকা আর নদী, মাথার ওপর বিরাট আকাশ (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A very wide high view over a huge green valley with a winding river and distant mountains under an enormous bright sky with soft clouds, the whole land and sky together, calm and grand.', 'a soft steady wind'),
        tint: ['#B0E4DC', '#203C40'],
      },
      {
        art: 'turquoise-falls',
        sound: 'waterfall',
        look: 'সবুজ পাহাড়ি খাদে নীলচে-সবুজ পানির ঝরনা ঝরে পড়ছে (অর্থের সময়, কোনো কথা নেই)',
        prompt: veo('A beautiful waterfall pouring into a clear turquoise pool in a lush green gorge, soft mist rising, sunlight in the spray, calm and fresh.', 'a soft steady waterfall'),
        tint: ['#A2DED6', '#1A3836'],
      },
      {
        art: 'single-peak',
        sound: 'mountain-wind',
        look: 'উজ্জ্বল রোদে ঝলমলে বরফঢাকা এক বিশাল পাহাড়চূড়া, নীল আকাশ',
        voice: 'আল্লাহ কখনো ঘুমান না, আসমান আর জমিন সব তিনিই দেখে রাখেন।',
        prompt: veoVoice('One huge snowy mountain peak shining in bright sunlight against a deep blue sky, thin clouds drifting past it, majestic and peaceful.', 'a gentle high mountain breeze', 'আল্লাহ কখনো ঘুমান না, আসমান আর জমিন সব তিনিই দেখে রাখেন।'),
        tint: ['#B8E8E0', '#24404A'],
      },
    ],
    sources: ['সূরা আল-বাকারা ২:২৫৫ (আয়াতুল কুরসি) — اللّٰهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۗ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۖ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۖ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ'],
    checklist: [
      'পুরো আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো (তিন ভাগে ভাগ করা, কিন্তু পুরো আয়াত আছে)',
      'তিন ভাগের সীমানা (শব্দ ১–১৯ / ২০–৪০ / ৪১–৫০) শায়খের থামার জায়গায় আর ওয়াকফ চিহ্নে পড়েছে কি না',
      'অনুবাদ: আল্লাহ, তিনি ছাড়া কোনো ইলাহ নেই, তিনি চিরঞ্জীব, সর্বসত্তার ধারক। তন্দ্রা ও নিদ্রা তাঁকে স্পর্শ করে না। আসমান ও জমিনে যা কিছু আছে সব তাঁরই। কে আছে যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে? তাদের সামনে ও পেছনে যা আছে তিনি জানেন। আর তিনি যা চান তা ছাড়া তাঁর জ্ঞানের কিছুই তারা আয়ত্ত করতে পারে না। তাঁর কুরসি আসমান ও জমিন পরিব্যাপ্ত, আর এগুলোর রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। তিনি সুউচ্চ, মহান।',
      '"الْقَيُّومُ" কে "সবকিছুর ধারক" আর "كُرْسِيُّهُ" কে "কুরসি" (অনুবাদ না করে) রাখা ঠিক আছে কি না',
      '"وَلَا يَئُودُهُ حِفْظُهُمَا" কে "এগুলো দেখে রাখতে তাঁর একটুও কষ্ট হয় না" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আল্লাহ কখনো ঘুমান না, আসমান আর জমিন সব তিনিই দেখে রাখেন") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-বাকারা, আয়াত ২৫৫',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['একটা আয়াতকে তিনটা ভিডিওতে ভাগ করা হয়েছে; প্রতিটা ভাগ শায়খের থামার জায়গায় কাটা, তবু শুনে নিশ্চিত হওয়া দরকার কোনো শব্দ কাটা পড়েনি', '"আয়াতুল কুরসি" নামটা আয়াতের কুরসি শব্দ থেকে প্রচলিত নাম; এর ফজিলত হাদিসে আছে বলে রিলে বলা হয়নি (শুধু কুরআন)'],
  }),
  geminiReel({
    id: 'reel55',
    theme: 'mint',
    number: 55,
    kind: 'ayah',
    title: 'আল্লাহ সবকিছু জানেন',
    parts: [
      {lines: [{style: 'title', text: 'আল্লাহ সবকিছু জানেন'}]},
      {
        lines: [
          {style: 'arabic', text: 'وَعِندَهُ مَفَاتِحُ الْغَيْبِ\nلَا يَعْلَمُهَا إِلَّا هُوَ ۚ\nوَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ'},
          {style: 'source', text: 'সূরা আল-আন‘আম, আয়াত ৫৯ (১ম অংশ)', delay: 2},
        ],
        // one long ayah in three parts, each cut at the qari's stop (waqf)
        quran: {ref: '6:59', words: [1, 12]},
      },
      {
        lines: [
          {style: 'arabic', text: 'وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا\nوَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ'},
          {style: 'source', text: 'সূরা আল-আন‘আম, আয়াত ৫৯ (২য় অংশ)', delay: 2},
        ],
        // the qari recites "وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ" twice; both are kept
        quran: {ref: '6:59', words: [13, 23]},
      },
      {
        lines: [
          {style: 'arabic', text: 'وَلَا رَطْبٍ وَلَا يَابِسٍ\nإِلَّا فِي كِتَابٍ مُّبِينٍ'},
          {style: 'source', text: 'সূরা আল-আন‘আম, আয়াত ৫৯ (শেষ অংশ)', delay: 2},
        ],
        quran: {ref: '6:59', words: [24, 31]},
      },
      {
        lines: [
          {style: 'body', text: 'অদৃশ্যের চাবিগুলো আল্লাহর কাছে, তিনি ছাড়া কেউ সেগুলো জানে না। স্থলে আর সাগরে যা কিছু আছে, তিনি সব জানেন। একটা পাতাও ঝরে পড়ে না, যা তিনি জানেন না।'},
          {style: 'note', text: 'আয়াতের ১ম অর্ধেকের অর্থ', delay: 2},
        ],
      },
      {
        lines: [
          {style: 'body', text: 'মাটির অন্ধকারে লুকানো একটা দানাও না, কোনো ভেজা বা শুকনো জিনিসও না, যা একটা স্পষ্ট কিতাবে লেখা নেই।'},
          {style: 'note', text: 'বাকি অর্ধেকের অর্থ · এসো, আয়াতটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // six Gemini clips; clips 1 and 6 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation (no nature sound under it), clip 5 only natural sound under the first half of the meaning
    scenes: [
      {
        art: 'canopy',
        sound: 'leaves',
        look: 'ভোরের কুয়াশা মাখা সবুজ বন, গাছের ফাঁকে নরম আলো',
        voice: 'এসো, আল্লাহর জ্ঞানের একটা সুন্দর আয়াত শিখি।',
        prompt: veoVoice('A quiet green forest in soft early morning mist, gentle beams of light between the tall trees, fresh and calm.', 'soft rustling leaves', 'এসো, আল্লাহর জ্ঞানের একটা সুন্দর আয়াত শিখি।'),
        tint: ['#B4E8CC', '#1E3A30'],
      },
      {
        art: 'dawn-cove',
        sound: 'waves',
        look: 'ওপর থেকে দেখা যেখানে সবুজ স্থল আর নীল সাগর মিশেছে, ঢেউ তীরে আসছে (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A high wide view of a green coastline where the land meets the blue sea, gentle white waves rolling onto the shore, soft sunlight, calm and grand.', 'soft distant waves'),
        tint: ['#ACE2C8', '#1C3638'],
      },
      {
        art: 'autumn-forest',
        sound: 'leaves',
        look: 'বনের ভেতর একটা মাত্র পাতা আস্তে আস্তে ঝরে মাটিতে পড়ছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A single leaf slowly drifting and turning as it falls through soft light in a quiet forest, landing gently on the forest floor, calm and delicate.', 'a very soft breeze'),
        tint: ['#B8E4C4', '#2A3624'],
      },
      {
        art: 'dew-leaves',
        sound: 'leaves',
        look: 'বনের মাটিতে সবুজ তাজা পাতা আর শুকনো বাদামি পাতা পাশাপাশি, খুব কাছ থেকে (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A close view of the forest floor with fresh green leaves wet with dew lying beside dry brown fallen leaves, soft sunlight, calm and detailed.', 'a faint gentle breeze'),
        tint: ['#BCE6CC', '#2C3828'],
      },
      {
        art: 'sea-moon',
        sound: 'waves',
        look: 'শান্ত নীল সাগরে আস্তে আস্তে ঢেউ উঠছে, ওপরে পরিষ্কার আকাশ (অর্থের সময়, কোনো কথা নেই)',
        prompt: veo('A calm blue sea with slow gentle waves under a clear bright sky, sunlight sparkling on the water, peaceful and wide.', 'soft gentle waves'),
        tint: ['#B0E6D0', '#1C3A3C'],
      },
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'রোদে ঝলমলে মাঠে মাটি থেকে বের হওয়া ছোট ছোট সবুজ চারা',
        voice: 'একটা ছোট্ট পাতা ঝরলেও আল্লাহ জানেন। আল্লাহ সবকিছু জানেন।',
        prompt: veoVoice('A sunny field of tiny fresh green sprouts coming up from dark soil in neat soft rows, warm light, the background softly blurred, calm and hopeful.', 'a gentle breeze', 'একটা ছোট্ট পাতা ঝরলেও আল্লাহ জানেন। আল্লাহ সবকিছু জানেন।'),
        tint: ['#C4ECD0', '#2A4030'],
      },
    ],
    sources: ['সূরা আল-আন‘আম ৬:৫৯ — وَعِندَهُ مَفَاتِحُ الْغَيْبِ لَا يَعْلَمُهَا إِلَّا هُوَ ۚ وَيَعْلَمُ مَا فِي الْبَرِّ وَالْبَحْرِ ۚ وَمَا تَسْقُطُ مِن وَرَقَةٍ إِلَّا يَعْلَمُهَا وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ وَلَا رَطْبٍ وَلَا يَابِسٍ إِلَّا فِي كِتَابٍ مُّبِينٍ'],
    checklist: [
      'পুরো আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো (তিন ভাগে ভাগ করা, কিন্তু পুরো আয়াত আছে)',
      'তিন ভাগের সীমানা (শব্দ ১–১২ / ১৩–২৩ / ২৪–৩১) শায়খের থামার জায়গায় পড়েছে কি না; ২য় ভাগে শায়খ "وَلَا حَبَّةٍ فِي ظُلُمَاتِ الْأَرْضِ" দুবার পড়েছেন',
      'অনুবাদ: আর তাঁর কাছেই রয়েছে অদৃশ্যের চাবিসমূহ, তিনি ছাড়া কেউ তা জানে না। স্থলে ও সমুদ্রে যা কিছু আছে তিনি জানেন। এমন কোনো পাতা ঝরে না যা তিনি জানেন না, আর মাটির অন্ধকারে এমন কোনো দানা নেই, কোনো আর্দ্র বা শুষ্ক বস্তু নেই, যা সুস্পষ্ট কিতাবে নেই।',
      '"كِتَابٍ مُّبِينٍ" কে "একটা স্পষ্ট কিতাব" লেখা ঠিক আছে কি না (তাফসিরে লাওহে মাহফুজ)',
      'বাচ্চাদের জন্য শিক্ষা ("একটা ছোট্ট পাতা ঝরলেও আল্লাহ জানেন। আল্লাহ সবকিছু জানেন") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আন‘আম, আয়াত ৫৯',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['একটা আয়াতকে তিনটা ভিডিওতে ভাগ করা হয়েছে; প্রতিটা ভাগ শায়খের থামার জায়গায় কাটা, তবু শুনে নিশ্চিত হওয়া দরকার কোনো শব্দ কাটা পড়েনি', 'শায়খ মাঝের একটা অংশ দুবার পড়েছেন; পর্দায় লেখা একবারই আছে'],
  }),
  geminiReel({
    id: 'reel56',
    theme: 'sky',
    number: 56,
    kind: 'ayah',
    title: 'আকাশ আর পৃথিবী নিয়ে ভাবি',
    parts: [
      {lines: [{style: 'title', text: 'আকাশ আর পৃথিবী নিয়ে ভাবি'}]},
      {
        lines: [
          {style: 'arabic', text: 'الَّذِينَ يَذْكُرُونَ اللّٰهَ قِيَامًا وَقُعُودًا\nوَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ\nفِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ'},
          {style: 'source', text: 'সূরা আলে ইমরান, আয়াত ১৯১ (১ম অংশ)', delay: 2},
        ],
        // one ayah in two parts, cut at the qari's stop
        quran: {ref: '3:191', words: [1, 12]},
      },
      {
        lines: [
          {style: 'arabic', text: 'رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا\nسُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ'},
          {style: 'source', text: 'সূরা আলে ইমরান, আয়াত ১৯১ (শেষ অংশ)', delay: 2},
        ],
        // the qari recites this dua twice; his second, complete recitation is used
        quran: {ref: '3:191', words: [13, 21]},
      },
      {
        lines: [
          {style: 'body', text: 'যারা দাঁড়িয়ে, বসে আর শুয়ে আল্লাহকে স্মরণ করে, আর আসমান ও জমিনের সৃষ্টি নিয়ে ভাবে (আর বলে): হে আমাদের রব, তুমি এগুলো অকারণে সৃষ্টি করোনি। তুমি পবিত্র। তাই আমাদের আগুনের শাস্তি থেকে বাঁচাও।'},
          {style: 'note', text: 'আয়াতের অর্থ', delay: 2},
        ],
      },
      {
        lines: [
          {style: 'body', text: 'আকাশ, পাহাড়, নদী দেখে আল্লাহকে মনে করি।'},
          {style: 'note', text: 'এসো, আয়াতটা মুখস্থ করি', delay: 1.5},
        ],
      },
    ],
    // five Gemini clips; clips 1 and 5 carry Gemini's Bengali voice, clips 2–3 carry the qari's recitation (no nature sound under it), clip 4 only natural sound under the meaning
    scenes: [
      {
        art: 'clouds-valley',
        sound: 'wind',
        look: 'সকালের আলোয় বিশাল নীল আকাশের নিচে সবুজ উপত্যকা, মেঘ ভেসে যাচ্ছে',
        voice: 'এসো, আকাশ আর পৃথিবী দেখে আল্লাহকে মনে করার একটা আয়াত শিখি।',
        prompt: veoVoice('A huge bright blue sky with soft white clouds drifting slowly over a wide green valley in clear morning light, fresh and open.', 'a soft breeze', 'এসো, আকাশ আর পৃথিবী দেখে আল্লাহকে মনে করার একটা আয়াত শিখি।'),
        tint: ['#B8DCF4', '#22405A'],
      },
      {
        art: 'aurora-night',
        sound: 'night',
        look: 'রাতের আকাশে তারা আর আকাশগঙ্গা ধীরে ঘুরছে, নিচে শান্ত পাহাড় (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A clear night sky with the Milky Way and countless stars slowly turning above quiet dark mountains, deep blue and peaceful, awe-inspiring, not scary.', 'a very soft night breeze'),
        tint: ['#A8CCEC', '#101828'],
      },
      {
        art: 'river-valley',
        sound: 'stream',
        look: 'ভোরের আলোয় পাহাড়ের মাঝ দিয়ে বয়ে যাওয়া নদী, আকাশে সূর্য উঠছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A wide river winding between green mountains at sunrise, the sky turning from pink to blue, soft light spreading over the land and water, calm and grand.', 'a softly flowing river'),
        tint: ['#BCDEF2', '#203C50'],
      },
      {
        art: 'snowy-pines',
        sound: 'wind',
        look: 'নীল আকাশের নিচে বরফঢাকা পাইন বন আর পাহাড়, ঝকঝকে রোদ (অর্থের সময়, কোনো কথা নেই)',
        prompt: veo('Snow-covered pine trees and white mountains under a deep clear blue sky, bright sunlight sparkling on the snow, still and peaceful.', 'a gentle cold breeze'),
        tint: ['#C4E2F6', '#243E58'],
      },
      {
        art: 'bluehour-lake',
        sound: 'water',
        look: 'সন্ধ্যার নীল আলোয় শান্ত হ্রদ, পানিতে আকাশ আর পাহাড়ের ছায়া',
        voice: 'আকাশ, পাহাড়, নদী দেখে আল্লাহকে মনে করি। আল্লাহ কিছুই অকারণে বানাননি।',
        prompt: veoVoice('A calm lake at the blue hour after sunset, the soft blue and pink sky and the mountains reflected in the still water, peaceful and quiet.', 'very soft lapping water', 'আকাশ, পাহাড়, নদী দেখে আল্লাহকে মনে করি। আল্লাহ কিছুই অকারণে বানাননি।'),
        tint: ['#C0DCF2', '#1C3048'],
      },
    ],
    sources: ['সূরা আলে ইমরান ৩:১৯১ — الَّذِينَ يَذْكُرُونَ اللّٰهَ قِيَامًا وَقُعُودًا وَعَلَىٰ جُنُوبِهِمْ وَيَتَفَكَّرُونَ فِي خَلْقِ السَّمَاوَاتِ وَالْأَرْضِ رَبَّنَا مَا خَلَقْتَ هَٰذَا بَاطِلًا سُبْحَانَكَ فَقِنَا عَذَابَ النَّارِ'],
    checklist: [
      'পুরো আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো (দুই ভাগে ভাগ করা, কিন্তু পুরো আয়াত আছে)',
      'দুই ভাগের সীমানা (শব্দ ১–১২ / ১৩–২১) শায়খের থামার জায়গায় পড়েছে কি না; শায়খ দোয়ার অংশ দুবার পড়েছেন, দ্বিতীয়বারের পুরো তিলাওয়াত রাখা হয়েছে',
      'অনুবাদ: যারা দাঁড়িয়ে, বসে ও শুয়ে আল্লাহকে স্মরণ করে এবং আসমান ও জমিনের সৃষ্টি নিয়ে চিন্তা করে (এবং বলে): হে আমাদের রব, আপনি এগুলো অনর্থক সৃষ্টি করেননি, আপনি পবিত্র, অতএব আমাদের আগুনের শাস্তি থেকে রক্ষা করুন।',
      'বন্ধনীর "(আর বলে)" ঠিক আছে কি না (আরবিতে উহ্য)',
      '"بَاطِلًا" কে "অকারণে" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("আকাশ, পাহাড়, নদী দেখে আল্লাহকে মনে করি। আল্লাহ কিছুই অকারণে বানাননি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আলে ইমরান, আয়াত ১৯১',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শায়খ দোয়ার অংশ (رَبَّنَا ... سُبْحَانَكَ) দুবার পড়েছেন; প্রথমবারেরটা বাদ দিয়ে দ্বিতীয়বারের পুরোটা (শেষ পর্যন্ত) রাখা হয়েছে', 'বন্ধনীর "(আর বলে)" আরবিতে উহ্য, বোঝার জন্য দেওয়া'],
  }),
  geminiReel({
    id: 'reel57',
    theme: 'gold',
    number: 57,
    kind: 'ayah',
    title: 'পড়ো তোমার রবের নামে',
    parts: [
      {lines: [{style: 'title', text: 'পড়ো তোমার রবের নামে'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nاقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ ۝\nخَلَقَ الْإِنسَانَ مِنْ عَلَقٍ ۝'},
          {style: 'source', text: 'সূরা আল-আলাক, আয়াত ১–২', delay: 2},
        ],
        // Bismillah, then the first five ayahs of the surah in two parts, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '96:1'}, {ref: '96:2'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'اقْرَأْ وَرَبُّكَ الْأَكْرَمُ ۝\nالَّذِي عَلَّمَ بِالْقَلَمِ ۝\nعَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ ۝'},
          {style: 'source', text: 'সূরা আল-আলাক, আয়াত ৩–৫', delay: 2},
        ],
        quran: [{ref: '96:3'}, {ref: '96:4'}, {ref: '96:5'}],
      },
      {
        lines: [
          {style: 'body', text: 'পড়ো তোমার রবের নামে, যিনি সৃষ্টি করেছেন। তিনি মানুষকে সৃষ্টি করেছেন জমাট রক্ত থেকে। পড়ো, আর তোমার রব সবচেয়ে দয়ালু, যিনি কলমের সাহায্যে শিখিয়েছেন। তিনি মানুষকে শিখিয়েছেন যা সে জানত না।'},
          {style: 'note', text: 'আয়াত ১–৫ এর অর্থ', delay: 2},
        ],
      },
      {
        lines: [
          {style: 'body', text: 'আল্লাহ আমাদের শেখান।'},
          {style: 'note', text: 'এসো, আয়াতগুলো মুখস্থ করি', delay: 1.5},
        ],
      },
    ],
    // five Gemini clips; clips 1 and 5 carry Gemini's Bengali voice, clips 2–3 carry the qari's recitation (no nature sound under it), clip 4 only natural sound under the meaning
    scenes: [
      {
        art: 'sunrise-hills',
        sound: 'wind',
        look: 'ভোরের সোনালি আলো কুয়াশা মাখা পাহাড়ের ওপর ছড়িয়ে পড়ছে',
        voice: 'এসো, পড়া আর শেখার কয়েকটা সুন্দর আয়াত শিখি।',
        prompt: veoVoice('Golden sunrise light slowly spreading over misty rolling hills, the sky glowing warm gold, fresh and calm.', 'a soft morning breeze', 'এসো, পড়া আর শেখার কয়েকটা সুন্দর আয়াত শিখি।'),
        tint: ['#F4D48C', '#3E3020'],
      },
      {
        art: 'red-canyon',
        sound: 'mountain-wind',
        look: 'ভোরের আলোয় সোনালি হয়ে ওঠা নির্জন পাথুরে পাহাড়, পরিষ্কার আকাশ (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Quiet rocky mountains glowing golden in the first light of dawn under a clear sky, the light slowly moving down the slopes, calm and still.', 'a low soft wind'),
        tint: ['#F0CC84', '#382A1C'],
      },
      {
        art: 'fajr-horizon',
        sound: 'water',
        look: 'শান্ত হ্রদের ওপর মেঘের ফাঁক দিয়ে সোনালি আলো নামছে (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Warm golden light breaking through soft clouds over a calm lake in the early morning, the light shining on the still water, gentle and bright.', 'very soft lapping water'),
        tint: ['#F2D090', '#30281E'],
      },
      {
        art: 'golden-rice',
        sound: 'wind',
        look: 'বিকেলের সোনালি রোদে লম্বা ঘাসের মাঠ হালকা বাতাসে দুলছে (অর্থের সময়, কোনো কথা নেই)',
        prompt: veo('A meadow of tall golden grass swaying softly in warm afternoon sunlight, soft hills behind under a clear sky, peaceful and wide.', 'a soft breeze through the grass'),
        tint: ['#F6D898', '#44361E'],
      },
      {
        art: 'two-trees-sunset',
        sound: 'wind',
        look: 'সূর্যাস্তের সোনালি আলোয় খোলা মাঠে একটা বড় গাছ',
        voice: 'আল্লাহ আমাদের শেখান। এসো, মন দিয়ে পড়ি আর শিখি।',
        prompt: veoVoice('One big old tree standing in an open field glowing in warm golden sunset light, soft clouds in the sky, calm and peaceful.', 'a gentle evening breeze', 'আল্লাহ আমাদের শেখান। এসো, মন দিয়ে পড়ি আর শিখি।'),
        tint: ['#F8DA9C', '#463420'],
      },
    ],
    sources: [
      'সূরা আল-আলাক ৯৬:1 — اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ',
      'সূরা আল-আলাক ৯৬:2 — خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ',
      'সূরা আল-আলাক ৯৬:3 — اقْرَأْ وَرَبُّكَ الْأَكْرَمُ',
      'সূরা আল-আলাক ৯৬:4 — الَّذِي عَلَّمَ بِالْقَلَمِ',
      'সূরা আল-আলাক ৯৬:5 — عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার শুরু থেকে পড়া, তাই বিসমিল্লাহ)',
      'পাঁচ আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: পড়ুন আপনার রবের নামে, যিনি সৃষ্টি করেছেন। সৃষ্টি করেছেন মানুষকে আলাক (জমাট রক্ত) থেকে। পড়ুন, আর আপনার রব মহা সম্মানিত (সবচেয়ে দয়ালু), যিনি কলমের সাহায্যে শিক্ষা দিয়েছেন। শিক্ষা দিয়েছেন মানুষকে যা সে জানত না।',
      '"عَلَقٍ" কে "জমাট রক্ত" লেখা ঠিক আছে কি না (কিছু অনুবাদে "ঝুলে থাকা পিণ্ড")',
      '"الْأَكْرَمُ" কে "সবচেয়ে দয়ালু" লেখা ঠিক আছে কি না (অনেক অনুবাদে "মহা সম্মানিত")',
      'এটা সূরার শুধু প্রথম পাঁচ আয়াত; পুরো সূরা নয়, তা স্পষ্ট আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আল-আলাক, আয়াত ১–৫',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', 'এগুলো প্রথম নাজিল হওয়া আয়াত বলে প্রসিদ্ধ, কিন্তু সেটা হাদিসের কথা, তাই রিলে বলা হয়নি', '"عَلَقٍ" এর অনুবাদে কয়েকটা মত আছে'],
  }),
  geminiReel({
    id: 'reel58',
    theme: 'violet',
    number: 58,
    kind: 'ayah',
    title: 'ছেলের প্রতি লুকমানের উপদেশ',
    parts: [
      {lines: [{style: 'title', text: 'ছেলের প্রতি লুকমানের উপদেশ'}]},
      {
        lines: [
          {style: 'arabic', text: 'يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ\nوَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ ۖ\nإِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ ۝'},
          {style: 'source', text: 'সূরা লুকমান, আয়াত ১৭', delay: 2},
        ],
        // three whole ayahs, one per clip
        quran: {ref: '31:17'},
      },
      {
        lines: [
          {style: 'arabic', text: 'وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ\nوَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ\nإِنَّ اللّٰهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ ۝'},
          {style: 'source', text: 'সূরা লুকমান, আয়াত ১৮', delay: 2},
        ],
        quran: {ref: '31:18'},
      },
      {
        lines: [
          {style: 'arabic', text: 'وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِن صَوْتِكَ ۚ\nإِنَّ أَنكَرَ الْأَصْوَاتِ لَصَوْتُ الْحَمِيرِ'},
          {style: 'source', text: 'সূরা লুকমান, আয়াত ১৯', delay: 2},
        ],
        quran: {ref: '31:19'},
      },
      {
        lines: [
          {style: 'body', text: '(লুকমান তাঁর ছেলেকে বললেন:) হে আমার ছোট্ট ছেলে, নামাজ কায়েম করো, ভালো কাজের কথা বলো, খারাপ কাজ থেকে মানা করো, আর বিপদ এলে ধৈর্য ধরো। নিশ্চয়ই এগুলো খুব দৃঢ় মনের কাজ। অহংকার করে মানুষের দিক থেকে মুখ ফিরিয়ে নিয়ো না, আর পৃথিবীতে গর্ব করে হেঁটো না। নিশ্চয়ই আল্লাহ কোনো অহংকারী, বড়াইকারীকে ভালোবাসেন না। হাঁটায় মাঝামাঝি থাকো, আর তোমার গলার আওয়াজ নিচু রাখো। নিশ্চয়ই সবচেয়ে অপছন্দের আওয়াজ হলো গাধার আওয়াজ।'},
          {style: 'note', text: 'আয়াত ১৭–১৯ এর অর্থ', delay: 2},
        ],
      },
    ],
    // five Gemini clips; clips 1 and 5 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation (no nature sound under it); the meaning shows only over the last voiced clip
    scenes: [
      {
        art: 'two-trees-sunset',
        sound: 'wind',
        look: 'ভোরের আলোয় সবুজ মাঠে পাশাপাশি একটা বড় গাছ আর একটা ছোট্ট গাছ',
        voice: 'এসো, একজন বাবা তাঁর ছেলেকে যে সুন্দর উপদেশ দিয়েছিলেন, তা শিখি।',
        prompt: veoVoice('A big old tree and a small young tree standing side by side in a green meadow in soft sunrise light, gentle mist, calm and warm.', 'a soft morning breeze', 'এসো, একজন বাবা তাঁর ছেলেকে যে সুন্দর উপদেশ দিয়েছিলেন, তা শিখি।'),
        tint: ['#D8C4F0', '#2E2640'],
      },
      {
        art: 'snow-peaks',
        sound: 'mountain-wind',
        look: 'ভোরের বেগুনি-গোলাপি আলোয় শক্ত হয়ে দাঁড়িয়ে থাকা পাহাড় (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('A strong steady mountain standing still in soft violet and pink dawn light, clouds drifting slowly past it, calm and firm.', 'a low soft wind'),
        tint: ['#D0BEEC', '#262238'],
      },
      {
        art: 'forest-stream',
        sound: 'stream',
        look: 'সবুজ উপত্যকার নিচু দিয়ে শান্তভাবে বয়ে যাওয়া ছোট্ট ঝরনা (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A small clear stream flowing gently and low through a green valley between soft grassy banks, morning light on the water, humble and calm.', 'a gently flowing stream'),
        tint: ['#CCC0EA', '#24283A'],
      },
      {
        art: 'misty-lake',
        sound: 'water',
        look: 'খুব শান্ত, চুপচাপ হ্রদের ওপর নরম কুয়াশা (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('Soft fog lying over a very still and quiet lake at dawn, the water like glass, pale violet light, peaceful and silent.', 'almost silent, a very faint breeze'),
        tint: ['#D4C6EE', '#22223A'],
      },
      {
        art: 'lone-tree',
        sound: 'wind',
        look: 'সূর্যাস্তের আলোয় মাঠে পাশাপাশি একটা বড় গাছ আর একটা ছোট্ট গাছ',
        voice: 'নামাজ পড়ি, ধৈর্য ধরি, অহংকার করি না, আর আস্তে কথা বলি।',
        prompt: veoVoice('A big old tree and a small young tree standing side by side on a gentle hill in warm violet and golden sunset light, calm and loving.', 'a gentle evening breeze', 'নামাজ পড়ি, ধৈর্য ধরি, অহংকার করি না, আর আস্তে কথা বলি।'),
        tint: ['#DCCAF2', '#342A48'],
      },
    ],
    sources: [
      'সূরা লুকমান ৩১:১৭ — يَا بُنَيَّ أَقِمِ الصَّلَاةَ وَأْمُرْ بِالْمَعْرُوفِ وَانْهَ عَنِ الْمُنكَرِ وَاصْبِرْ عَلَىٰ مَا أَصَابَكَ ۖ إِنَّ ذَٰلِكَ مِنْ عَزْمِ الْأُمُورِ',
      'সূরা লুকমান ৩১:১৮ — وَلَا تُصَعِّرْ خَدَّكَ لِلنَّاسِ وَلَا تَمْشِ فِي الْأَرْضِ مَرَحًا ۖ إِنَّ اللّٰهَ لَا يُحِبُّ كُلَّ مُخْتَالٍ فَخُورٍ',
      'সূরা লুকমান ৩১:১৯ — وَاقْصِدْ فِي مَشْيِكَ وَاغْضُضْ مِن صَوْتِكَ ۚ إِنَّ أَنكَرَ الْأَصْوَاتِ لَصَوْتُ الْحَمِيرِ',
    ],
    checklist: [
      'তিন আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: হে আমার বৎস, নামাজ কায়েম করো, সৎকাজের আদেশ দাও, অসৎকাজে নিষেধ করো এবং তোমার ওপর যে বিপদ আসে তাতে ধৈর্য ধরো; নিশ্চয়ই এটা দৃঢ় সংকল্পের কাজ। আর অহংকারবশে মানুষ থেকে মুখ ফিরিয়ে নিয়ো না এবং পৃথিবীতে দম্ভভরে চলো না; নিশ্চয়ই আল্লাহ কোনো দাম্ভিক অহংকারীকে পছন্দ করেন না। আর চলাফেরায় মধ্যপন্থা অবলম্বন করো এবং কণ্ঠস্বর নিচু করো; নিশ্চয়ই সবচেয়ে অপ্রীতিকর আওয়াজ গাধার আওয়াজ।',
      'বন্ধনীর "(লুকমান তাঁর ছেলেকে বললেন:)" ঠিক আছে কি না (আগের আয়াতগুলো থেকে বোঝা যায়)',
      '"يَا بُنَيَّ" কে "হে আমার ছোট্ট ছেলে" আর "عَزْمِ الْأُمُورِ" কে "খুব দৃঢ় মনের কাজ" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("নামাজ পড়ি, ধৈর্য ধরি, অহংকার করি না, আর আস্তে কথা বলি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা লুকমান, আয়াত ১৭–১৯',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই (আয়াতে গাধার কথা থাকলেও ভিডিওতে কোনো প্রাণী নেই)',
    ],
    unsure: ['বন্ধনীর "(লুকমান তাঁর ছেলেকে বললেন:)" এই আয়াতগুলোর শব্দ নয়, আগের আয়াত (৩১:১৩) থেকে বোঝা যায়', '"يَا بُنَيَّ" শব্দে আদরের ভাব আছে, তাই "হে আমার ছোট্ট ছেলে" লেখা হয়েছে'],
  }),
  geminiReel({
    id: 'reel59',
    theme: 'peach',
    number: 59,
    kind: 'ayah',
    title: 'ছোট্ট সূরা: আত-তাকাসুর',
    parts: [
      {lines: [{style: 'title', text: 'ছোট্ট সূরা: আত-তাকাসুর'}]},
      {
        lines: [
          {style: 'arabic', text: 'بِسْمِ اللّٰهِ الرَّحْمٰنِ الرَّحِيمِ\nأَلْهَاكُمُ التَّكَاثُرُ ۝\nحَتَّىٰ زُرْتُمُ الْمَقَابِرَ ۝\nكَلَّا سَوْفَ تَعْلَمُونَ ۝'},
          {style: 'source', text: 'সূরা আত-তাকাসুর, আয়াত ১–৩', delay: 2},
        ],
        // Bismillah, then the surah in three parts, ayah by ayah
        quran: [{ref: '1:1'}, {ref: '102:1'}, {ref: '102:2'}, {ref: '102:3'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ ۝\nكَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ ۝\nلَتَرَوُنَّ الْجَحِيمَ ۝'},
          {style: 'source', text: 'সূরা আত-তাকাসুর, আয়াত ৪–৬', delay: 2},
        ],
        quran: [{ref: '102:4'}, {ref: '102:5'}, {ref: '102:6'}],
      },
      {
        lines: [
          {style: 'arabic', text: 'ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ ۝\nثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ'},
          {style: 'source', text: 'সূরা আত-তাকাসুর, আয়াত ৭–৮', delay: 2},
        ],
        quran: [{ref: '102:7'}, {ref: '102:8'}],
      },
      {
        lines: [
          {style: 'body', text: 'বেশি বেশি পাওয়ার প্রতিযোগিতা তোমাদের (আল্লাহকে) ভুলিয়ে রেখেছে, যতক্ষণ না তোমরা কবরে পৌঁছে যাও। কখনো না, তোমরা শিগগিরই জানতে পারবে। আবার বলছি, কখনো না, তোমরা শিগগিরই জানতে পারবে। কখনো না, যদি তোমরা নিশ্চিতভাবে জানতে! তোমরা অবশ্যই জাহান্নাম দেখবে, তারপর অবশ্যই তা নিজের চোখে দেখবে। তারপর সেদিন তোমাদের অবশ্যই নিয়ামত সম্পর্কে জিজ্ঞেস করা হবে।'},
          {style: 'note', text: 'সূরার অর্থ · এসো, সূরাটা মুখস্থ করি', delay: 2},
        ],
      },
    ],
    // five Gemini clips; clips 1 and 5 carry Gemini's Bengali voice, clips 2–4 carry the qari's recitation (no nature sound under it); the meaning shows only over the last voiced clip
    scenes: [
      {
        art: 'desert-day',
        sound: 'wind',
        look: 'সকালের নরম আলোয় বিশাল খালি বালিয়াড়ি, বাতাসে বালি একটু একটু উড়ছে',
        voice: 'এসো, বেশি বেশি জিনিস জমানোর প্রতিযোগিতা নিয়ে একটা ছোট্ট সূরা শিখি।',
        prompt: veoVoice('Wide empty sand dunes in soft warm morning light, a little sand drifting slowly in the breeze, peaceful and quiet.', 'a soft desert breeze', 'এসো, বেশি বেশি জিনিস জমানোর প্রতিযোগিতা নিয়ে একটা ছোট্ট সূরা শিখি।'),
        tint: ['#F6CCAA', '#4A3024'],
      },
      {
        art: 'single-peak',
        sound: 'wind',
        look: 'বালিয়াড়ির ওপর দিয়ে বাতাসে বালি গড়িয়ে চলেছে, পায়ের ছাপ ছাড়া মসৃণ বালি (তিলাওয়াতের সময়, কোনো কথা নেই)',
        prompt: veo('Fine sand flowing over the crest of a smooth golden dune in the wind, rippled patterns forming and fading on the sand, calm and timeless.', 'a steady soft wind'),
        tint: ['#F2C8A4', '#3E2A22'],
      },
      {
        art: 'dusk-lake',
        sound: 'water',
        look: 'সন্ধ্যার আলোয় শান্ত হ্রদে আস্তে আস্তে ঢেউ, আকাশ পিচ-গোলাপি (তিলাওয়াতের দ্বিতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A calm lake at dusk with slow gentle ripples, the sky soft peach and pink reflected in the water, quiet and thoughtful.', 'very soft lapping water'),
        tint: ['#F4CAB0', '#2E2630'],
      },
      {
        art: 'orange-tree',
        sound: 'leaves',
        look: 'রোদে ঝলমলে গাছের ডালে পাকা ফল, পাতায় হালকা বাতাস (তিলাওয়াতের তৃতীয় অংশ, কোনো কথা নেই)',
        prompt: veo('A tree branch heavy with ripe golden fruit and green leaves glowing in warm sunlight, swaying very gently, a clear sky behind, calm and plentiful.', 'a soft breeze in the leaves'),
        tint: ['#F8D0B0', '#44302A'],
      },
      {
        art: 'golden-meadow',
        sound: 'wind',
        look: 'বিকেলের সোনালি রোদে ফুলে ভরা মাঠ আর পরিষ্কার আকাশ',
        voice: 'বেশি জিনিস জমানো নয়, আল্লাহর দেওয়া নিয়ামতের শুকরিয়া আদায় করি।',
        prompt: veoVoice('A peaceful meadow full of small flowers in warm golden afternoon light, a clear sky and soft hills behind, the grass swaying gently.', 'a gentle breeze', 'বেশি জিনিস জমানো নয়, আল্লাহর দেওয়া নিয়ামতের শুকরিয়া আদায় করি।'),
        tint: ['#F8D8BC', '#4A3424'],
      },
    ],
    sources: [
      'সূরা আত-তাকাসুর ১০২:১ — أَلْهَاكُمُ التَّكَاثُرُ',
      'সূরা আত-তাকাসুর ১০২:২ — حَتَّىٰ زُرْتُمُ الْمَقَابِرَ',
      'সূরা আত-তাকাসুর ১০২:৩ — كَلَّا سَوْفَ تَعْلَمُونَ',
      'সূরা আত-তাকাসুর ১০২:৪ — ثُمَّ كَلَّا سَوْفَ تَعْلَمُونَ',
      'সূরা আত-তাকাসুর ১০২:৫ — كَلَّا لَوْ تَعْلَمُونَ عِلْمَ الْيَقِينِ',
      'সূরা আত-তাকাসুর ১০২:৬ — لَتَرَوُنَّ الْجَحِيمَ',
      'সূরা আত-তাকাসুর ১০২:৭ — ثُمَّ لَتَرَوُنَّهَا عَيْنَ الْيَقِينِ',
      'সূরা আত-তাকাসুর ১০২:৮ — ثُمَّ لَتُسْأَلُنَّ يَوْمَئِذٍ عَنِ النَّعِيمِ',
    ],
    checklist: [
      'শুরুতে বিসমিল্লাহর আরবি ও হরকত ঠিক আছে কি না (সূরার আগে বিসমিল্লাহ পড়া)',
      'আট আয়াতের আরবি ও হরকত মুসহাফের সাথে মিলানো',
      'অনুবাদ: প্রাচুর্যের প্রতিযোগিতা তোমাদের মোহাচ্ছন্ন করে রেখেছে, যতক্ষণ না তোমরা কবরে উপনীত হও। কখনো নয়, শীঘ্রই তোমরা জানতে পারবে। আবার বলি, কখনো নয়, শীঘ্রই তোমরা জানতে পারবে। কখনো নয়, যদি তোমরা নিশ্চিত জ্ঞানে জানতে! তোমরা অবশ্যই জাহান্নাম দেখবে, তারপর তোমরা তা অবশ্যই দেখবে চাক্ষুষ প্রত্যয়ে। তারপর সেদিন তোমাদের অবশ্যই নিয়ামত সম্পর্কে জিজ্ঞাসা করা হবে।',
      '"التَّكَاثُرُ" কে "বেশি বেশি পাওয়ার প্রতিযোগিতা" আর বন্ধনীর "(আল্লাহকে)" ঠিক আছে কি না',
      '"زُرْتُمُ الْمَقَابِرَ" কে "কবরে পৌঁছে যাও" লেখা ঠিক আছে কি না',
      'বাচ্চাদের জন্য শিক্ষা ("বেশি জিনিস জমানো নয়, আল্লাহর দেওয়া নিয়ামতের শুকরিয়া আদায় করি") ঠিক আছে কি না',
      'Gemini-র বাংলা কণ্ঠ একটাই, ছোট ছেলের, আর ঠিক কথাগুলো বলেছে কি না (কণ্ঠে কোনো আরবি নেই)',
      'সূত্র: সূরা আত-তাকাসুর, আয়াত ১–৮',
      'Gemini ভিডিওতে কোনো মানুষ, প্রাণী, পাখি, লেখা বা মিউজিক নেই, আর কবর বা ভয়ের কোনো দৃশ্য নেই',
    ],
    unsure: ['শুরুর বিসমিল্লাহ শায়খ মিশারির সূরা আল-ফাতিহার তিলাওয়াত (১:১) থেকে নেওয়া; এটা এই সূরার আয়াত নয়, তাই এর পাশে আয়াত চিহ্ন নেই', 'সূরায় কবর আর জাহান্নামের কথা আছে; ভিডিওতে কোনো ভয়ের দৃশ্য রাখা হয়নি, শুধু শান্ত প্রকৃতি', 'বন্ধনীর "(আল্লাহকে)" তাফসির থেকে নেওয়া ব্যাখ্যা'],
  }),
];
// every drawn scene belongs to one reel only, so no two reels look alike
const seen = new Map<string, string>();
for (const r of reels) {
  // a reel waiting for Gemini clips only borrows drawn art as a stand-in
  if (r.geminiClips) continue;
  for (const sc of r.scenes) {
    if (seen.has(sc.art)) throw new Error(`Scene "${sc.art}" is used in both ${seen.get(sc.art)} and ${r.id}; give each reel its own scenes.`);
    seen.set(sc.art, r.id);
  }
}

export const reelById = (id: string) => {
  const r = reels.find((x) => x.id === id);
  if (!r) throw new Error(`Unknown reel ${id}`);
  return r;
};
