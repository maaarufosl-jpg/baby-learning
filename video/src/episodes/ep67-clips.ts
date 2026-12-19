import clips from './ep67.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP66_CONFIG} from './ep66-clips';

/**
 * Episode 67 "নতুন কিছু শেখার পর কী বলি?" from Gemini clips (scene numbers follow episodes/ep67-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP67_SCENE_COUNT = 6;

export const EP67_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riddle in close-up: Umayer leans right up to the camera and asks, then waits while ৩-২-১ counts down on the right. A stray hum after the question is muted.
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, নতুন কিছু\nশেখার পর কী বলি?', from: 0.12, to: 0.5, top: 830},
    {type: 'countdown', from: 0.6, to: 0.9, x: 1560, y: 430},
  ],
  // Baba teaches beside the seedling the children just planted; Safa listens quietly.
  3: [
    {type: 'say', who: 'abbu', text: 'নতুন কিছু শিখলে বলি,\nআল্লাহুম্মানফা\'নী', from: 0.22, to: 0.585, top: 730},
    {type: 'say', who: 'abbu', text: 'বিমা আল্লামতানী।', from: 0.585, to: 0.8, top: 730},
    {type: 'footnote', text: 'ইবনে মাজাহ ২৫১'},
  ],
  // Baba says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.129, 0.535]},
  ],
  // Your turn: the first pause was short, so it is stretched with a slow-motion hold; voices only. Safa's Amin closes it.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.02, to: 0.15},
    {type: 'repeat', parts: [0.174, 0.536], until: 0.536, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.357, to: 0.531},
    {type: 'turn', from: 0.719, to: 0.875},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.88, to: 0.97, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP67_CONFIG: ClipConfig = {
  number: 67,
  title: 'নতুন কিছু শেখার পর কী বলি?',
  dua: {
    name: 'শেখার পর',
    arabic: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي',
    parts: ['আল্লাহুম্মানফা\'নী', 'বিমা আল্লামতানী'],
    meaning: 'হে আল্লাহ, তুমি আমাকে যা শিখিয়েছ তা দিয়ে আমার উপকার করো',
    source: 'ইবনে মাজাহ ২৫১; তিরমিজি ৩৫৯৯',
  },
  previousDua: EP66_CONFIG.dua,
  sceneCount: EP67_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP67_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.9, 9.3],
    3: [1.8, 8.2],
    4: [0.9, 9.5],
    5: [0.1, 11.1],
    6: [3.8, 8.6],
  },
};
