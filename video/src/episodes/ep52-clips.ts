import clips from './ep52.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP51_CONFIG} from './ep51-clips';

/**
 * Episode 52 "নামাজের পরে কী বলি?" from Gemini clips (scene numbers follow episodes/ep52-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP52_SCENE_COUNT = 7;

export const EP52_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // After maghrib Ma tells Umayer she loves him, he hugs her and answers (as the Prophet told Muadh before teaching this dua).
  2: [
    {type: 'say', who: 'ammu', text: 'উমায়ের, আমি তোমাকে\nঅনেক ভালোবাসি!', from: 0.13, to: 0.44, top: 830},
    {type: 'say', who: 'umayer', text: 'আমিও তোমাকে\nভালোবাসি, মা!', from: 0.49, to: 0.69, top: 830},
    {type: 'say', who: 'ammu', text: 'তাই তোমাকে একটা\nদোয়া শেখাই।', from: 0.72, to: 0.95, top: 830},
  ],
  // Ma teaches with raised hands. Background sound removed with demucs (original in assets/scene-originals/ep52). Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'নামাজের পরে বলি,\nআল্লাহুম্মা আইন্নি আলা যিকরিকা,', from: 0.13, to: 0.6, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া শুকরিকা,\nওয়া হুসনি ইবাদাতিক।', from: 0.6, to: 0.9, top: 730},
    {type: 'footnote', text: 'আবু দাউদ ১৫২২'},
  ],
  // Ma's first part came out cut off at the start; the clip carries her full take from scene 3, that moment slowed slightly to fit (original in assets/scene-originals/ep52).
  4: [
    {type: 'dua', mode: 'broken', from: 0, to: 1, pop: true, align: 'right', scale: 0.5, times: [0.01, 0.444, 0.66]},
  ],
  // Background sound removed with demucs (original in assets/scene-originals/ep52). Umayer left, Safa smiling right; small panel top centre.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.04, to: 0.15},
    {type: 'repeat', parts: [0.23, 0.56, 0.72], until: 1, align: 'center', scale: 0.37},
  ],
  // Safa toddles over and raises her hands, Umayer says the dua, Safa says Ameen and they hug.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা আইন্নি আলা যিকরিকা,\nওয়া শুকরিকা, ওয়া হুসনি ইবাদাতিক।', from: 0.28, to: 0.72, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.74, to: 0.86, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep52Clips = clips as Record<string, SceneMedia>;

export const EP52_CONFIG: ClipConfig = {
  number: 52,
  title: 'নামাজের পরে কী বলি?',
  dua: {
    name: 'নামাজের পরে',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    parts: ['আল্লাহুম্মা আইন্নি আলা যিকরিকা', 'ওয়া শুকরিকা', 'ওয়া হুসনি ইবাদাতিক'],
    meaning: 'হে আল্লাহ, তোমাকে স্মরণ করতে, তোমার শুকরিয়া করতে আর সুন্দর করে তোমার ইবাদত করতে আমাকে সাহায্য করো',
    source: 'আবু দাউদ ১৫২২, নাসাঈ ১৩০৩',
  },
  previousDua: EP51_CONFIG.dua,
  sceneCount: EP52_SCENE_COUNT,
  clips: ep52Clips,
  overlays: EP52_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.6, 9.8],
    3: [0.9, 9.4],
    4: [0.0, 10.4],
    5: [0.2, 9.6],
    6: [0.4, 9.8],
    7: [3.8, 8.6],
  },
};
