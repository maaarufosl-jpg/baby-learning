import clips from './ep62.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP61_CONFIG} from './ep61-clips';

/**
 * Episode 62 "সঠিক পথে চলতে কী বলি?" from Gemini clips (scene numbers follow episodes/ep62-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP62_SCENE_COUNT = 7;

export const EP62_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Morning veranda: Umayer says he wants to always do good; Ma says to ask Allah for guidance.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমি সবসময়\nভালো কাজ করতে চাই!', from: 0.14, to: 0.5, top: 830},
    {type: 'say', who: 'ammu', text: 'তাহলে আল্লাহর কাছে\nসঠিক পথ চাই।', from: 0.56, to: 0.86, top: 830},
  ],
  // Ma teaches on the bench. Her "wa saddidni" had come out in Umayer's voice, so her take from scene 4 is set in (original in assets/scene-originals/ep62).
  3: [
    {type: 'say', who: 'ammu', text: 'সঠিক পথ চাইতে বলি,\nআল্লাহুম্মাহদিনী,', from: 0.25, to: 0.66, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া সাদ্দিদনী।', from: 0.66, to: 0.83, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২৭২৫'},
  ],
  // Ma says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.1, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.148, 0.535]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Music and a hum after the dua removed, voices only (original in assets/scene-originals/ep62).
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.06, to: 0.2},
    {type: 'repeat', parts: [0.33, 0.61], until: 1, align: 'right', scale: 0.37},
  ],
  // Veranda bench: Safa sits beside Umayer, he teaches her; Safa says Amin. A stray sound after it is cut.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মাহদিনী, ওয়া সাদ্দিদনী।', from: 0.38, to: 0.67, top: 880},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.685, to: 0.8, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP62_CONFIG: ClipConfig = {
  number: 62,
  title: 'সঠিক পথে চলতে কী বলি?',
  dua: {
    name: 'সঠিক পথ চাইতে',
    arabic: 'اللَّهُمَّ اهْدِنِي وَسَدِّدْنِي',
    parts: ['আল্লাহুম্মাহদিনী', 'ওয়া সাদ্দিদনী'],
    meaning: 'হে আল্লাহ, আমাকে সঠিক পথ দেখাও, আর আমাকে ঠিক পথে রাখো',
    source: 'সহিহ মুসলিম ২৭২৫',
  },
  previousDua: EP61_CONFIG.dua,
  sceneCount: EP62_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP62_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 8.8],
    3: [2.0, 8.5],
    4: [1.0, 8.8],
    5: [0.4, 7.85],
    6: [2.2, 8.3],
    7: [3.8, 8.6],
  },
};
