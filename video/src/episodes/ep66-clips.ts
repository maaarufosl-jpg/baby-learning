import clips from './ep66.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP65_CONFIG} from './ep65-clips';

/**
 * Episode 66 "কাজ কঠিন লাগলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep66-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP66_SCENE_COUNT = 6;

export const EP66_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riddle: Umayer, sandal in hand, asks the viewer, then waits while ৩-২-১ counts down. A wall frame's edge is covered and a hum removed (original in assets/scene-originals/ep66).
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, কোনো কাজ\nকঠিন লাগলে কী বলি?', from: 0.15, to: 0.55, top: 830},
    {type: 'countdown', from: 0.56, to: 0.86, x: 1400, y: 440},
  ],
  // Ma teaches while Umayer struggles with his sandal buckle; Safa listens quietly. A frame corner at the top edge is covered.
  3: [
    {type: 'say', who: 'ammu', text: 'কাজ কঠিন লাগলে বলি,\nআল্লাহুম্মা লা সাহলা', from: 0.18, to: 0.55, top: 730},
    {type: 'say', who: 'ammu', text: 'ইল্লা মা জাআলতাহু\nসাহলা।', from: 0.55, to: 0.8, top: 730},
    {type: 'footnote', text: 'সহিহ ইবনে হিব্বান ৯৭৪'},
  ],
  // Ma says each part, Umayer repeats it; voices only.
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.13, 0.465]},
  ],
  // Your turn: Umayer said "shahla", so his part one from scene 4 is set in; the viewer pauses are slow-motion holds; Safa's Amin closes it.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.03, to: 0.12},
    {type: 'repeat', parts: [0.162, 0.474], until: 0.474, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.321, to: 0.466},
    {type: 'turn', from: 0.707, to: 0.853},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.858, to: 0.94, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP66_CONFIG: ClipConfig = {
  number: 66,
  title: 'কাজ কঠিন লাগলে কী বলি?',
  dua: {
    name: 'কাজ কঠিন লাগলে',
    arabic: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا',
    parts: ['আল্লাহুম্মা লা সাহলা', 'ইল্লা মা জাআলতাহু সাহলা'],
    meaning: 'হে আল্লাহ, তুমি যা সহজ করো তা ছাড়া কিছুই সহজ নয়',
    source: 'সহিহ ইবনে হিব্বান ৯৭৪',
  },
  previousDua: EP65_CONFIG.dua,
  sceneCount: EP66_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP66_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.2, 9.2],
    3: [1.4, 8.1],
    4: [0.9, 8.65],
    5: [0.3, 12.7],
    6: [3.8, 8.6],
  },
};
