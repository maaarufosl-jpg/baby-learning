import clips from './ep54.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP53_CONFIG} from './ep53-clips';

/**
 * Episode 54 "সমস্যায় পড়লে কী বলি?" from Gemini clips (scene numbers follow episodes/ep54-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP54_SCENE_COUNT = 7;

export const EP54_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Rooftop garden: Umayer's kite is stuck high in the guava tree (plain kite, no writing); Ma comforts him.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমার ঘুড়ি\nআটকে গেছে!', from: 0.13, to: 0.37, top: 830},
    {type: 'say', who: 'ammu', text: 'চিন্তা করো না। সমস্যায়\nপড়লে একটা দোয়া বলি।', from: 0.45, to: 0.79, top: 830},
  ],
  // Ma teaches with raised hands. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'সমস্যায় পড়লে বলি,\nলা ইলাহা ইল্লা আনতা,', from: 0.15, to: 0.5, top: 730},
    {type: 'say', who: 'ammu', text: 'সুবহানাকা,\nইন্নি কুনতু মিনায যালিমিন।', from: 0.5, to: 0.93, top: 730},
    {type: 'footnote', text: 'সূরা আম্বিয়া ২১:৮৭'},
  ],
  // Ma says each part, Umayer repeats it. The clip ran out during Umayer's last part; his full take from scene 5 is set in, the end slowed to fit (original in assets/scene-originals/ep54).
  4: [
    {type: 'dua', mode: 'broken', from: 0.06, to: 1, pop: true, align: 'right', scale: 0.42, times: [0.095, 0.36, 0.579]},
  ],
  // Umayer left, Safa smiling right; small panel top right, clear of Umayer's cap.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.03, to: 0.13},
    {type: 'repeat', parts: [0.216, 0.49, 0.683], until: 1, align: 'right', scale: 0.31},
  ],
  // Umayer, kite back in his lap, teaches Safa; he skipped subhanaka, so his full take from scene 5 is set in, that moment slowed to fit (original in assets/scene-originals/ep54). Safa says Alhamdulillah.
  6: [
    {type: 'say', who: 'umayer', text: 'লা ইলাহা ইল্লা আনতা, সুবহানাকা,\nইন্নি কুনতু মিনায যালিমিন।', from: 0.33, to: 0.81, top: 830},
    {type: 'say', who: 'safa', text: 'আলহামদুলিল্লাহ!', from: 0.83, to: 0.95, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep54Clips = clips as Record<string, SceneMedia>;

export const EP54_CONFIG: ClipConfig = {
  number: 54,
  title: 'সমস্যায় পড়লে কী বলি?',
  dua: {
    name: 'সমস্যায় পড়লে',
    arabic: 'لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ',
    parts: ['লা ইলাহা ইল্লা আনতা', 'সুবহানাকা', 'ইন্নি কুনতু মিনায যালিমিন'],
    meaning: 'তুমি ছাড়া কোনো ইলাহ নেই, তুমি পবিত্র, আমি তো ভুলকারীদের একজন',
    source: 'সূরা আম্বিয়া ২১:৮৭; তিরমিজি ৩৫০৫',
  },
  previousDua: EP53_CONFIG.dua,
  sceneCount: EP54_SCENE_COUNT,
  clips: ep54Clips,
  overlays: EP54_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.6, 8.3],
    3: [1.1, 9.7],
    4: [0.8, 11.9],
    5: [0.1, 9.7],
    6: [1.0, 11.0],
    7: [3.8, 8.6],
  },
};
