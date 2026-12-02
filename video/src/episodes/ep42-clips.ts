import clips from './ep42.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP41_CONFIG} from './ep41-clips';

/**
 * Episode 42 "কারো বাড়িতে খেলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep42-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP42_SCENE_COUNT = 7;

export const EP42_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // At Nanu's house: Umayer enjoys her pitha, then Ma suggests a dua for her.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, নানুর পিঠা কী মজা!', from: 0.23, to: 0.47, top: 880},
    {type: 'say', who: 'ammu', text: 'চলো, নানুর জন্য দোয়া করি!', from: 0.55, to: 0.79, top: 880},
  ],
  // Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'কারো বাড়িতে খেলে বলি,', from: 0.15, to: 0.32, top: 730},
    {type: 'say', who: 'ammu', text: 'আল্লাহুম্মা বারিক লাহুম ফিমা রাযাকতাহুম,\nওয়াগফির লাহুম ওয়ারহামহুম।', from: 0.34, to: 0.88, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২০৪২'},
  ],
  // Three parts in turns; the small Bengali-only panel keeps clear of Umayer's cap. An extra sound after 9.6s is cut.
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.5, hideArabic: true, times: [0.099, 0.337, 0.584]},
  ],
  // Soft background music was separated out and dropped (original in assets/scene-originals/ep42). Umayer on the left, Safa on the right; the long dua sits top right as a small Bengali-only panel, clear of Safa's hijab.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.04, to: 0.17},
    {type: 'dua', mode: 'broken', from: 0.2, to: 1, pop: true, align: 'right', scale: 0.45, hideArabic: true, times: [0.228, 0.515, 0.723]},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা বারিক লাহুম ফিমা রাযাকতাহুম,\nওয়াগফির লাহুম ওয়ারহামহুম!', from: 0.15, to: 0.66, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.67, to: 0.78, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep42Clips = clips as Record<string, SceneMedia>;

export const EP42_CONFIG: ClipConfig = {
  number: 42,
  title: 'কারো বাড়িতে খেলে কী বলি?',
  dua: {
    name: 'মেজবানের জন্য দোয়া',
    arabic: 'اللَّهُمَّ بَارِكْ لَهُمْ فِيمَا رَزَقْتَهُمْ وَاغْفِرْ لَهُمْ وَارْحَمْهُمْ',
    parts: ['আল্লাহুম্মা বারিক লাহুম', 'ফিমা রাযাকতাহুম', 'ওয়াগফির লাহুম ওয়ারহামহুম'],
    meaning: 'হে আল্লাহ, তাদের রিজিকে বরকত দাও, তাদের ক্ষমা করো আর তাদের প্রতি দয়া করো',
    source: 'সহিহ মুসলিম ২০৪২',
  },
  previousDua: EP41_CONFIG.dua,
  sceneCount: EP42_SCENE_COUNT,
  clips: ep42Clips,
  overlays: EP42_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 8.6],
    3: [1.2, 9.2],
    4: [0.7, 9.5],
    5: [0.1, 9.7],
    6: [1.2, 9.9],
    7: [3.8, 8.6],
  },
};
