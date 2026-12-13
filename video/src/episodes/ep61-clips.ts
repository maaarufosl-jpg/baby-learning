import clips from './ep61.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP60_CONFIG} from './ep60-clips';

/**
 * Episode 61 "ভালো কাজ শেষে কী বলি?" from Gemini clips (scene numbers follow episodes/ep61-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP61_SCENE_COUNT = 7;

export const EP61_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Dining room: Umayer finishes filling a fruit basket for the neighbours; Ma offers a dua.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, প্রতিবেশীর ঝুড়ি\nসাজানো শেষ!', from: 0.3, to: 0.66, top: 830},
    {type: 'say', who: 'ammu', text: 'ভালো কাজ শেষে\nএকটা দোয়া বলি।', from: 0.69, to: 0.96, top: 830},
  ],
  // Ma teaches at the table.
  3: [
    {type: 'say', who: 'ammu', text: 'ভালো কাজ শেষে বলি, রাব্বানা\nতাকাব্বাল মিন্না,', from: 0.13, to: 0.6, top: 730},
    {type: 'say', who: 'ammu', text: 'ইন্নাকা আনতাস\nসামীউল আলীম।', from: 0.6, to: 0.9, top: 730},
    {type: 'footnote', text: 'সূরা বাকারা ২:১২৭'},
  ],
  // Ma says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.39, times: [0.124, 0.51]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Background music removed, voices only (original in assets/scene-originals/ep61).
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.1, to: 0.21},
    {type: 'repeat', parts: [0.285, 0.64], until: 1, align: 'right', scale: 0.31},
  ],
  // By the fruit basket: Safa toddles over, Umayer teaches her; Safa says Amin. Her giggles after it are cut.
  6: [
    {type: 'say', who: 'umayer', text: 'রাব্বানা তাকাব্বাল মিন্না,\nইন্নাকা আনতাস সামীউল আলীম।', from: 0.23, to: 0.69, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.71, to: 0.84, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP61_CONFIG: ClipConfig = {
  number: 61,
  title: 'ভালো কাজ শেষে কী বলি?',
  dua: {
    name: 'ভালো কাজ শেষে',
    arabic: 'رَبَّنَا تَقَبَّلْ مِنَّا إِنَّكَ أَنْتَ السَّمِيعُ\u00A0الْعَلِيمُ',
    parts: ['রাব্বানা তাকাব্বাল মিন্না', 'ইন্নাকা আনতাস সামীউল আলীম'],
    meaning: 'হে আমাদের রব, আমাদের কাছ থেকে কবুল করো, নিশ্চয়ই তুমি সব শোনো, সব জানো',
    source: 'সূরা বাকারা ২:১২৭',
  },
  previousDua: EP60_CONFIG.dua,
  sceneCount: EP61_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP61_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.85],
    3: [1.0, 9.2],
    4: [0.8, 9.95],
    5: [0.8, 9.6],
    6: [1.2, 8.55],
    7: [3.8, 8.6],
  },
};
