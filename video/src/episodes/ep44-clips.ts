import clips from './ep44.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP43_CONFIG} from './ep43-clips';

/**
 * Episode 44 "বৃষ্টি থামলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep44-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP44_SCENE_COUNT = 7;

export const EP44_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer spots the rainbow and calls Ma; she answers.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, দেখো!\nবৃষ্টি থেমে গেছে, রংধনু!', from: 0.11, to: 0.5, top: 780},
    {type: 'say', who: 'ammu', text: 'বৃষ্টি আল্লাহর রহমত।\nচলো, একটা দোয়া বলি!', from: 0.57, to: 0.95, top: 780},
  ],
  // Bubbles sit higher so the source note below does not touch them; an extra sound at 9.0s is cut.
  3: [
    {type: 'say', who: 'ammu', text: 'বৃষ্টির পর বলি,', from: 0.13, to: 0.27, top: 730},
    {type: 'say', who: 'ammu', text: 'মুতিরনা বিফাদলিল্লাহি\nওয়া রাহমাতিহ।', from: 0.28, to: 0.7, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ৮৪৬, সহিহ মুসলিম ৭১'},
  ],
  // Three parts in turns; an extra sound at 9.0s is cut.
  4: [
    {type: 'dua', mode: 'broken', from: 0.03, to: 1, pop: true, align: 'right', scale: 0.5, times: [0.05, 0.277, 0.574]},
  ],
  // Umayer on the left, Safa on the right; the small panel sits top right, clear of Umayer's cap.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.1, to: 0.23},
    {type: 'repeat', parts: [0.337, 0.554, 0.802], until: 1, align: 'right', scale: 0.4},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'মুতিরনা বিফাদলিল্লাহি\nওয়া রাহমাতিহ!', from: 0.15, to: 0.48, top: 830},
    {type: 'say', who: 'safa', text: 'রংধনু!', from: 0.51, to: 0.64, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep44Clips = clips as Record<string, SceneMedia>;

export const EP44_CONFIG: ClipConfig = {
  number: 44,
  title: 'বৃষ্টি থামলে কী বলি?',
  dua: {
    name: 'বৃষ্টির পরের দোয়া',
    arabic: 'مُطِرْنَا بِفَضْلِ اللَّهِ وَرَحْمَتِهِ',
    parts: ['মুতিরনা', 'বিফাদলিল্লাহি', 'ওয়া রাহমাতিহ'],
    meaning: 'আল্লাহর দয়া আর রহমতে আমাদের বৃষ্টি হয়েছে',
    source: 'সহিহ বুখারি ৮৪৬, সহিহ মুসলিম ৭১',
  },
  previousDua: EP43_CONFIG.dua,
  sceneCount: EP44_SCENE_COUNT,
  clips: ep44Clips,
  overlays: EP44_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.6],
    3: [1.0, 8.4],
    4: [0.3, 8.6],
    5: [0.9, 9.3],
    6: [1.0, 9.9],
    7: [3.8, 8.6],
  },
};
