import clips from './ep51.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP50_CONFIG} from './ep50-clips';

/**
 * Episode 51 "আল্লাহর কাছে মাফ চাইতে কী বলি?" from Gemini clips (scene numbers follow episodes/ep51-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP51_SCENE_COUNT = 7;

export const EP51_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Night: Ma has just prayed; Umayer walks over and asks, Ma answers.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আল্লাহর কাছে\nকীভাবে মাফ চাই?', from: 0.14, to: 0.46, top: 830},
    {type: 'say', who: 'ammu', text: 'নবীজি একটা সুন্দর দোয়া\nশিখিয়েছেন। চলো শিখি!', from: 0.53, to: 0.95, top: 830},
  ],
  // Ma teaches with raised hands. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'মাফ চাইতে বলি,\nআল্লাহুম্মা ইন্নাকা আফুউন তুহিব্বুল আফওয়া,', from: 0.11, to: 0.68, top: 730},
    {type: 'say', who: 'ammu', text: 'ফা\'ফু আন্নি।', from: 0.68, to: 0.88, top: 730},
    {type: 'footnote', text: 'তিরমিজি ৩৫১৩'},
  ],
  // Ma says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.03, to: 1, pop: true, align: 'right', scale: 0.5, times: [0.05, 0.715]},
  ],
  // A soft non-voice sound removed with demucs (original in assets/scene-originals/ep51). Umayer left, Safa smiling right; small panel top centre.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.21},
    {type: 'repeat', parts: [0.25, 0.71], until: 1, align: 'center', scale: 0.37},
  ],
  // Safa toddles over and raises her hands, Umayer says the dua, Safa says Ameen.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা ইন্নাকা আফুউন\nতুহিব্বুল আফওয়া, ফা\'ফু আন্নি।', from: 0.29, to: 0.82, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.85, to: 0.96, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep51Clips = clips as Record<string, SceneMedia>;

export const EP51_CONFIG: ClipConfig = {
  number: 51,
  title: 'আল্লাহর কাছে মাফ চাইতে কী বলি?',
  dua: {
    name: 'আল্লাহর কাছে মাফ চাইতে',
    arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ\u00A0عَنِّي',
    parts: ['আল্লাহুম্মা ইন্নাকা আফুউন তুহিব্বুল আফওয়া', 'ফা\'ফু আন্নি'],
    meaning: 'হে আল্লাহ, তুমি ক্ষমাশীল, ক্ষমা করতে ভালোবাসো; তাই আমাকে ক্ষমা করে দাও',
    source: 'তিরমিজি ৩৫১৩, ইবনে মাজাহ ৩৮৫০',
  },
  previousDua: EP50_CONFIG.dua,
  sceneCount: EP51_SCENE_COUNT,
  clips: ep51Clips,
  overlays: EP51_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.5, 9.8],
    3: [0.8, 9.2],
    4: [0.2, 10.1],
    5: [0.8, 9.7],
    6: [0.6, 10.1],
    7: [3.8, 8.6],
  },
};
