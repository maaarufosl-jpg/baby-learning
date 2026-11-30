import clips from './ep38.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP37_CONFIG} from './ep37-clips';

/**
 * Episode 38 "ব্যথা পেলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep38-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP38_SCENE_COUNT = 9;

export const EP38_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer trips on a cushion first; an extra sound after 9.7s is cut.
  2: [
    {type: 'say', who: 'umayer', text: 'উফ, মা, ব্যথা!', from: 0.41, to: 0.63, top: 880},
    {type: 'say', who: 'ammu', text: 'আসো সোনা,\nব্যথার জায়গায় হাত রাখো।', from: 0.72, to: 0.94, top: 780},
  ],
  // The bubble sits higher so the source note below does not touch it.
  3: [
    {type: 'say', who: 'ammu', text: 'ব্যথার জায়গায় হাত রেখে\nপ্রথমে তিনবার বলি, বিসমিল্লাহ।', from: 0.17, to: 0.7, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২২০২'},
  ],
  // Ma and Umayer say it three times in turns; extra sounds after 8.3s are cut.
  4: [
    {type: 'dua', mode: 'broken', from: 0.11, to: 1, pop: true, align: 'right', scale: 0.45, times: [0.139, 0.347, 0.564]},
  ],
  // Ma teaches the second dua; a sound after 8.6s is cut.
  5: [
    {type: 'say', who: 'ammu', text: 'তারপর সাতবার বলি,', from: 0.11, to: 0.31, top: 880},
    {type: 'say', who: 'ammu', text: 'আউযু বিল্লাহি ওয়া কুদরাতিহি,\nমিন শাররি মা আজিদু, ওয়া উহাযির।', from: 0.32, to: 0.81, top: 780},
  ],
  // The second dua in three parts; Ma speaks from the first moment, so nothing is cut. The small Bengali-only panel keeps clear of Ma's face.
  6: [
    {type: 'dua', mode: 'broken', second: true, from: 0, to: 1, pop: true, align: 'right', scale: 0.5, hideArabic: true, times: [0.01, 0.366, 0.713]},
  ],
  // Gemini added soft music here; the voice was separated out and the music dropped (original in assets/scene-originals/ep38).
  7: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.02, to: 0.18},
    {type: 'repeat', second: true, parts: [0.218, 0.545, 0.802], until: 1, align: 'right'},
  ],
  8: [
    {type: 'say', who: 'umayer', text: 'সাফা, বলো, বিসমিল্লাহ!', from: 0.31, to: 0.53, top: 880},
    {type: 'say', who: 'safa', text: 'বিসমিল্লাহ!', from: 0.54, to: 0.69, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  9: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38, second: true},
  ],
};

export const ep38Clips = clips as Record<string, SceneMedia>;

export const EP38_CONFIG: ClipConfig = {
  number: 38,
  title: 'ব্যথা পেলে কী বলি?',
  dua: {
    name: 'ব্যথা পেলে দোয়া',
    arabic: 'بِسْمِ اللَّهِ',
    parts: ['বিসমিল্লাহ', 'বিসমিল্লাহ', 'বিসমিল্লাহ'],
    meaning: 'আল্লাহর নামে (ব্যথার জায়গায় হাত রেখে তিনবার)',
    source: 'সহিহ মুসলিম ২২০২',
  },
  dua2: {
    name: 'ব্যথা পেলে দোয়া',
    arabic: 'أَعُوذُ بِاللَّهِ وَقُدْرَتِهِ مِنْ شَرِّ مَا أَجِدُ وَأُحَاذِرُ',
    parts: ['আউযু বিল্লাহি ওয়া কুদরাতিহি', 'মিন শাররি মা আজিদু', 'ওয়া উহাযির'],
    meaning: 'আমি যে কষ্ট পাচ্ছি আর যার ভয় করছি, তার খারাপ থেকে আল্লাহর কাছে ও তাঁর ক্ষমতার কাছে আশ্রয় চাই (সাতবার)',
    source: 'সহিহ মুসলিম ২২০২',
  },
  previousDua: EP37_CONFIG.dua,
  sceneCount: EP38_SCENE_COUNT,
  clips: ep38Clips,
  overlays: EP38_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 9: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.5, 9.5],
    3: [1.4, 7.2],
    4: [1.1, 8.1],
    5: [0.9, 8.3],
    6: [0, 10.0],
    7: [0, 9.6],
    8: [0.3, 9.6],
    9: [3.8, 8.6],
  },
};
