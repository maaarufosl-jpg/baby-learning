import clips from './ep36.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP35_CONFIG} from './ep35-clips';

/**
 * Episode 36 "আজান শুনলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep36-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP36_SCENE_COUNT = 7;

export const EP36_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer plays with his blocks and stops to listen before Ma speaks.
  2: [
    {type: 'say', who: 'ammu', text: 'শোনো, আজান হচ্ছে!', from: 0.46, to: 0.66, top: 880},
    {type: 'say', who: 'umayer', text: 'মা, আজান শুনলে কী করি?', from: 0.69, to: 0.95, top: 880},
  ],
  // Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'মুয়াজ্জিন যা বলেন,\nআমরাও তা বলি।', from: 0.11, to: 0.43, top: 730},
    {type: 'say', who: 'ammu', text: 'উনি বলেন আল্লাহু আকবার,\nআমরাও বলি আল্লাহু আকবার!', from: 0.47, to: 0.9, top: 730},
    {type: 'footnote', text: 'সহিহ বুখারি ৬১১, সহিহ মুসলিম ৩৮৩'},
  ],
  // Ma and Umayer take turns; an extra sound after 8.9s is cut.
  4: [
    {type: 'dua', mode: 'broken', from: 0.08, to: 1, pop: true, align: 'right', times: [0.119, 0.545]},
  ],
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.12, to: 0.25},
    {type: 'repeat', parts: [0.366, 0.634], until: 1, align: 'right'},
  ],
  // A small sound at 9.4s is cut.
  6: [
    {type: 'say', who: 'umayer', text: 'আল্লাহু আকবার, আল্লাহু আকবার!', from: 0.25, to: 0.52, top: 880},
    {type: 'say', who: 'safa', text: 'আকবার!', from: 0.53, to: 0.65, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep36Clips = clips as Record<string, SceneMedia>;

export const EP36_CONFIG: ClipConfig = {
  number: 36,
  title: 'আজান শুনলে কী বলি?',
  dua: {
    name: 'আজানের জবাব',
    arabic: 'اللَّهُ أَكْبَرُ اللَّهُ أَكْبَرُ',
    parts: ['আল্লাহু আকবার', 'আল্লাহু আকবার'],
    meaning: 'আল্লাহ সবচেয়ে বড়',
    source: 'সহিহ বুখারি ৬১১, সহিহ মুসলিম ৩৮৩',
  },
  previousDua: EP35_CONFIG.dua,
  sceneCount: EP36_SCENE_COUNT,
  clips: ep36Clips,
  overlays: EP36_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [2.0, 9.7],
    3: [0.8, 9.2],
    4: [0.9, 8.8],
    5: [1.0, 8.9],
    6: [1.0, 9.3],
    7: [3.8, 8.6],
  },
};
