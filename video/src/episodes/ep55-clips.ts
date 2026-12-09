import clips from './ep55.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP54_CONFIG} from './ep54-clips';

/**
 * Episode 55 "ভয়, লজ্জা আর অস্থিরতা কাটাতে কী বলি?" from Gemini clips (scene numbers follow episodes/ep55-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP55_SCENE_COUNT = 7;

export const EP55_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Evening bedroom: Umayer is shy about reciting in front of everyone tomorrow; Ma sits beside him. A gentle opening zoom keeps a teddy bear out of frame (original in assets/scene-originals/ep55).
  2: [
    {type: 'say', who: 'umayer', text: 'মা, কাল সবার সামনে সূরা\nবলবো, লজ্জা লাগছে!', from: 0.22, to: 0.645, top: 830},
    {type: 'say', who: 'ammu', text: 'ভয় নেই। বলার আগে\nএকটা দোয়া বলি।', from: 0.655, to: 0.93, top: 830},
  ],
  // Ma teaches on the rug. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'বলার আগে বলি,\nরাব্বিশরাহ লি সাদরি,', from: 0.11, to: 0.47, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া ইয়াসসির\nলি আমরি।', from: 0.47, to: 0.8, top: 730},
    {type: 'footnote', text: 'সূরা ত্বহা ২০:২৫–২৬'},
  ],
  // Ma says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', scale: 0.42, times: [0.125, 0.55]},
  ],
  // Umayer left, Safa smiling right; small panel top right.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.3},
    {type: 'repeat', parts: [0.355, 0.62], until: 1, align: 'right', scale: 0.31},
  ],
  // Next morning, ready for madrasa, Umayer says the dua; Safa says Mashallah.
  6: [
    {type: 'say', who: 'umayer', text: 'রাব্বিশরাহ লি সাদরি,\nওয়া ইয়াসসির লি আমরি।', from: 0.25, to: 0.66, top: 830},
    {type: 'say', who: 'safa', text: 'মাশাআল্লাহ, ভাইয়া!', from: 0.72, to: 0.91, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep55Clips = clips as Record<string, SceneMedia>;

export const EP55_CONFIG: ClipConfig = {
  number: 55,
  title: 'ভয়, লজ্জা আর অস্থিরতা কাটাতে কী বলি?',
  dua: {
    name: 'ভয়-লজ্জা কাটাতে',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ\u00A0لِي\u00A0أَمْرِي',
    parts: ['রাব্বিশরাহ লি সাদরি', 'ওয়া ইয়াসসির লি আমরি'],
    meaning: 'হে আমার রব, আমার বুক খুলে দাও, আর আমার কাজ সহজ করে দাও',
    source: 'সূরা ত্বহা ২০:২৫–২৬',
  },
  previousDua: EP54_CONFIG.dua,
  sceneCount: EP55_SCENE_COUNT,
  clips: ep55Clips,
  overlays: EP55_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.0, 9.4],
    3: [0.9, 8.4],
    4: [0.8, 9.7],
    5: [0.9, 9.0],
    6: [1.6, 9.4],
    7: [3.8, 8.6],
  },
};
