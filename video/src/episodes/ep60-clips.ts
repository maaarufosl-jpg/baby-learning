import clips from './ep60.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP59_CONFIG} from './ep59-clips';

/**
 * Episode 60 "অনেক বৃষ্টি হলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep60-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP60_SCENE_COUNT = 7;

export const EP60_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Rainy living room: Umayer watches the heavy rain from the window seat; Ma offers a dua.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, বৃষ্টি তো\nথামছেই না!', from: 0.2, to: 0.55, top: 830},
    {type: 'say', who: 'ammu', text: 'অনেক বৃষ্টি হলে\nএকটা দোয়া বলি।', from: 0.59, to: 0.88, top: 830},
  ],
  // Ma teaches on the window seat. Her first word started right at the clip's edge, so a short still lead-in was added (original in assets/scene-originals/ep60).
  3: [
    {type: 'say', who: 'ammu', text: 'অনেক বৃষ্টি হলে বলি,\nআল্লাহুম্মা হাওয়ালাইনা,', from: 0.04, to: 0.58, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া লা আলাইনা।', from: 0.58, to: 0.77, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ১০১৪'},
  ],
  // Ma says each part, Umayer repeats it. He said "halayna", so his part one from scene 5 is set in, that moment slowed to fit (original in assets/scene-originals/ep60).
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.39, times: [0.12, 0.518]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Voices only; a stray sound after the dua is muted (original in assets/scene-originals/ep60).
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.12, to: 0.23},
    {type: 'repeat', parts: [0.34, 0.615], until: 1, align: 'right', scale: 0.31},
  ],
  // Window seat: Safa climbs up beside Umayer, he teaches her; Safa says Amin.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা হাওয়ালাইনা,\nওয়া লা আলাইনা।', from: 0.4, to: 0.75, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.755, to: 0.86, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP60_CONFIG: ClipConfig = {
  number: 60,
  title: 'অনেক বৃষ্টি হলে কী বলি?',
  dua: {
    name: 'অনেক বৃষ্টি হলে',
    arabic: 'اللَّهُمَّ حَوَالَيْنَا وَلَا\u00A0عَلَيْنَا',
    parts: ['আল্লাহুম্মা হাওয়ালাইনা', 'ওয়া লা আলাইনা'],
    meaning: 'হে আল্লাহ, আমাদের আশেপাশে বৃষ্টি দাও, আমাদের উপরে নয়',
    source: 'সহিহ বুখারি ১০১৪; মুসলিম ৮৯৭',
  },
  previousDua: EP59_CONFIG.dua,
  sceneCount: EP60_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP60_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.8, 9.1],
    3: [0.2, 8.2],
    4: [0.9, 9.2],
    5: [0.8, 7.9],
    6: [1.8, 9.0],
    7: [3.8, 8.6],
  },
};
