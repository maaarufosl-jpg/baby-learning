import clips from './ep50.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP49_CONFIG} from './ep49-clips';

/**
 * Episode 50 "কুরআন পড়ার আগে কী বলি?" from Gemini clips (scene numbers follow episodes/ep50-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP50_SCENE_COUNT = 7;

export const EP50_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // After wudu Umayer sits at the closed book on its stand (the cover shows only an ornament, no letters); Ma answers.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমি অজু করেছি!\nএবার কুরআন পড়বো।', from: 0.22, to: 0.55, top: 830},
    {type: 'say', who: 'ammu', text: 'মাশাআল্লাহ! কুরআন পড়ার আগে\nদুটো কথা বলি।', from: 0.57, to: 0.93, top: 830},
  ],
  // Cropped closer so the empty book stand in front of Ma is gone (original in assets/scene-originals/ep50). Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'কুরআন পড়ার আগে বলি,\nআউযু বিল্লাহি মিনাশ শাইতানির রাজিম,', from: 0.11, to: 0.53, top: 730},
    {type: 'say', who: 'ammu', text: 'বিসমিল্লাহির রাহমানির রাহিম।', from: 0.54, to: 0.83, top: 730},
    {type: 'footnote', text: 'সূরা নাহল ১৬:৯৮'},
  ],
  // Umayer's first part came out garbled ("...মিনাশ শীম"); the _ready file carries his correct take from scene 5 (music removed), that moment slowed slightly to fit. Original in assets/scene-originals/ep50.
  4: [
    {type: 'dua', mode: 'broken', from: 0.03, to: 1, pop: true, align: 'right', scale: 0.5, times: [0.046, 0.565]},
  ],
  // Background music removed with demucs (original in assets/scene-originals/ep50). Umayer left, Safa smiling right; small panel top centre.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.11, to: 0.21},
    {type: 'repeat', parts: [0.25, 0.68], until: 1, align: 'center', scale: 0.37},
  ],
  // Safa toddles over, Umayer says both parts, Safa says Bismillah. A second, stray word after 8.8s is cut.
  6: [
    {type: 'say', who: 'umayer', text: 'আউযু বিল্লাহি মিনাশ শাইতানির রাজিম,\nবিসমিল্লাহির রাহমানির রাহিম।', from: 0.32, to: 0.77, top: 830},
    {type: 'say', who: 'safa', text: 'বিসমিল্লাহ!', from: 0.79, to: 0.87, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep50Clips = clips as Record<string, SceneMedia>;

export const EP50_CONFIG: ClipConfig = {
  number: 50,
  title: 'কুরআন পড়ার আগে কী বলি?',
  dua: {
    name: 'কুরআন পড়ার আগে',
    arabic: 'أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ، بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ',
    parts: ['আউযু বিল্লাহি মিনাশ শাইতানির রাজিম', 'বিসমিল্লাহির রাহমানির রাহিম'],
    meaning: 'আমি বিতাড়িত শয়তান থেকে আল্লাহর আশ্রয় চাই; পরম দয়ালু, অতি দয়াময় আল্লাহর নামে',
    source: 'সূরা নাহল ১৬:৯৮',
  },
  previousDua: EP49_CONFIG.dua,
  sceneCount: EP50_SCENE_COUNT,
  clips: ep50Clips,
  overlays: EP50_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.5, 9.5],
    3: [0.9, 8.4],
    4: [0.2, 10.7],
    5: [0.9, 10.0],
    6: [0.8, 8.8],
    7: [3.8, 8.6],
  },
};
