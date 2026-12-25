export interface MemoryItem {
  id: string;
  src: string;
  alt: string;
  tag: string;
  date: string;
  caption: string;
  description?: string;
}

export interface LoveNoteItem {
  id: string;
  title: string;
  text: string;
  variant: 'pink' | 'lavender';
  icon: 'smile' | 'heart' | 'sparkles' | 'sun' | 'star';
}

export interface TimelineChapter {
  id: string;
  chapter: string;
  title: string;
  note: string;
  text: string;
  markerIcon: 'heart' | 'sparkles' | 'flower' | 'camera' | 'star';
  memory: MemoryItem;
}

export const IMAGES = {
  heroFloral:
    'https://lh3.googleusercontent.com/aida/ALJJyrBfGb_MXtL0QaNt3VB6UiuLvj6Cwvwmm6ZUcXPvEwTzDxHZvYyeFHWah6Q4kmGH5YFV_jcO_pTMrLkNi_4IjgsRaw2pqw4Ni4x2RdAcyMAlwZIdd6tA00UgIEyipb5Q4hlP2c1b7ijQSEJZtagevR6AK9hN71Glttt3igyrULVWTuL4nOwEsjAh_Tm1-cst03Vb8fAR1d6rn79lpO3D0NRLRRAIXmnINXDDalM8jdY38KGwDPo',
  coffeeMorning:
    'https://lh3.googleusercontent.com/aida/ALJJyrB4ASghO4dF7hhRGPKQzvQikyuqh2SPJOU9wxb9pFe1mEb3v9Gar1wLsDCFY2mkKr94mutAF6lSMOkqytHMZzwqg0thbLvl_7RpeXgr5ECGJlHRVNMN49srx87sGwvEZPLG9vEyYAVy-4N89vP6QPWuClDxEy9rhbfioKU4VGEvoD4b7fIvmAOuxn5FknQkO5ZgU0TfQec7cAFGyp74YuT7Q3GScI8sMhQkg6ewWMfLcpYsbjczIJh4mnMoi-rXAw',
  picnicMeadow:
    'https://lh3.googleusercontent.com/aida/ALJJyrDbA5asT0JkuD6NUMTspGdWkq0XGSTb71xaovXoGDd_5dtRvzVxt5HPaGNrMeSAA16S2mrmq-yBXBOaTbxr9ffAgOWQOQ5sHftaLK-0A8ipTLilFFZdz-dYKFF-UQBkTHgxMjgxV5K4ivQ0PTT9kybPB1KwPKdTWowF3zE9LnAiagGs4GP3GlwkXUog54lrMbiOcmLezSTgwiSO8aCTIV-4fdtTBQsITOttYl7P4T-rXMSceQG4vxTXW5O-OzVI',
  polaroidFlowers:
    'https://lh3.googleusercontent.com/aida/ALJJyrCYa4KnzT5RzgAuUYUHqXdr6xmfUa4U_LJ4FhCNRIjL40dWM_mpQR9fr8uAFYIKw1lCf9ueok740xD15k7_2V4BqBDsa-vuJLDY8v6KWcHwjxNtvGaRdT2ANJUIx_6QZAkO2bVTB4NKTdAkQZiXjWu2SHnyAJFZBS7kiAvNGK8cZaz4PzJIU6LYWWdNsMdVA4NnQYu4Q5tHIcz2PXf7XGpOh8oXjRn9lc0MKceUwho1AkKPYDIUTd3zvYRNM8G42SI',
  cityLights:
    'https://lh3.googleusercontent.com/aida/ALJJyrALdm-k3X6dwq8KbDwLJgipgIKsyL-fE4lWOk2dYRqKzxl_tED_D2ldb7QM9pCUtAP9Hrpbzj5B-iL8bGbQ0r9GHvSSSpbzV-HARIXn1ymFcbMjBZDkMyjcmKkCxJOnof8bX0p7PowJW4O7tiM5dpLHhI0neloJzjZzCUIQyzrT7f2UCUSU13jsQG_UC_jaVJ2ADJ_UdSVZFjb2fpFvM8b2IhvNQnzyjZuLyd6XcRZ1uqqF3HlWVXy0YMUrMw',
  beachSunset:
    'https://lh3.googleusercontent.com/aida/ALJJyrA2_IcMyXJ7K8NO44iTGDues9IwWjLzl7TG8r8H4kuz9Fz2Qe-QA-9V8xmHNHylXsQ0qSwshg-uIXNycYczxVVDo7fHk8OplIOLvgv6rQVTCfPpN1Kr-IiQNM7-EbUJJtfaL6efJ_3mRpH-Feqpkfg2Oj0Wu4LyodQBBsHPUv6eMHhatl6oIFEkn5gz90HNuroKTM9sujAinwcJdZH_FAvXu7dHnPabtXyzTCd9Mbf6QbEswI31WXUsIALc7So',
  mountainView:
    'https://lh3.googleusercontent.com/aida/ALJJyrC0XxfkHf7At_YXlPcNL0luNjxk7zy86EuwoHo89B2ST2_vbTet7UxtxzTbieCqfghMix9VK4_ylTmhd9kgWq8-JkNFCSRPIBpack33Yfk_J2wJQFMJTnaWuW3Bdo-JCMlWSXrK5Oc7b_0JcM7Wi52R8Pmsygcrtp0rEa1fIwlVZmyPMe_aep6YQTmDyRJ9dXvpxf4XRAFJO5Z744HKZkX4J3lLTAIoXdxEXV2YGvcNzEfMQ8b9hYUaGNZjTPRo',
  birthdayCake:
    'https://lh3.googleusercontent.com/aida/ALJJyrCVLLUs7bpsAM6SG0kufx0B09I6dDq0HbYnyBps29lpBg8YpJdACYXBkAUZBj-QjS83OL6dJhQY-5gwqZaRkP10uROupMcno10Q-9I3qR7jhkWmlPUj3w0IJ7sJdqOOCKYJj5mNtHbSgTyrk8Qg-CUn_AfERSkBTQlIPsbmIHtTOvBs4V_8Qj9XuCMncmo2asZKvJ50mxl3kDQ5KEd9tCnur-lPsC6xMSe7IOvlDMq3uXcEWdnCcA',
};

