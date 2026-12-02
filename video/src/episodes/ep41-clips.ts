import clips from './ep41.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP40_CONFIG} from './ep40-clips';

/**
 * Episode 41 "মন খারাপ হলে কী বলি?" from Gemini clips (scene numbers follow episodes/ep41-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP41_SCENE_COUNT = 7;

export const EP41_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Umayer finishes his tower, Safa knocks it over, then he speaks; a sob after 9.4s is cut.
  2: [
    {type: 'say', who: 'umayer', text: 'না! আমার টাওয়ার ভেঙে গেল!', from: 0.7, to: 0.91, top: 880},
  ],
  // Bubbles sit higher so the source note below does not touch them; an extra sound at 9.1s is cut.
  3: [
    {type: 'say', who: 'ammu', text: 'মন খারাপ হলেও বলি,\nআলহামদুলিল্লাহি আলা কুল্লি হাল।', from: 0.27, to: 0.61, top: 730},
    {type: 'say', who: 'ammu', text: 'সব অবস্থায়\nআল্লাহর শুকরিয়া!', from: 0.63, to: 0.84, top: 730},
    {type: 'footnote', text: 'ইবনে মাজাহ ৩৮০৩'},
  ],
  // Two parts in turns, then both say it together; the end after 7.9s is cut at the user's request. The smaller panel keeps clear of his cap.
  4: [
    {type: 'dua', mode: 'broken', from: 0, to: 0.53, pop: true, align: 'right', scale: 0.48, times: [0.02, 0.287]},
    {type: 'dua', mode: 'full', from: 0.53, showMeaning: true, pop: false, align: 'right', scale: 0.48},
  ],
  // Umayer on the left, Safa on the right; the panel sits between them.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.1, to: 0.23},
    {type: 'repeat', parts: [0.356, 0.644], until: 1, align: 'center', scale: 0.42},
  ],
  6: [
    {type: 'say', who: 'umayer', text: 'আলহামদুলিল্লাহি আলা কুল্লি হাল!\nসাফা, চলো আবার বানাই!', from: 0.16, to: 0.56, top: 830},
    {type: 'say', who: 'safa', text: 'হ্যাঁ!', from: 0.6, to: 0.73, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep41Clips = clips as Record<string, SceneMedia>;

export const EP41_CONFIG: ClipConfig = {
  number: 41,
  title: 'মন খারাপ হলে কী বলি?',
  dua: {
    name: 'মন খারাপ হলে',
    arabic: 'الْحَمْدُ لِلَّهِ عَلَى كُلِّ حَالٍ',
    parts: ['আলহামদুলিল্লাহি', 'আলা কুল্লি হাল'],
    meaning: 'সব অবস্থায় আল্লাহর প্রশংসা',
    source: 'ইবনে মাজাহ ৩৮০৩',
  },
  previousDua: EP40_CONFIG.dua,
  sceneCount: EP41_SCENE_COUNT,
  clips: ep41Clips,
  overlays: EP41_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.8, 9.3],
    3: [2.0, 8.7],
    4: [0, 7.9],
    5: [0.8, 9.0],
    6: [1.2, 9.9],
    7: [3.8, 8.6],
  },
};
