import clips from './ep46.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP45_CONFIG} from './ep45-clips';

/**
 * Episode 46 "মসজিদ থেকে বের হতে কী বলি?" from Gemini clips (scene numbers follow episodes/ep46-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP46_SCENE_COUNT = 7;

export const EP46_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer comes out of the mosque door; Ma points to his foot as she answers.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, ঢোকার সময় দোয়া পড়েছি!\nবের হওয়ার সময়ও দোয়া আছে?', from: 0.12, to: 0.55, top: 780},
    {type: 'say', who: 'ammu', text: 'হ্যাঁ! বের হতে বাম পা আগে দিই।', from: 0.58, to: 0.85, top: 880},
  ],
  // Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'মসজিদ থেকে বের হতে বলি,', from: 0.13, to: 0.37, top: 730},
    {type: 'say', who: 'ammu', text: 'আল্লাহুম্মা ইন্নি\nআসআলুকা মিন ফাদলিক।', from: 0.39, to: 0.7, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ৭১৩'},
  ],
  // Gemini repeated "আসআলুকা" a second time (Ma and Umayer, 4.5-6.2s of the source clip); the _ready file joins
  // 0-4.5s and 6.2-8.0s with a short crossfade, so it is 6.1s long and times here are fractions of that.
  4: [
    {type: 'dua', mode: 'broken', from: 0.05, to: 1, pop: true, align: 'right', scale: 0.48, hideArabic: true, times: [0.098, 0.508, 0.738]},
  ],
  // Umayer on the left, Safa on the right; the small panel sits top right. Extra sounds after 8.6s are cut.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.07, to: 0.2},
    {type: 'repeat', parts: [0.347, 0.614, 0.733], until: 1, align: 'right', scale: 0.4},
  ],
  // They say the dua at the doorway, then step out towards the camera; Safa says "আমিন" near the end.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা ইন্নি\nআসআলুকা মিন ফাদলিক!', from: 0.14, to: 0.48, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.78, to: 0.91, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep46Clips = clips as Record<string, SceneMedia>;

export const EP46_CONFIG: ClipConfig = {
  number: 46,
  title: 'মসজিদ থেকে বের হতে কী বলি?',
  dua: {
    name: 'মসজিদ থেকে বের হওয়ার দোয়া',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    parts: ['আল্লাহুম্মা ইন্নি', 'আসআলুকা', 'মিন ফাদলিক'],
    meaning: 'হে আল্লাহ, আমি তোমার কাছে তোমার অনুগ্রহ চাই',
    source: 'সহিহ মুসলিম ৭১৩',
  },
  previousDua: EP45_CONFIG.dua,
  sceneCount: EP46_SCENE_COUNT,
  clips: ep46Clips,
  overlays: EP46_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.0],
    3: [1.1, 7.2],
    4: [0.3, 5.9],
    5: [0.6, 8.5],
    6: [1.0, 9.3],
    7: [3.8, 8.6],
  },
};