export const NOTEBOOK_MEMORIES: MemoryItem[] = [
  {
    id: 'sunday-lattes',
    src: '/images/snapshot-1.jpg',
    alt: 'Seang Mouyly in a pink lace top',
    tag: 'Phnom Penh ',
    date: 'November 2026',
    caption: 'sunday drink tea',
  },
  {
    id: 'wildflowers',
    src: '/images/snapshot-2.jpg',
    alt: 'Seang Mouyly sitting in a cozy outdoor cafe',
    tag: 'Siem Reap in Cafe Kanmu',
    date: 'February 2026',
    caption: 'I want to go to the cafe with you again',
  },
  {
    id: 'matcha-date',
    src: '/images/snapshot-3.jpg',
    alt: 'Seang Mouyly enjoying iced matcha at a wooden cafe counter',
    tag: 'Sweet Moments',
    date: 'February 2025',
    caption: 'Iced matcha & your sweetest smile',
  },
  {
    id: 'ocean-breeze',
    src: '/images/snapshot-4.jpg',
    alt: 'Seang Mouyly by the clear blue sea',
    tag: 'Ocean Breeze',
    date: 'March 2026',
    caption: 'Sunshine, sea breeze & endless laughter',
  },
];

export const CAMERA_LENS_MEMORY: MemoryItem = {
  id: 'camera-lens-keepsake',
  src: '/images/camera-lens.jpg',
  alt: 'Mirror selfie together',
  tag: 'Keepsakes',
  date: 'Autumn 2025',
  caption: 'Little notes saved between book pages',
};

export const CAMERA_COLLAGE_MEMORIES: MemoryItem[] = [
  {
    id: 'evening-walk',
    src: '/images/collage-1.jpg',
    alt: 'Couple selfie at ancient stone temple',
    tag: 'Evening Walk',
    date: 'July 2025',
    caption: 'Getting lost under warm street lights',
  },
  {
    id: 'by-the-sea',
    src: '/images/collage-2.jpg',
    alt: 'Couple selfie under green trees',
    tag: 'By The Sea',
    date: 'August 2025',
    caption: 'Chasing pastel light along the shore',
  },
  {
    id: 'keepsakes-card',
    src: '/images/collage-3.jpg',
    alt: 'Couple selfie wearing helmets on a sunny lawn',
    tag: 'Keepsakes',
    date: 'Autumn 2025',
    caption: 'Little notes saved between book pages',
    description: 'Every pressed flower and tiny note still tucked safely away.',
  },
  {
    id: 'weekend-escape',
    src: '/images/collage-4.jpg',
    alt: 'Selfie booth photo strip together',
    tag: 'Weekend Escape',
    date: 'Winter 2025',
    caption: 'Waking up above the clouds together',
    description: 'Crisp mountain air, warm blankets, and sunrise over quiet peaks.',
  },
];

