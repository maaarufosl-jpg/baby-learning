import clips from './ep56.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP55_CONFIG} from './ep55-clips';

/**
 * Episode 56 "ঈমান শক্ত রাখার দোয়া" from Gemini clips (scene numbers follow episodes/ep56-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP56_SCENE_COUNT = 7;

export const EP56_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Morning courtyard garden: the little sapling tied to its bamboo stick stays straight in the wind; Ma links it to keeping iman firm.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, বাতাসেও চারাগাছটা\nসোজা আছে!', from: 0.23, to: 0.58, top: 830},
    {type: 'say', who: 'ammu', text: 'মাশাআল্লাহ! ঈমান শক্ত\nরাখতেও একটা দোয়া বলি।', from: 0.645, to: 0.99, top: 830},
  ],
  // Ma teaches on the mat. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'নবীজি বেশি বেশি বলতেন,\nইয়া মুকাল্লিবাল কুলুব,', from: 0.12, to: 0.53, top: 730},
    {type: 'say', who: 'ammu', text: 'সাব্বিত কালবি\nআলা দীনিক।', from: 0.53, to: 0.82, top: 730},
    {type: 'footnote', text: 'তিরমিজি ২১৪০, ৩৫২২'},
  ],
  // Ma says each part, Umayer repeats it. Background music removed, voices only (original in assets/scene-originals/ep56).
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.39, times: [0.12, 0.54]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Voices only.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.27},
    {type: 'repeat', parts: [0.34, 0.578], until: 1, align: 'right', scale: 0.31},
  ],
  // Umayer waters the sapling and teaches Safa; he skipped "thabbit qalbi", so his full second part from scene 5 is set in, that moment slowed to fit (original in assets/scene-originals/ep56). Safa says Amin.
  6: [
    {type: 'say', who: 'umayer', text: 'ইয়া মুকাল্লিবাল কুলুব,\nসাব্বিত কালবি আলা দীনিক।', from: 0.39, to: 0.785, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.79, to: 0.89, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep56Clips = clips as Record<string, SceneMedia>;

export const EP56_CONFIG: ClipConfig = {
  number: 56,
  title: 'ঈমান শক্ত রাখার দোয়া',
  dua: {
    name: 'ঈমান শক্ত রাখতে',
    arabic: 'يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَى\u00A0دِينِكَ',
    parts: ['ইয়া মুকাল্লিবাল কুলুব', 'সাব্বিত কালবি আলা দীনিক'],
    meaning: 'হে অন্তর পরিবর্তনকারী, আমার অন্তরকে তোমার দ্বীনের উপর অটল রাখো',
    source: 'তিরমিজি ২১৪০, ৩৫২২',
  },
  previousDua: EP55_CONFIG.dua,
  sceneCount: EP56_SCENE_COUNT,
  clips: ep56Clips,
  overlays: EP56_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.4, 10.05],
    3: [0.9, 8.4],
    4: [0.7, 9.9],
    5: [0.8, 9.3],
    6: [2.4, 10.8],
    7: [3.8, 8.6],
  },
};
