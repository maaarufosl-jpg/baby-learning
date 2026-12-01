import clips from './ep40.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP39_CONFIG} from './ep39-clips';

/**
 * Episode 40 "খুশির খবর পেলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep40-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP40_SCENE_COUNT = 7;

export const EP40_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer jumps for joy and hugs Ma.
  2: [
    {type: 'say', who: 'ammu', text: 'খুশির খবর!\nআজ আমরা নানুবাড়ি যাব!', from: 0.14, to: 0.44, top: 780},
    {type: 'say', who: 'umayer', text: 'ইয়েএ! কী মজা!', from: 0.5, to: 0.76, top: 880},
  ],
  // Bubbles sit higher so the source note below does not touch them; an extra sound at 8.9s is cut.
  3: [
    {type: 'say', who: 'ammu', text: 'খুশির কিছু হলে বলি,', from: 0.13, to: 0.37, top: 730},
    {type: 'say', who: 'ammu', text: 'আলহামদুলিল্লাহিল্লাযি বিনি\'মাতিহি\nতাতিম্মুস সালিহাত।', from: 0.41, to: 0.8, top: 730},
    {type: 'footnote', text: 'ইবনে মাজাহ ৩৮০৩'},
  ],
  // Three parts in turns; the small Bengali-only panel keeps clear of Umayer's cap. Extra sounds after 8.9s are cut.
  4: [
    {type: 'dua', mode: 'broken', from: 0.03, to: 1, pop: true, align: 'right', scale: 0.5, hideArabic: true, times: [0.059, 0.317, 0.545]},
  ],
  // Umayer on the left, Safa on the right; the panel sits between them.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.02, to: 0.17},
    {type: 'repeat', parts: [0.228, 0.495, 0.693], until: 1, align: 'center', scale: 0.37},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'আলহামদুলিল্লাহিল্লাযি বিনি\'মাতিহি\nতাতিম্মুস সালিহাত!', from: 0.32, to: 0.72, top: 830},
    {type: 'say', who: 'safa', text: 'আলহামদুলিল্লাহ!', from: 0.74, to: 0.9, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep40Clips = clips as Record<string, SceneMedia>;

export const EP40_CONFIG: ClipConfig = {
  number: 40,
  title: 'খুশির খবর পেলে কী বলি?',
  dua: {
    name: 'খুশির খবরে দোয়া',
    arabic: 'الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ',
    parts: ['আলহামদুলিল্লাহিল্লাযি', 'বিনি\'মাতিহি', 'তাতিম্মুস সালিহাত'],
    meaning: 'সব প্রশংসা আল্লাহর, যাঁর দয়ায় সব ভালো কাজ পূর্ণ হয়',
    source: 'ইবনে মাজাহ ৩৮০৩',
  },
  previousDua: EP39_CONFIG.dua,
  sceneCount: EP40_SCENE_COUNT,
  clips: ep40Clips,
  overlays: EP40_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.6, 9.4],
    3: [1.0, 8.4],
    4: [0.3, 8.8],
    5: [0, 9.0],
    6: [1.0, 9.9],
    7: [3.8, 8.6],
  },
};
