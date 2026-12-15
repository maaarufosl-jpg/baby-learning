import clips from './ep63.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP62_CONFIG} from './ep62-clips';

/**
 * Episode 63 "অপেক্ষা করতে কষ্ট হলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep63-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP63_SCENE_COUNT = 7;

export const EP63_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Kitchen: Umayer can't wait for the hot rice pudding to cool; Ma offers a dua. His first word started at the clip's edge, so a short still lead-in was added (original in assets/scene-originals/ep63).
  2: [
    {type: 'say', who: 'umayer', text: 'মা, পায়েস কখন ঠান্ডা হবে?\nআর অপেক্ষা করতে পারছি না!', from: 0.05, to: 0.43, top: 830},
    {type: 'say', who: 'ammu', text: 'অপেক্ষা করতে কষ্ট হলে\nএকটা দোয়া বলি।', from: 0.45, to: 0.8, top: 830},
  ],
  // Ma teaches at the table; Umayer's "hmm" after it is cut.
  3: [
    {type: 'say', who: 'ammu', text: 'ধৈর্য চাইতে বলি,\nরাব্বানা আফরিগ', from: 0.12, to: 0.48, top: 730},
    {type: 'say', who: 'ammu', text: 'আলাইনা সাবরা।', from: 0.48, to: 0.7, top: 730},
    {type: 'footnote', text: 'সূরা বাকারা ২:২৫০'},
  ],
  // Ma says each part, Umayer repeats it. The first take showed two Umayers; in the retake both said other words, so the first take's correct
  // voices are laid on the retake's picture, one turn each (originals in assets/scene-originals/ep63).
  4: [
    {type: 'dua', mode: 'broken', from: 0.1, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.178, 0.545]},
  ],
  // Umayer left, Safa smiling right; small panel top right. Music and a giggle after the dua removed, voices only (original in assets/scene-originals/ep63).
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.12, to: 0.24},
    {type: 'repeat', parts: [0.375, 0.635], until: 1, align: 'right', scale: 0.37},
  ],
  // Kitchen table: Safa sits beside Umayer, he teaches her; Safa says Amin. A stray sound after it is cut.
  6: [
    {type: 'say', who: 'umayer', text: 'রাব্বানা আফরিগ আলাইনা সাবরা।', from: 0.33, to: 0.665, top: 880},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.675, to: 0.79, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP63_CONFIG: ClipConfig = {
  number: 63,
  title: 'অপেক্ষা করতে কষ্ট হলে কী বলি?',
  dua: {
    name: 'ধৈর্য চাইতে',
    arabic: 'رَبَّنَا أَفْرِغْ عَلَيْنَا صَبْرًا',
    parts: ['রাব্বানা আফরিগ', 'আলাইনা সাবরা'],
    meaning: 'হে আমাদের রব, আমাদের ধৈর্য দাও',
    source: 'সূরা বাকারা ২:২৫০',
  },
  previousDua: EP62_CONFIG.dua,
  sceneCount: EP63_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP63_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.2, 8.6],
    3: [0.9, 7.15],
    4: [1.2, 9.2],
    5: [0.8, 8.4],
    6: [2.6, 8.3],
    7: [3.8, 8.6],
  },
};
