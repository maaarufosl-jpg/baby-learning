import clips from './ep53.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP52_CONFIG} from './ep52-clips';

/**
 * Episode 53 "নবীজির প্রিয় দোয়া" from Gemini clips (scene numbers follow episodes/ep53-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP53_SCENE_COUNT = 7;

export const EP53_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Morning veranda: Ma waters a plant, Umayer comes and asks.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, নবীজি সবচেয়ে বেশি\nকোন দোয়া করতেন?', from: 0.21, to: 0.56, top: 830},
    {type: 'say', who: 'ammu', text: 'খুব সুন্দর একটা দোয়া।\nচলো শিখি!', from: 0.57, to: 0.91, top: 830},
  ],
  // Ma teaches with raised hands. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'নবীজি বলতেন,\nরাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ,', from: 0.01, to: 0.47, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া ফিল আখিরাতি হাসানাহ,\nওয়া কিনা আযাবান নার।', from: 0.47, to: 0.94, top: 730},
    {type: 'footnote', text: 'সূরা বাকারা ২:২০১'},
  ],
  // The clip came out as one shared, out-of-order recitation; its sound is rebuilt from Ma's parts (scene 3) and Umayer's (scene 5) in teach-and-repeat order, the middle slowed to fit (original in assets/scene-originals/ep53).
  4: [
    {type: 'dua', mode: 'broken', from: 0.02, to: 1, pop: true, align: 'right', scale: 0.45, times: [0.042, 0.425, 0.655]},
  ],
  // Umayer left, Safa smiling right; small panel top right, clear of Umayer's cap.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.02, to: 0.13},
    {type: 'repeat', parts: [0.163, 0.53, 0.748], until: 1, align: 'right', scale: 0.31},
  ],
  // Umayer skipped the middle part; his full take from scene 5 is set in, that moment slowed to fit (original in assets/scene-originals/ep53). Safa says Ameen.
  6: [
    {type: 'say', who: 'umayer', text: 'রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ, ওয়া ফিল\nআখিরাতি হাসানাহ, ওয়া কিনা আযাবান নার।', from: 0.25, to: 0.82, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.84, to: 0.95, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep53Clips = clips as Record<string, SceneMedia>;

export const EP53_CONFIG: ClipConfig = {
  number: 53,
  title: 'নবীজির প্রিয় দোয়া',
  dua: {
    name: 'নবীজির প্রিয় দোয়া',
    arabic: 'رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ',
    parts: ['রাব্বানা আতিনা ফিদ্দুনিয়া হাসানাহ', 'ওয়া ফিল আখিরাতি হাসানাহ', 'ওয়া কিনা আযাবান নার'],
    meaning: 'হে আমাদের রব, আমাদের দুনিয়াতে ভালো দাও, আখিরাতেও ভালো দাও, আর আগুনের শাস্তি থেকে বাঁচাও',
    source: 'সূরা বাকারা ২:২০১; সহিহ বুখারি ৬৩৮৯',
  },
  previousDua: EP52_CONFIG.dua,
  sceneCount: EP53_SCENE_COUNT,
  clips: ep53Clips,
  overlays: EP53_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.2, 9.2],
    3: [0.0, 9.7],
    4: [0.2, 14.6],
    5: [0.1, 9.7],
    6: [1.5, 11.5],
    7: [3.8, 8.6],
  },
};
