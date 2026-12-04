import clips from './ep45.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP44_CONFIG} from './ep44-clips';

/**
 * Episode 45 "মসজিদে ঢুকতে কী বলি?" from Gemini clips (scene numbers follow episodes/ep45-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP45_SCENE_COUNT = 7;

export const EP45_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // At the mosque door; the clip ends before Umayer climbs the steps still in his sandals.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমি মসজিদে ঢুকব!', from: 0.15, to: 0.38, top: 880},
    {type: 'say', who: 'ammu', text: 'দাঁড়াও! আগে ডান পা দিয়ে ঢুকি,\nআর একটা দোয়া পড়ি।', from: 0.42, to: 0.82, top: 780},
  ],
  // Ma speaks from the very start; a small sound at 6.6s is cut. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'মসজিদে ঢুকতে বলি,', from: 0, to: 0.2, top: 730},
    {type: 'say', who: 'ammu', text: 'আল্লাহুম্মাফতাহ লি\nআবওয়াবা রাহমাতিক।', from: 0.22, to: 0.63, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ৭১৩'},
  ],
  // Three parts in turns.
  4: [
    {type: 'dua', mode: 'broken', from: 0.1, to: 1, pop: true, align: 'right', scale: 0.44, times: [0.129, 0.376, 0.614]},
  ],
  // Umayer on the left, Safa on the right; the small panel sits top right, clear of Umayer's cap.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.03, to: 0.16},
    {type: 'repeat', parts: [0.257, 0.396, 0.554], until: 1, align: 'right', scale: 0.4},
  ],
  // Gemini had them walk back out of the mosque towards the camera after the dua, so the clip stops when Safa finishes.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মাফতাহ লি\nআবওয়াবা রাহমাতিক!', from: 0.12, to: 0.41, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.42, to: 0.55, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep45Clips = clips as Record<string, SceneMedia>;

export const EP45_CONFIG: ClipConfig = {
  number: 45,
  title: 'মসজিদে ঢুকতে কী বলি?',
  dua: {
    name: 'মসজিদে ঢোকার দোয়া',
    arabic: 'اللَّهُمَّ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ',
    parts: ['আল্লাহুম্মাফতাহ লি', 'আবওয়াবা', 'রাহমাতিক'],
    meaning: 'হে আল্লাহ, আমার জন্য তোমার রহমতের দরজাগুলো খুলে দাও',
    source: 'সহিহ মুসলিম ৭১৩',
  },
  previousDua: EP44_CONFIG.dua,
  sceneCount: EP45_SCENE_COUNT,
  clips: ep45Clips,
  overlays: EP45_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.2, 8.3],
    3: [0, 6.4],
    4: [1.0, 8.5],
    5: [0.2, 8.6],
    6: [1.0, 5.6],
    7: [3.8, 8.6],
  },
};
