import clips from './ep48.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP47_CONFIG} from './ep47-clips';

/**
 * Episode 48 "মোরগ ডাকলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep48-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP48_SCENE_COUNT = 7;

export const EP48_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // The rooster crows, Umayer points at it, Ma answers; Umayer's giggle after 8.3s is cut.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, মোরগ ডাকছে!', from: 0.16, to: 0.5, top: 880},
    {type: 'say', who: 'ammu', text: 'মোরগ ডাকলে একটা\nসুন্দর দোয়া বলি।', from: 0.59, to: 0.82, top: 830},
  ],
  // Ma teaches it, Umayer recognises it from episode 46. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'মোরগ ডাকলে বলি,\nআল্লাহুম্মা ইন্নি আসআলুকা মিন ফাদলিক।', from: 0.1, to: 0.57, top: 730},
    {type: 'say', who: 'umayer', text: 'এটা তো মসজিদের দোয়াটা!', from: 0.62, to: 0.83, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ৩৩০৩, সহিহ মুসলিম ২৭২৯'},
  ],
  // Two parts in turns: Ma, Umayer, Ma, Umayer. A stray word after 9.1s is cut.
  4: [
    {type: 'dua', mode: 'broken', from: 0.09, to: 1, pop: true, align: 'right', scale: 0.48, times: [0.119, 0.475]},
  ],
  // Umayer on the left, Safa smiling on the right (no clapping from this episode on). A hum at 8.5-9.3s is muted in the _ready file so the pause after the second part stays.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.22},
    {type: 'repeat', parts: [0.277, 0.584], until: 1, align: 'center', scale: 0.33},
  ],
  // The rooster crows, Safa copies it, Umayer says the dua, Safa says amin.
  6: [
    {type: 'say', who: 'safa', text: 'কুক্কুরুকু!', from: 0.06, to: 0.3, top: 880},
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা ইন্নি\nআসআলুকা মিন ফাদলিক!', from: 0.41, to: 0.73, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.76, to: 0.88, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep48Clips = clips as Record<string, SceneMedia>;

export const EP48_CONFIG: ClipConfig = {
  number: 48,
  title: 'মোরগ ডাকলে কী বলি?',
  dua: {
    name: 'মোরগ ডাকলে দোয়া',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنْ فَضْلِكَ',
    parts: ['আল্লাহুম্মা ইন্নি', 'আসআলুকা মিন ফাদলিক'],
    meaning: 'হে আল্লাহ, আমি তোমার কাছে তোমার অনুগ্রহ চাই',
    source: 'সহিহ বুখারি ৩৩০৩, সহিহ মুসলিম ২৭২৯',
  },
  previousDua: EP47_CONFIG.dua,
  sceneCount: EP48_SCENE_COUNT,
  clips: ep48Clips,
  overlays: EP48_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.5, 8.3],
    3: [0.8, 8.4],
    4: [0.9, 9.1],
    5: [0.9, 10.1],
    6: [0.3, 9.0],
    7: [3.8, 8.6],
  },
};
