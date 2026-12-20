import clips from './ep68.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP67_CONFIG} from './ep67-clips';

/**
 * Episode 68 "বাবা-মায়ের জন্য মাফ চাইতে কী বলি?" from Gemini clips (scene numbers follow episodes/ep68-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP68_SCENE_COUNT = 6;

export const EP68_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riddle in close-up by lamplight; ৩-২-১ counts down on the right. A wall picture is covered and a hum removed (original in assets/scene-originals/ep68).
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, বাবা-মায়ের জন্য\nমাফ চাইতে কী বলি?', from: 0.13, to: 0.55, top: 830},
    {type: 'countdown', from: 0.58, to: 0.88, x: 1560, y: 430},
  ],
  // Ma teaches with Umayer and Safa beside her, then hugs them. Voices only.
  3: [
    {type: 'say', who: 'ammu', text: 'বাবা-মায়ের জন্য মাফ চাইতে বলি,\nরাব্বানাগফিরলি', from: 0.15, to: 0.64, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া লিওয়ালিদাইয়া।', from: 0.64, to: 0.85, top: 730},
    {type: 'footnote', text: 'সূরা ইবরাহিম ১৪:৪১'},
  ],
  // Ma says each part, Umayer repeats it. Voices only.
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.11, 0.42]},
  ],
  // Your turn: the long silence came before part one, so it is shortened and two-second holds are put after each part; Safa's Amin closes it.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.04, to: 0.17},
    {type: 'repeat', parts: [0.19, 0.509], until: 0.509, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.332, to: 0.504},
    {type: 'turn', from: 0.655, to: 0.823},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.83, to: 0.92, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP68_CONFIG: ClipConfig = {
  number: 68,
  title: 'বাবা-মায়ের জন্য মাফ চাইতে কী বলি?',
  dua: {
    name: 'বাবা-মায়ের জন্য',
    arabic: 'رَبَّنَا اغْفِرْ لِي وَلِوَالِدَيَّ',
    parts: ['রাব্বানাগফিরলি', 'ওয়া লিওয়ালিদাইয়া'],
    meaning: 'হে আমাদের রব, আমাকে আর আমার বাবা-মাকে ক্ষমা করো',
    source: 'সূরা ইবরাহিম ১৪:৪১',
  },
  previousDua: EP67_CONFIG.dua,
  sceneCount: EP68_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP68_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.9, 9.3],
    3: [1.1, 9.4],
    4: [0.8, 7.6],
    5: [0.3, 11.0],
    6: [3.8, 8.6],
  },
};