export const LOVE_NOTES: LoveNoteItem[] = [
  {
    id: 'smile',
    title: 'Your beautiful smile',
    text: 'The way your eyes light up the whole room and turn even my quietest days into something warm and unforgettable.',
    variant: 'pink',
    icon: 'smile',
  },
  {
    id: 'kindness',
    title: 'Your kindness',
    text: 'How gently and thoughtfully you care for the people around you, making everyone feel safe and truly seen.',
    variant: 'lavender',
    icon: 'heart',
  },
  {
    id: 'personality',
    title: 'Your personality',
    text: 'Your playful humor, your softness, and the authentic spark that makes being with you feel effortless.',
    variant: 'pink',
    icon: 'sparkles',
  },
  {
    id: 'happy',
    title: 'The way you make me happy',
    text: 'Just hearing your voice or holding your hand brings a calm, steady joy I never knew I was missing.',
    variant: 'lavender',
    icon: 'sun',
  },
  {
    id: 'habits',
    title: 'Your little habits',
    text: 'All the tiny, adorable things you do without even realizing—every little detail that makes you, you.',
    variant: 'pink',
    icon: 'star',
  },
];

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'chapter-1',
    chapter: 'Chapter 01',
    title: 'The day we met',
    note: 'A moment that quietly changed everything ♡',
    text: 'I still remember how naturally everything felt from the very first moment—like finding a favorite song I never wanted to stop playing.',
    markerIcon: 'heart',
    memory: {
      id: 'timeline-1',
      src: '/images/chapter-1.jpg',
      alt: 'Selfie booth photo strip together',
      tag: 'Chapter 01',
      date: 'Beginning',
      caption: 'The day we met',
    },
  },
  {
    id: 'chapter-2',
    chapter: 'Chapter 02',
    title: 'Our first conversation',
    note: 'Hours felt like minutes talking with you',
    text: 'Our love started from a simple reply to your story on your birthday—one message turned into endless conversations, and I have been falling for you ever since.',
    markerIcon: 'sparkles',
    memory: {
      id: 'timeline-2',
      src: '/images/chapter-2.jpg',
      alt: 'Our first conversation starting from a birthday story reply',
      tag: 'Chapter 02',
      date: 'First Talks',
      caption: 'Our first conversation',
    },
  },
  {
    id: 'chapter-3',
    chapter: 'Chapter 03',
    title: 'Our special moments',
    note: 'Little adventures tucked in my heart',
    text: 'From spontaneous walks to quiet afternoons side by side, every ordinary day turns into something magical with you.',
    markerIcon: 'flower',
    memory: {
      id: 'timeline-3',
      src: '/images/chapter-3.jpg',
      alt: 'Couple in traditional Khmer outfits at Angkor',
      tag: 'Chapter 03',
      date: 'Special Days',
      caption: 'Our special moments',
    },
  },
  {
    id: 'chapter-4',
    chapter: 'Chapter 04',
    title: 'Our favorite memories',
    note: 'Warm lights, late laughs & endless smiles',
    text: 'Every photograph in this memory book reminds me how lucky I am to collect these moments with you.',
    markerIcon: 'camera',
    memory: {
      id: 'timeline-4',
      src: '/images/chapter-4.jpg',
      alt: 'Mirror selfie with friends',
      tag: 'Chapter 04',
      date: 'Favorites',
      caption: 'Our favorite memories',
    },
  },
  {
    id: 'chapter-5',
    chapter: 'Chapter 05',
    title: 'Our journey together',
    note: 'Here’s to every tomorrow, Seang Mouyly ♡',
    text: 'No matter where life takes us next, my favorite place will always be right beside you.',
    markerIcon: 'star',
    memory: {
      id: 'timeline-5',
      src: '/images/chapter-5.jpg',
      alt: 'Elevator mirror selfie together',
      tag: 'Chapter 05',
      date: 'Always',
      caption: 'Our journey together',
    },
  },
];

export const ALL_LIGHTBOX_MEMORIES: MemoryItem[] = [
  ...NOTEBOOK_MEMORIES,
  CAMERA_LENS_MEMORY,
  ...CAMERA_COLLAGE_MEMORIES,
  ...TIMELINE_CHAPTERS.map((ch) => ch.memory),
];

export const DEFAULT_LETTER_DATA = {
  middleParagraph:
    'I admire your gentle heart, the way your laugh turns every simple moment into gold, and how effortlessly you make life feel like home. Every memory we have made is my favorite treasure.',
  signatureName: 'Yours Always ♡',
};
