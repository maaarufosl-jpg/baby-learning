import clips from './ep43.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP42_CONFIG} from './ep42-clips';

/**
 * Episode 43 "সফর থেকে ফিরলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep43-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP43_SCENE_COUNT = 7;

export const EP43_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Back home from Nanu's house; an extra sound at 9.6s is cut.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমরা বাসায় ফিরে এসেছি!', from: 0.29, to: 0.53, top: 880},
    {type: 'say', who: 'ammu', text: 'সফর থেকে ফিরলে\nএকটা দোয়া পড়ি।', from: 0.63, to: 0.89, top: 780},
  ],
  // Sent labelled as scene 2 again, but it is the teaching scene. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'সফর থেকে ফিরলে বলি,', from: 0.1, to: 0.27, top: 730},
    {type: 'say', who: 'ammu', text: 'আয়িবুনা তায়িবুনা,\nআবিদুনা লিরাব্বিনা হামিদুন।', from: 0.29, to: 0.93, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ৩০৮৫, সহিহ মুসলিম ১৩৪২'},
  ],
  // Sent labelled as scene 3, but it is the repeat-after-Ma scene. Two parts in turns.
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.48, times: [0.109, 0.515]},
  ],
  // Umayer on the left, Safa on the right; the panel sits between them.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.23},
    {type: 'repeat', parts: [0.327, 0.554], until: 1, align: 'center', scale: 0.38},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'আয়িবুনা তায়িবুনা,\nআবিদুনা লিরাব্বিনা হামিদুন!', from: 0.15, to: 0.55, top: 830},
    {type: 'say', who: 'safa', text: 'আলহামদুলিল্লাহ!', from: 0.57, to: 0.71, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep43Clips = clips as Record<string, SceneMedia>;

export const EP43_CONFIG: ClipConfig = {
  number: 43,
  title: 'সফর থেকে ফিরলে কী বলি?',
  dua: {
    name: 'সফর থেকে ফেরার দোয়া',
    arabic: 'آيِبُونَ تَائِبُونَ عَابِدُونَ لِرَبِّنَا حَامِدُونَ',
    parts: ['আয়িবুনা তায়িবুনা', 'আবিদুনা লিরাব্বিনা হামিদুন'],
    meaning: 'আমরা ফিরে এসেছি আল্লাহর দিকে ফিরে, তাঁর ইবাদত করে, আমাদের রবের প্রশংসা করে',
    source: 'সহিহ বুখারি ৩০৮৫, সহিহ মুসলিম ১৩৪২',
  },
  previousDua: EP42_CONFIG.dua,
  sceneCount: EP43_SCENE_COUNT,
  clips: ep43Clips,
  overlays: EP43_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.3],
    3: [0.7, 9.6],
    4: [0.8, 10.0],
    5: [1.0, 8.5],
    6: [1.0, 9.9],
    7: [3.8, 8.6],
  },
};
