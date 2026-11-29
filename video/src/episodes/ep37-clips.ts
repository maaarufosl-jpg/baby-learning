import clips from './ep37.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP36_CONFIG} from './ep36-clips';

/**
 * Episode 37 "জোরে বাতাস বইলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep37-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP37_SCENE_COUNT = 7;

export const EP37_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // The wind takes Umayer's paper boat first.
  2: [
    {type: 'say', who: 'umayer', text: 'উফ! পচা বাতাস!', from: 0.32, to: 0.53, top: 880},
    {type: 'say', who: 'ammu', text: 'বাতাসকে বকতে নেই,\nবাতাস আল্লাহর হুকুমে চলে।', from: 0.57, to: 0.96, top: 780},
  ],
  // Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'জোরে বাতাস বইলে বলি,', from: 0.12, to: 0.33, top: 730},
    {type: 'say', who: 'ammu', text: 'আল্লাহুম্মা ইন্নি আসআলুকা খাইরাহা,\nওয়া আউযুবিকা মিন শাররিহা।', from: 0.35, to: 0.86, top: 730},
    {type: 'footnote', text: 'আবু দাউদ ৫০৯৭, ইবনে মাজাহ ৩৭২৭'},
  ],
  // Ma starts speaking at once, so nothing is cut from the start; the small Bengali-only panel clears Umayer's cap.
  4: [
    {type: 'dua', mode: 'broken', from: 0, to: 1, pop: true, align: 'right', scale: 0.5, hideArabic: true, times: [0.0, 0.505, 0.743]},
  ],
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.01, to: 0.2},
    {type: 'repeat', parts: [0.228, 0.564, 0.733], until: 1, align: 'right', scale: 0.5},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা ইন্নি আসআলুকা খাইরাহা,\nওয়া আউযুবিকা মিন শাররিহা!', from: 0.23, to: 0.72, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.73, to: 0.87, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep37Clips = clips as Record<string, SceneMedia>;

export const EP37_CONFIG: ClipConfig = {
  number: 37,
  title: 'জোরে বাতাস বইলে কী বলি?',
  dua: {
    name: 'বাতাস বইলে দোয়া',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ خَيْرَهَا وَأَعُوذُ بِكَ مِنْ شَرِّهَا',
    parts: ['আল্লাহুম্মা ইন্নি আসআলুকা খাইরাহা', 'ওয়া আউযুবিকা', 'মিন শাররিহা'],
    meaning: 'হে আল্লাহ, আমি তোমার কাছে এর ভালোটা চাই, আর এর খারাপ থেকে আশ্রয় চাই',
    source: 'আবু দাউদ ৫০৯৭, ইবনে মাজাহ ৩৭২৭',
  },
  previousDua: EP36_CONFIG.dua,
  sceneCount: EP37_SCENE_COUNT,
  clips: ep37Clips,
  overlays: EP37_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.7],
    3: [1.0, 8.8],
    4: [0, 9.7],
    5: [0, 9.7],
    6: [1.8, 9.6],
    7: [3.8, 8.6],
  },
};
