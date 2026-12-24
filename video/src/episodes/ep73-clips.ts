import clips from './ep73.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP72_CONFIG} from './ep72-clips';

/**
 * Episode 73 "কাউকে ভালোবাসলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep73-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP73_SCENE_COUNT = 6;

export const EP73_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riddle in close-up on the veranda at sunset; ৩-২-১ counts down on the right.
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, কাউকে খুব ভালোবাসলে\nতাকে কী বলি?', from: 0.12, to: 0.57, top: 830},
    {type: 'countdown', from: 0.6, to: 0.9, x: 1560, y: 430},
  ],
  // Baba hugs Umayer and teaches it, Safa leaning on her brother. Music during the hug removed (original in assets/scene-originals/ep73).
  3: [
    {type: 'say', who: 'abbu', text: 'কাউকে ভালোবাসলে বলি,\nইন্নী উহিব্বুকা', from: 0.14, to: 0.43, top: 730},
    {type: 'say', who: 'abbu', text: 'ফিল্লাহ।', from: 0.43, to: 0.6, top: 730},
    {type: 'footnote', text: 'আবু দাউদ ৫১২৫'},
  ],
  // Baba says each part, Umayer repeats it. Music at the end removed.
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.11, 0.52]},
  ],
  // Your turn: the long silence before part one is shortened and two-second holds are put after each part; Safa says "আমিও!" and hugs him.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.1, to: 0.22},
    {type: 'repeat', parts: [0.29, 0.63], until: 0.63, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.46, to: 0.625},
    {type: 'turn', from: 0.7, to: 0.853},
    {type: 'say', who: 'safa', text: 'আমিও!', from: 0.857, to: 0.93, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep73Clips = clips as Record<string, SceneMedia>;

export const EP73_CONFIG: ClipConfig = {
  number: 73,
  title: 'কাউকে ভালোবাসলে কী বলি?',
  dua: {
    name: 'কাউকে ভালোবাসলে',
    arabic: 'إِنِّي أُحِبُّكَ فِي اللَّهِ',
    parts: ['ইন্নী উহিব্বুকা', 'ফিল্লাহ'],
    meaning: 'আমি তোমাকে আল্লাহর জন্য ভালোবাসি',
    source: 'আবু দাউদ ৫১২৫',
  },
  previousDua: EP72_CONFIG.dua,
  sceneCount: EP73_SCENE_COUNT,
  clips: ep73Clips,
  overlays: EP73_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.8, 9.3],
    3: [1.0, 7.5],
    4: [0.7, 8.0],
    5: [0.9, 11.0],
    6: [3.8, 8.6],
  },
};
