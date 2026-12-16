import clips from './ep65.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP64_CONFIG} from './ep64-clips';

/**
 * Episode 65 "আল্লাহর কাছে কী কী চাই?" from Gemini clips (scene numbers follow episodes/ep65-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP65_SCENE_COUNT = 6;

export const EP65_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // New opener: the riddle. Umayer asks the viewer, then waits with a finger on his chin while ৩-২-১ counts down. A low hum under it is removed.
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, নামাজ শেষে\nআল্লাহর কাছে কী কী চাই?', from: 0.11, to: 0.585, top: 830},
    {type: 'countdown', from: 0.59, to: 0.89, x: 1480, y: 470},
  ],
  // Baba teaches with Umayer and Safa beside him; Safa listens quietly. Voices only.
  3: [
    {type: 'say', who: 'abbu', text: 'নামাজ শেষে বলি, আল্লাহুম্মাগফিরলি,\nওয়ারহামনি,', from: 0.11, to: 0.56, top: 730},
    {type: 'say', who: 'abbu', text: 'ওয়াহদিনি, ওয়া আফিনি,\nওয়ারযুকনি।', from: 0.56, to: 0.95, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২৬৯৭'},
  ],
  // Baba says each part, Umayer repeats it. The parts came out mixed up (Umayer's "warhamni" and Baba's "warzuqni" were missing), so they are re-laid
  // in strict turns: Baba from this scene and scene 3, Umayer from scene 5 and this scene; the picture is slowed to fit (original in assets/scene-originals/ep65).
  4: [
    {type: 'dua', mode: 'broken', from: 0.05, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.079, 0.481]},
  ],
  // Your turn, in the scene itself: after each part a "তোমার পালা" chip fills while the viewer speaks (the pauses are slow-motion holds), then Safa's Amin.
  // Umayer's clipped "wa 'afini" is replaced with his full part two from scene 4; music removed (original in assets/scene-originals/ep65).
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.06, to: 0.16},
    {type: 'repeat', parts: [0.17, 0.517], until: 0.517, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.369, to: 0.515},
    {type: 'turn', from: 0.711, to: 0.859},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.865, to: 0.96, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep58Clips = clips as Record<string, SceneMedia>;

export const EP65_CONFIG: ClipConfig = {
  number: 65,
  title: 'আল্লাহর কাছে কী কী চাই?',
  dua: {
    name: 'আল্লাহর কাছে চাওয়া',
    arabic: 'اللَّهُمَّ اغْفِرْ لِي وَارْحَمْنِي وَاهْدِنِي وَعَافِنِي وَارْزُقْنِي',
    parts: ['আল্লাহুম্মাগফিরলি, ওয়ারহামনি', 'ওয়াহদিনি, ওয়া আফিনি, ওয়ারযুকনি'],
    meaning: 'হে আল্লাহ, আমাকে ক্ষমা করো, রহম করো, হেদায়েত দাও, সুস্থতা দাও, রিযিক দাও',
    source: 'সহিহ মুসলিম ২৬৯৭',
  },
  previousDua: EP64_CONFIG.dua,
  sceneCount: EP65_SCENE_COUNT,
  clips: ep58Clips,
  overlays: EP65_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.9, 9.2],
    3: [0.9, 9.6],
    4: [0.7, 13.2],
    5: [0.6, 13.0],
    6: [3.8, 8.6],
  },
};
