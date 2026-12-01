import clips from './ep39.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP38_CONFIG} from './ep38-clips';

/**
 * Episode 39 "কেউ হাসলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep39-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP39_SCENE_COUNT = 7;

export const EP39_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // A bubble pops on Umayer's nose and he laughs, then Ma speaks.
  2: [
    {type: 'say', who: 'ammu', text: 'আদহাকাল্লাহু সিন্নাকা!', from: 0.52, to: 0.72, top: 880},
    {type: 'say', who: 'umayer', text: 'মা, এটা কী বললে?', from: 0.75, to: 0.95, top: 880},
  ],
  // Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'কেউ হাসলে বলি,\nআদহাকাল্লাহু সিন্নাকা।', from: 0.13, to: 0.48, top: 730},
    {type: 'say', who: 'ammu', text: 'মানে, আল্লাহ তোমাকে\nসবসময় হাসিখুশি রাখুন!', from: 0.5, to: 0.82, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ৩২৯৪'},
  ],
  // Two parts in turns, a happy laugh, then both say it together.
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 0.78, pop: true, align: 'right', scale: 0.48, times: [0.099, 0.347]},
    {type: 'dua', mode: 'full', from: 0.78, showMeaning: true, pop: false, align: 'right', scale: 0.48},
  ],
  // Extra sounds after 8.7s are cut.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.24},
    {type: 'repeat', parts: [0.386, 0.653], until: 1, align: 'right'},
  ],
  // A bubble pops on Safa's cheek and she giggles before Umayer speaks; both laugh at the end.
  6: [
    {type: 'say', who: 'umayer', text: 'সাফা, আদহাকাল্লাহু সিন্নাকি!', from: 0.49, to: 0.64, top: 880},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.65, to: 0.78, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep39Clips = clips as Record<string, SceneMedia>;

export const EP39_CONFIG: ClipConfig = {
  number: 39,
  title: 'কেউ হাসলে কী বলি?',
  dua: {
    name: 'কেউ হাসলে দোয়া',
    arabic: 'أَضْحَكَ اللَّهُ سِنَّكَ',
    parts: ['আদহাকাল্লাহু', 'সিন্নাকা'],
    meaning: 'আল্লাহ তোমাকে সবসময় হাসিখুশি রাখুন (মেয়েকে বললে: সিন্নাকি)',
    source: 'সহিহ বুখারি ৩২৯৪',
  },
  previousDua: EP38_CONFIG.dua,
  sceneCount: EP39_SCENE_COUNT,
  clips: ep39Clips,
  overlays: EP39_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.6],
    3: [1.0, 8.6],
    4: [0.7, 9.9],
    5: [0.9, 8.3],
    6: [0.8, 10.0],
    7: [3.8, 8.6],
  },
};
