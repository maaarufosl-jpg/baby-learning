import clips from './ep69.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP68_CONFIG} from './ep68-clips';

/**
 * Episode 69 "একটাই আমের টুকরো" (story episode, no new dua) from Gemini clips (scene numbers follow episodes/ep69-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP69_SCENE_COUNT = 7;

export const EP69_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Story episode. Both children grab the one big mango slice. Wall frames are covered and the frame is cropped a little to leave out a basket of balls (original in assets/scene-originals/ep69).
  2: [
    {type: 'say', who: 'umayer', text: 'এটা আমার!', from: 0.24, to: 0.42, top: 880},
    {type: 'say', who: 'safa', text: 'আমার!', from: 0.43, to: 0.58, top: 880},
  ],
  // Ma's gentle reminder (Bukhari 13, in simple words); giggles after it are muted.
  3: [
    {type: 'say', who: 'ammu', text: 'নিজের জন্য যা ভালো লাগে,\nভাইবোনের জন্যও তাই চাইতে হয়।', from: 0.13, to: 0.56, top: 830},
    {type: 'footnote', text: 'সহিহ বুখারি ১৩'},
  ],
  // Umayer gives Safa the big slice; she thanks him. Giggles at the end are muted.
  4: [
    {type: 'say', who: 'umayer', text: 'সাফা, বড়টা তুমি নাও!', from: 0.13, to: 0.36, top: 880},
    {type: 'say', who: 'safa', text: 'জাযাকাল্লাহ!', from: 0.5, to: 0.67, top: 880},
  ],
  // Ma brings Umayer a big slice too.
  5: [
    {type: 'say', who: 'ammu', text: 'মাশাআল্লাহ উমায়ের! এই নাও,\nতোমার জন্যও একটা বড় টুকরো!', from: 0.14, to: 0.6, top: 830},
  ],
  // Bismillah together, a bite, then Miu pops up and everyone laughs.
  6: [
    {type: 'say', who: 'everyone', text: 'বিসমিল্লাহ!', from: 0.15, to: 0.33, top: 880},
    {type: 'say', who: 'miu', text: 'মিউ!', from: 0.64, to: 0.76, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP69_CONFIG: ClipConfig = {
  number: 69,
  title: 'একটাই আমের টুকরো',
  dua: {
    name: 'কেউ কিছু দিলে',
    arabic: 'جَزَاكَ اللَّهُ خَيْرًا',
    parts: ['জাযাকাল্লাহু', 'খাইরান'],
    meaning: 'আল্লাহ তোমাকে উত্তম প্রতিদান দিন',
    source: 'তিরমিজি ২০৩৫',
  },
  previousDua: EP68_CONFIG.dua,
  sceneCount: EP69_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP69_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.6, 8.6],
    3: [1.0, 7.8],
    4: [1.0, 7.6],
    5: [0.5, 7.6],
    6: [1.0, 9.9],
    7: [3.8, 8.6],
  },
};
