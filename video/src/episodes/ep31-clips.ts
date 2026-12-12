import clips from './ep31.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP30_CONFIG} from './ep30-clips';

/**
 * Episode 31 "কেউ খাওয়ালে কী বলি?" from Gemini clips (scene numbers follow episodes/ep31-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP31_SCENE_COUNT = 7;

export const EP31_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  2: [
    {type: 'say', who: 'umayer', text: 'উমম! মা, খুব মজা!', from: 0.19, to: 0.36, top: 880},
    {type: 'say', who: 'ammu', text: 'যে খাওয়ায়,\nতার জন্য একটা দোয়া আছে!', from: 0.37, to: 0.71, top: 780},
  ],
  // The bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'কেউ খাওয়ালে তার জন্য বলি,', from: 0.11, to: 0.33, top: 830},
    {type: 'say', who: 'ammu', text: 'আল্লাহুম্মা আতইম মান আতআমানি,\nওয়াসকি মান সাকানি।', from: 0.36, to: 0.82, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২০৫৫'},
  ],
  // The Arabic is long, so the teaching panel shows the Bengali only. Umayer kept speaking ahead of Ma, so the parts were re-laid in strict turns
  // (Ma's from scenes 3 and 4, Umayer's from scene 5) and the picture slowed to fit (original in assets/scene-originals/ep31).
  4: [
    {type: 'dua', mode: 'broken', from: 0.0, to: 1, pop: true, align: 'right', scale: 0.5, hideArabic: true, times: [0.024, 0.348, 0.607, 0.764]},
  ],
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.05, to: 0.2},
    {type: 'repeat', parts: [0.228, 0.455, 0.693, 0.832], until: 1, align: 'right', scale: 0.5},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'মা, আল্লাহুম্মা আতইম মান আতআমানি!', from: 0.16, to: 0.5, top: 880},
    {type: 'say', who: 'ammu', text: 'আমিন! জাযাকাল্লাহ, বাবা!', from: 0.53, to: 0.8, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep31Clips = clips as Record<string, SceneMedia>;

export const EP31_CONFIG: ClipConfig = {
  number: 31,
  title: 'কেউ খাওয়ালে কী বলি?',
  dua: {
    name: 'যে খাওয়ায় তার জন্য দোয়া',
    arabic: 'اللَّهُمَّ أَطْعِمْ مَنْ أَطْعَمَنِي وَاسْقِ مَنْ سَقَانِي',
    parts: ['আল্লাহুম্মা আতইম', 'মান আতআমানি', 'ওয়াসকি', 'মান সাকানি'],
    meaning: 'হে আল্লাহ, যে আমাকে খাওয়াল তাকে খাওয়াও, যে পান করাল তাকে পান করাও',
    source: 'সহিহ মুসলিম ২০৫৫',
  },
  previousDua: EP30_CONFIG.dua,
  sceneCount: EP31_SCENE_COUNT,
  clips: ep31Clips,
  overlays: EP31_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 7.4],
    3: [0.9, 8.4],
    4: [0.0, 12.3],
    5: [0.3, 9.8],
    6: [1.0, 8.6],
    7: [3.8, 8.6],
  },
};
