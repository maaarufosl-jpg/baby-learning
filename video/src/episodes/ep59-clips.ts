import clips from './ep59.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP58_CONFIG} from './ep58-clips';

/**
 * Episode 59 "অলস লাগলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep59-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP59_SCENE_COUNT = 7;

export const EP59_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Courtyard garden: Umayer yawns on the bench and doesn't want to water the plants; Ma offers a dua.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমার একদম\nইচ্ছে করছে না…', from: 0.35, to: 0.7, top: 830},
    {type: 'say', who: 'ammu', text: 'অলস লাগলে\nএকটা দোয়া বলি।', from: 0.74, to: 0.97, top: 830},
  ],
  // Ma teaches on the bench.
  3: [
    {type: 'say', who: 'ammu', text: 'অলস লাগলে বলি, আল্লাহুম্মা\nইন্নি আউযু বিকা,', from: 0.12, to: 0.64, top: 730},
    {type: 'say', who: 'ammu', text: 'মিনাল আজযি\nওয়াল কাসাল।', from: 0.64, to: 0.9, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২৭০৬'},
  ],
  // Ma says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.09, to: 1, pop: true, align: 'right', scale: 0.39, times: [0.135, 0.57]},
  ],
  // Umayer left, Safa smiling right; small panel top right. He skipped "A'udhu", so his part one from scene 4 is set in; faint music removed (originals in assets/scene-originals/ep59).
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.22},
    {type: 'repeat', parts: [0.3, 0.6], until: 1, align: 'right', scale: 0.31},
  ],
  // By the flower pots: Umayer, wide awake now, teaches Safa; Safa says Amin.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহুম্মা ইন্নি আউযু বিকা,\nমিনাল আজযি ওয়াল কাসাল।', from: 0.275, to: 0.745, top: 830},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.755, to: 0.87, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP59_CONFIG: ClipConfig = {
  number: 59,
  title: 'অলস লাগলে কী বলি?',
  dua: {
    name: 'অলস লাগলে',
    arabic: 'اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْعَجْزِ\u00A0وَالْكَسَلِ',
    parts: ['আল্লাহুম্মা ইন্নি আউযু বিকা', 'মিনাল আজযি ওয়াল কাসাল'],
    meaning: 'হে আল্লাহ, আমি তোমার কাছে আশ্রয় চাই অক্ষমতা আর অলসতা থেকে',
    source: 'সহিহ বুখারি ২৮২৩; মুসলিম ২৭০৬',
  },
  previousDua: EP58_CONFIG.dua,
  sceneCount: EP59_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP59_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.3, 9.9],
    3: [0.9, 9.2],
    4: [0.9, 9.6],
    5: [0.8, 9.0],
    6: [2.2, 9.3],
    7: [3.8, 8.6],
  },
};
