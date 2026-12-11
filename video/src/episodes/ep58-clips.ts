import clips from './ep58.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP57_CONFIG} from './ep57-clips';

/**
 * Episode 58 "নতুন জায়গায় গেলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep58-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP58_SCENE_COUNT = 7;

export const EP58_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riverside meadow: the family arrives at a new picnic spot; Ma teaches the new-place dua.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, এই জায়গাটা তো\nএকদম নতুন!', from: 0.26, to: 0.6, top: 830},
    {type: 'say', who: 'ammu', text: 'নতুন জায়গায় এলে\nএকটা দোয়া বলি।', from: 0.68, to: 0.95, top: 830},
  ],
  // Ma teaches on the mat. Her first word started right at the clip's edge, so a short still lead-in was added (original in assets/scene-originals/ep58).
  3: [
    {type: 'say', who: 'ammu', text: 'নতুন জায়গায় এসে বলি, আউযু\nবিকালিমাতিল্লাহিত তাম্মাতি,', from: 0.03, to: 0.6, top: 730},
    {type: 'say', who: 'ammu', text: 'মিন শাররি\nমা খালাক।', from: 0.6, to: 0.9, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২৭০৮'},
  ],
  // Ma says each part, Umayer repeats it. Ma skipped the second part (Umayer said it twice), so her take from scene 3 is set in (original in assets/scene-originals/ep58).
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.39, times: [0.125, 0.635]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Background music removed, voices only.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.12, to: 0.25},
    {type: 'repeat', parts: [0.27, 0.718], until: 1, align: 'right', scale: 0.31},
  ],
  // Picnic mat by the river: Umayer teaches Safa; he skipped the second part, so his take from scene 5 is set in, that moment slowed to fit; music removed (original in assets/scene-originals/ep58). Safa says Amin.
  6: [
    {type: 'say', who: 'umayer', text: 'আউযু বিকালিমাতিল্লাহিত তাম্মাতি,\nমিন শাররি মা খালাক।', from: 0.295, to: 0.73, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.735, to: 0.84, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP58_CONFIG: ClipConfig = {
  number: 58,
  title: 'নতুন জায়গায় গেলে কী বলি?',
  dua: {
    name: 'নতুন জায়গায়',
    arabic: 'أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا\u00A0خَلَقَ',
    parts: ['আউযু বিকালিমাতিল্লাহিত তাম্মাতি', 'মিন শাররি মা খালাক'],
    meaning: 'আমি আল্লাহর পরিপূর্ণ কালিমাগুলোর আশ্রয় চাই, তিনি যা সৃষ্টি করেছেন তার অনিষ্ট থেকে',
    source: 'সহিহ মুসলিম ২৭০৮',
  },
  previousDua: EP57_CONFIG.dua,
  sceneCount: EP58_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP58_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.2, 9.8],
    3: [0.0, 9.2],
    4: [0.8, 10.35],
    5: [0.8, 9.3],
    6: [2.0, 10.2],
    7: [3.8, 8.6],
  },
};
