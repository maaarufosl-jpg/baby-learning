import clips from './ep64.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP63_CONFIG} from './ep63-clips';

/**
 * Episode 64 "নতুন ফল দেখলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep64-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP64_SCENE_COUNT = 7;

export const EP64_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Living room: Baba (first episode with him) brings the season's first mangoes. The first 2.5s, with a dark band at the top, are cut.
  2: [
    {type: 'say', who: 'umayer', text: 'বাবা, এ বছরের\nপ্রথম আম!', from: 0.27, to: 0.55, top: 830},
    {type: 'say', who: 'abbu', text: 'নতুন ফল দেখলে\nএকটা দোয়া বলি।', from: 0.58, to: 0.87, top: 830},
  ],
  // Baba teaches. A framed picture on the wall is covered with plain wall (original in assets/scene-originals/ep64).
  3: [
    {type: 'say', who: 'abbu', text: 'নতুন ফল দেখলে বলি,\nআল্লাহুম্মা বারিক লানা', from: 0.15, to: 0.63, top: 730},
    {type: 'say', who: 'abbu', text: 'ফী সামারিনা।', from: 0.63, to: 0.83, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ১৩৭৩'},
  ],
  // Baba says each part, Umayer repeats it. Music under the sparkles removed, voices only (original in assets/scene-originals/ep64).
  4: [
    {type: 'dua', mode: 'broken', from: 0.06, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.11, 0.5]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Music and an extra sound after the dua removed, voices only.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.13, to: 0.24},
    {type: 'repeat', parts: [0.285, 0.635], until: 1, align: 'right', scale: 0.37},
  ],
  // Umayer teaches Safa, she says Amin, then he gives her the first mango, as the Prophet gave the first fruit to the youngest child.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা বারিক লানা ফী সামারিনা।', from: 0.3, to: 0.645, top: 880},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.655, to: 0.76, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP64_CONFIG: ClipConfig = {
  number: 64,
  title: 'নতুন ফল দেখলে কী বলি?',
  dua: {
    name: 'নতুন ফল দেখলে',
    arabic: 'اللَّهُمَّ بَارِكْ لَنَا فِي ثَمَرِنَا',
    parts: ['আল্লাহুম্মা বারিক লানা', 'ফী সামারিনা'],
    meaning: 'হে আল্লাহ, আমাদের ফলে বরকত দাও',
    source: 'সহিহ মুসলিম ১৩৭৩',
  },
  previousDua: EP63_CONFIG.dua,
  sceneCount: EP64_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP64_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [2.5, 9.0],
    3: [1.2, 8.6],
    4: [0.7, 7.9],
    5: [0.9, 7.75],
    6: [1.8, 9.6],
    7: [3.8, 8.6],
  },
};
