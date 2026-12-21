import clips from './ep70.clips.json';
import type {ClipConfig, ClipOverlay, SceneMedia} from './clip-types';
import {EP69_CONFIG} from './ep69-clips';

/**
 * Episode 70 "সুস্থ থাকতে আল্লাহর কাছে কী চাই?" from Gemini clips (scene numbers follow episodes/ep70-gemini-copy.md).
 * Times are fractions of the whole clip (0 = start, 1 = end), before trimming.
 */
export const EP70_SCENE_COUNT = 6;

export const EP70_OVERLAYS: Record<number, ClipOverlay[]> = {
  // The short shared opener: the salam, then the recap.
  1: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!', from: 0.08, to: 0.55, top: 860},
    {type: 'recap', from: 0.45, to: 1},
  ],
  // Riddle in close-up on a sunny morning; ৩-২-১ counts down on the right. Zoomed in slightly to drop a wall picture at the top.
  2: [
    {type: 'say', who: 'umayer', text: 'বলো তো, সুস্থ থাকতে\nআল্লাহর কাছে কী চাই?', from: 0.12, to: 0.51, top: 830},
    {type: 'countdown', from: 0.54, to: 0.84, x: 1560, y: 430},
  ],
  // Baba teaches with Umayer and Safa beside him.
  3: [
    {type: 'say', who: 'abbu', text: 'সুস্থ থাকতে বলি,\nআল্লাহুম্মা ইন্নি', from: 0.23, to: 0.64, top: 730},
    {type: 'say', who: 'abbu', text: 'আসআলুকাল আফিয়াহ।', from: 0.64, to: 0.83, top: 730},
    {type: 'footnote', text: 'আবু দাউদ ৫০৭৪; ইবনে মাজাহ ৩৮৭১'},
  ],
  // Baba says each part, Umayer repeats it.
  4: [
    {type: 'dua', mode: 'broken', from: 0.07, to: 1, pop: true, align: 'right', scale: 0.46, times: [0.11, 0.44]},
  ],
  // Your turn: the pause after part one is held to two seconds; a wall picture is covered (original in assets/scene-originals/ep70). Safa's Amin closes it.
  5: [
    {type: 'say', who: 'umayer', text: 'এবার তোমার পালা!', from: 0.1, to: 0.2},
    {type: 'repeat', parts: [0.23, 0.56], until: 0.56, align: 'right', scale: 0.46},
    {type: 'turn', from: 0.385, to: 0.55},
    {type: 'turn', from: 0.71, to: 0.87},
    {type: 'say', who: 'safa', text: 'আমিন!', from: 0.875, to: 0.95, top: 880},
  ],
  // Episode 7's goodbye stands in for this episode's own: same outfits, kept from the salam on.
  6: [
    {type: 'say', who: 'everyone', text: 'আসসালামু আলাইকুম!\nপরের পর্বে দেখা হবে!', from: 0.39, to: 0.8},
    {type: 'card', from: 0.38},
  ],
};

export const ep70Clips = clips as Record<string, SceneMedia>;

export const EP70_CONFIG: ClipConfig = {
  number: 70,
  title: 'সুস্থ থাকতে আল্লাহর কাছে কী চাই?',
  dua: {
    name: 'সুস্থ থাকতে',
    arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَافِيَةَ',
    parts: ['আল্লাহুম্মা ইন্নি', 'আসআলুকাল আফিয়াহ'],
    meaning: 'হে আল্লাহ, আমি তোমার কাছে সুস্থতা আর নিরাপত্তা চাই',
    source: 'আবু দাউদ ৫০৭৪; ইবনে মাজাহ ৩৮৭১',
  },
  previousDua: EP69_CONFIG.dua,
  sceneCount: EP70_SCENE_COUNT,
  clips: ep70Clips,
  overlays: EP70_OVERLAYS,
  // The opening greeting is a short cut of episode 1's first scene (public/clips/shared/opener.mp4).
  borrowClip: {1: {file: 'clips/shared/opener.mp4', seconds: 4.1}, 6: {file: 'clips/ep07/_ready/scene10.mp4', seconds: 10.1}},
  introSeconds: 2.5,
  // Seconds of each Gemini clip to keep, so the episode stays short.
  trim: {
    2: [0.9, 9.0],
    3: [2.0, 9.6],
    4: [0.8, 8.1],
    5: [0.9, 11.3],
    6: [3.8, 8.6],
  },
};
