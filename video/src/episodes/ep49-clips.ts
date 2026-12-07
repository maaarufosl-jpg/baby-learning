import clips from './ep49.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP48_CONFIG} from './ep48-clips';

/**
 * Episode 49 "ঘুমের আগে তিনটা সুন্দর কথা" from Gemini clips (scene numbers follow episodes/ep49-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP49_SCENE_COUNT = 7;

export const EP49_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer in bed, proud of the sleep dua (episode 4); Ma answers with her fingers up. A stray sound after 8.5s is cut.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমি ঘুমের দোয়া বলেছি!', from: 0.12, to: 0.38, top: 880},
    {type: 'say', who: 'ammu', text: 'মাশাআল্লাহ! এবার আঙুলে গুনে\nতিনটা সুন্দর কথা বলি।', from: 0.41, to: 0.84, top: 830},
  ],
  // Ma counts the three words on her fingers. Bubble sits higher so the source note below does not touch it; a stray sound after 8.3s is cut.
  3: [
    {type: 'say', who: 'ammu', text: 'ঘুমের আগে বলি,\nসুবহানাল্লাহ, আলহামদুলিল্লাহ, আল্লাহু আকবার।', from: 0.11, to: 0.78, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ৩৭০৫, সহিহ মুসলিম ২৭২৭'},
  ],
  // Three words in turns: Ma, Umayer, each time. The plain wall on the right holds the panel.
  4: [
    {type: 'dua', mode: 'broken', from: 0.03, to: 1, pop: true, align: 'right', scale: 0.5, times: [0.04, 0.337, 0.614]},
  ],
  // Background music removed with demucs (original in assets/scene-originals/ep49). Umayer left, Safa smiling right; small panel top centre.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.03, to: 0.13},
    {type: 'repeat', parts: [0.24, 0.47, 0.71], until: 1, align: 'center', scale: 0.37},
  ],
  // Umayer's "আলহামদুলিল্লাহ" came out as "ইলা"; the _ready file carries his full word from scene 4 with that moment slowed to fit (original in assets/scene-originals/ep49). A stray sound after 9.2s is cut.
  6: [
    {type: 'say', who: 'umayer', text: 'সুবহানাল্লাহ, আলহামদুলিল্লাহ,\nআল্লাহু আকবার।', from: 0.21, to: 0.56, top: 830},
    {type: 'say', who: 'safa', text: 'আল্লাহু আকবার!', from: 0.58, to: 0.72, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep49Clips = clips as Record<string, SceneMedia>;

export const EP49_CONFIG: ClipConfig = {
  number: 49,
  title: 'ঘুমের আগে তিনটা সুন্দর কথা',
  dua: {
    name: 'ঘুমের আগের তাসবিহ',
    arabic: 'سُبْحَانَ اللَّهِ، الْحَمْدُ لِلَّهِ، اللَّهُ أَكْبَرُ',
    parts: ['সুবহানাল্লাহ', 'আলহামদুলিল্লাহ', 'আল্লাহু আকবার'],
    meaning: 'আল্লাহ পবিত্র, সব প্রশংসা আল্লাহর, আল্লাহ সবচেয়ে বড়',
    source: 'সহিহ বুখারি ৩৭০৫, সহিহ মুসলিম ২৭২৭',
  },
  previousDua: EP48_CONFIG.dua,
  sceneCount: EP49_SCENE_COUNT,
  clips: ep49Clips,
  overlays: EP49_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.8, 8.5],
    3: [0.8, 8.3],
    4: [0.2, 9.6],
    5: [0.2, 10.0],
    6: [1.2, 9.2],
    7: [3.8, 8.6],
  },
};
