import clips from './ep72.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP71_CONFIG} from './ep71-clips';

/**
 * Episode 72 "লুকোচুরি আর হাঁচ্চু!" (story episode, no new dua) from Gemini clips (scene numbers follow episodes/ep72-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP72_SCENE_COUNT = 7;

export const EP72_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Story episode. Baba counts for hide-and-seek; the children tiptoe off. A wall picture and a clock are covered (original in assets/scene-originals/ep72).
  2: [
    {type: 'say', who: 'abbu', text: 'এক... দুই... তিন!', from: 0.13, to: 0.43, top: 880},
    {type: 'say', who: 'umayer', text: 'শশশ! চলো লুকাই!', from: 0.45, to: 0.66, top: 880},
  ],
  // Baba searches; Safa's feet peek out under the curtain. Umayer's long giggle behind the sofa is turned down.
  3: [
    {type: 'say', who: 'abbu', text: 'উমায়ের কোথায়? সাফা কোথায়?', from: 0.17, to: 0.56, top: 880},
  ],
  // Safa sneezes behind the curtain and says Alhamdulillah; Baba answers. Cut before she walks out, so Baba can find her in the next scene.
  4: [
    {type: 'say', who: 'safa', text: 'হাঁচ্চু!', from: 0.14, to: 0.22, top: 880},
    {type: 'say', who: 'safa', text: 'আলহামদুলিল্লাহ!', from: 0.23, to: 0.37, top: 880},
    {type: 'say', who: 'abbu', text: 'ইয়ারহামুকিল্লাহ!', from: 0.39, to: 0.49, top: 880},
    {type: 'footnote', text: 'সহিহ বুখারি ৬২২৪'},
  ],
  // Baba finds Safa; Umayer laughs; Baba praises her.
  5: [
    {type: 'say', who: 'abbu', text: 'পেয়েছি!', from: 0.13, to: 0.22, top: 880},
    {type: 'say', who: 'umayer', text: 'সাফা হাঁচি দিয়ে ধরা পড়ে গেল!', from: 0.23, to: 0.56, top: 880},
    {type: 'say', who: 'abbu', text: 'কিন্তু আলহামদুলিল্লাহ বলতে ভোলেনি।\nমাশাআল্লাহ!', from: 0.59, to: 0.96, top: 830},
  ],
  // Miu was hiding behind the curtain too; Umayer sums it up for the viewer.
  6: [
    {type: 'say', who: 'miu', text: 'মিউ!', from: 0.16, to: 0.27, top: 880},
    {type: 'say', who: 'umayer', text: 'হাঁচি দিলে বলি,\nআলহামদুলিল্লাহ!', from: 0.43, to: 0.77, top: 830},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep72Clips = clips as Record<string, SceneMedia>;

export const EP72_CONFIG: ClipConfig = {
  number: 72,
  title: 'লুকোচুরি আর হাঁচ্চু!',
  dua: {
    name: 'হাঁচির দোয়া',
    arabic: 'الْحَمْدُ لِلَّهِ · يَرْحَمُكِ اللَّهُ',
    parts: ['আলহামদুলিল্লাহ', 'ইয়ারহামুকিল্লাহ'],
    meaning: 'হাঁচি দিলে: সব প্রশংসা আল্লাহর। যে শোনে: আল্লাহ তোমার ওপর রহম করুন',
    source: 'সহিহ বুখারি ৬২২৪',
  },
  previousDua: EP71_CONFIG.dua,
  sceneCount: EP72_SCENE_COUNT,
  clips: ep72Clips,
  overlays: EP72_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 8.4],
    3: [1.4, 8.0],
    4: [1.0, 4.95],
    5: [0.9, 9.9],
    6: [0.4, 8.3],
    7: [3.8, 8.6],
  },
};
