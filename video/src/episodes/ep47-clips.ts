import clips from './ep47.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP46_CONFIG} from './ep46-clips';

/**
 * Episode 47 "অজুর পরে কী বলি?" from Gemini clips (scene numbers follow episodes/ep47-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP47_SCENE_COUNT = 7;

export const EP47_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Regenerated on the veranda (the first take was set in a bathroom; kept in assets/scene-originals/ep47). Umayer finishes wudu; Ma dries his face with the towel as she answers.
  2: [
    {type: 'say', who: 'umayer', text: 'মা, আমার অজু শেষ!', from: 0.23, to: 0.45, top: 880},
    {type: 'say', who: 'ammu', text: 'মাশাআল্লাহ!\nঅজুর পরে একটা সুন্দর দোয়া বলি।', from: 0.53, to: 0.9, top: 780},
  ],
  // Bubbles sit higher so the source note below does not touch them.
  3: [
    {type: 'say', who: 'ammu', text: 'অজুর পরে বলি,\nআশহাদু আল্লা ইলাহা ইল্লাল্লাহ,', from: 0.11, to: 0.53, top: 730},
    {type: 'say', who: 'ammu', text: 'ওয়া আশহাদু আন্না মুহাম্মাদান\nআবদুহু ওয়া রাসুলুহ।', from: 0.54, to: 0.9, top: 730},
    {type: 'footnote', text: 'সহিহ মুসলিম ২৩৪'},
  ],
  // Two parts in turns (the second shown as two lines so it fits the panel); Umayer is still finishing at the very end of the clip, so nothing is cut there.
  4: [
    {type: 'dua', mode: 'broken', from: 0.1, to: 1, pop: true, align: 'right', scale: 0.5, hideArabic: true, times: [0.129, 0.653, 0.76]},
  ],
  // Umayer on the left, Safa on the right; the small panel sits top centre, between their heads.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তুমি বলো!', from: 0.12, to: 0.22},
    {type: 'repeat', parts: [0.327, 0.612, 0.784], until: 1, align: 'center', scale: 0.4},
  ],
  // Umayer says the first part, Safa answers with the whole kalima (not a lone "ইল্লাল্লাহ"); a stray sound after 8s is cut.
  6: [
    {type: 'say', who: 'umayer', text: 'আশহাদু আল্লা ইলাহা ইল্লাল্লাহ।', from: 0.07, to: 0.39, top: 880},
    {type: 'say', who: 'safa', text: 'লা ইলাহা ইল্লাল্লাহ!', from: 0.42, to: 0.76, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  7: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep47Clips = clips as Record<string, SceneMedia>;

export const EP47_CONFIG: ClipConfig = {
  number: 47,
  title: 'অজুর পরে কী বলি?',
  dua: {
    name: 'অজুর পরের দোয়া',
    arabic: 'أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا اللَّهُ وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُولُهُ',
    parts: ['আশহাদু আল্লা ইলাহা ইল্লাল্লাহ', 'ওয়া আশহাদু আন্না মুহাম্মাদান', 'আবদুহু ওয়া রাসুলুহ'],
    meaning: 'আমি সাক্ষ্য দিই আল্লাহ ছাড়া কোনো মাবুদ নেই, আর মুহাম্মদ (সা.) তাঁর বান্দা ও রাসুল',
    source: 'সহিহ মুসলিম ২৩৪',
  },
  previousDua: EP46_CONFIG.dua,
  sceneCount: EP47_SCENE_COUNT,
  clips: ep47Clips,
  overlays: EP47_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 7: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [1.5, 9.3],
    3: [1.0, 9.2],
    4: [1.0, 10.1],
    5: [1.0, 10.1],
    6: [0.3, 7.9],
    7: [3.8, 8.6],
  },
};
