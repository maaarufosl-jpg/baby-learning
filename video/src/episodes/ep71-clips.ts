import clips from './ep71.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP70_CONFIG} from './ep70-clips';

/**
 * Episode 71 "ভালো নামাজি হতে আল্লাহর কাছে কী চাই?" from Gemini clips (scene numbers follow episodes/ep71-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP71_SCENE_COUNT = 6;

export const EP71_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riddle in close-up in the prayer corner; ৩-২-১ counts down on the right.
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, ভালো নামাজি হতে\nআল্লাহর কাছে কী চাই?', from: 0.1, to: 0.5, top: 830},
    {type: 'countdown', from: 0.53, to: 0.84, x: 1560, y: 430},
  ],
  // Ma teaches on the prayer mats with Umayer and Safa beside her.
  3: [
    {type: 'say', who: 'ammu', text: 'ভালো নামাজি হতে বলি,\nরাব্বিজআলনী', from: 0.24, to: 0.54, top: 730},
    {type: 'say', who: 'ammu', text: 'মুকীমাস সালাহ।', from: 0.54, to: 0.77, top: 730},
    {type: 'footnote', text: 'সূরা ইবরাহিম ১৪:৪০'},
  ],
  // Ma says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.12, 0.59]},
  ],
  // Your turn, with two-second holds after each part; Umayer's part one is taken from scene 4 (the ع was missing) and a hum removed (original in assets/scene-originals/ep71). Safa's Amin closes it.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.03, to: 0.15},
    {type: 'repeat', parts: [0.175, 0.49], until: 0.49, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.315, to: 0.485},
    {type: 'turn', from: 0.65, to: 0.84},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.845, to: 0.93, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep71Clips = clips as Record<string, SceneMedia>;

export const EP71_CONFIG: ClipConfig = {
  number: 71,
  title: 'ভালো নামাজি হতে আল্লাহর কাছে কী চাই?',
  dua: {
    name: 'ভালো নামাজি হতে',
    arabic: 'رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ',
    parts: ['রাব্বিজআলনী', 'মুকীমাস সালাহ'],
    meaning: 'হে আমার রব, আমাকে নামাজ কায়েমকারী বানাও',
    source: 'সূরা ইবরাহিম ১৪:৪০',
  },
  previousDua: EP70_CONFIG.dua,
  sceneCount: EP71_SCENE_COUNT,
  clips: ep71Clips,
  overlays: EP71_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.8, 8.8],
    3: [2.0, 8.6],
    4: [0.8, 10.0],
    5: [0.1, 9.8],
    6: [3.8, 8.6],
  },
};
