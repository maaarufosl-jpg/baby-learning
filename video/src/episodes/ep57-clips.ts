import clips from './ep57.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP56_CONFIG} from './ep56-clips';

/**
 * Episode 57 "আমার রব আল্লাহ" from Gemini clips (scene numbers follow episodes/ep57-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP57_SCENE_COUNT = 7;

export const EP57_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Evening veranda: Umayer marvels at the sunset sky; Ma says our Rabb is Allah.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, এত সুন্দর আকাশ\nকে বানিয়েছেন?', from: 0.12, to: 0.42, top: 830},
    {type: 'say', who: 'ammu', text: 'আমাদের রব আল্লাহ! চলো,\nএকটা সুন্দর কথা বলি।', from: 0.43, to: 0.87, top: 830},
  ],
  // Ma teaches on the bench, hand on her chest. Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'চলো বলি, রাদিতু\nবিল্লাহি রব্বা,', from: 0.11, to: 0.42, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া বিল ইসলামি দীনা,\nওয়া বি মুহাম্মাদিন রাসুলা।', from: 0.42, to: 0.92, top: 730},
    {type: 'footnote', text: 'আবু দাউদ ১৫২৯'},
  ],
  // Ma says each part, Umayer repeats it. The second part came out broken, so from there Ma's parts come from scene 3 and Umayer's from scene 5, the video slowed to fit (original in assets/scene-originals/ep57).
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.39, times: [0.099, 0.382, 0.682]},
  ],
  // Umayer left, Safa smiling right; small panel top right.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.05, to: 0.17},
    {type: 'repeat', parts: [0.218, 0.55, 0.787], until: 1, align: 'right', scale: 0.31},
  ],
  // Sunset bench: Umayer teaches Safa; he skipped "wa bil", so his part from scene 5 is set in, that moment slowed to fit (original in assets/scene-originals/ep57). Safa says Alhamdulillah.
  6: [
    {type: 'say', who: 'umayer', text: 'রাদিতু বিল্লাহি রব্বা,\nওয়া বিল ইসলামি দীনা,\nওয়া বি মুহাম্মাদিন রাসুলা।', from: 0.305, to: 0.815, top: 700},
    {type: 'say', who: 'safa', text: 'আলহামদুলিল্লাহ!', from: 0.84, to: 0.96, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep57Clips = clips as Record<string, SceneMedia>;

export const EP57_CONFIG: ClipConfig = {
  number: 57,
  title: 'আমার রব আল্লাহ',
  dua: {
    name: 'আমার রব আল্লাহ',
    arabic: 'رَضِيتُ بِاللَّهِ رَبًّا وَبِالْإِسْلَامِ دِينًا وَبِمُحَمَّدٍ\u00A0رَسُولًا',
    parts: ['রাদিতু বিল্লাহি রব্বা', 'ওয়া বিল ইসলামি দীনা', 'ওয়া বি মুহাম্মাদিন রাসুলা'],
    meaning: 'আমি খুশি মনে মেনে নিলাম: আল্লাহ আমার রব, ইসলাম আমার দ্বীন, আর মুহাম্মাদ (সা.) আমার রাসুল',
    source: 'আবু দাউদ ১৫২৯; মুসলিম ১৮৮৪',
  },
  previousDua: EP56_CONFIG.dua,
  sceneCount: EP57_SCENE_COUNT,
  clips: ep57Clips,
  overlays: EP57_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.8, 9.2],
    3: [0.8, 9.6],
    4: [0.8, 13.0],
    5: [0.3, 10.05],
    6: [2.2, 10.75],
    7: [3.8, 8.6],
  },
};
