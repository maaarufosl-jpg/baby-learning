import type {Card, Reel, Say} from './types';

/** Audio made for a reel, keyed by "<step>-<sound>" (1-based); written by scripts/narrate.mjs and scripts/quran.mjs. */
export type ReelMedia = {
  clips?: Record<string, {file: string; seconds: number; soundEnd?: number}>;
  audio?: Record<string, {file: string; seconds: number}>;
};

export const soundKey = (step: number, sound: number) => `${step + 1}-${sound + 1}`;
export const isQuran = (s: Say): s is {quran: string; words?: [number, number]; ms?: [number, number]} => 'quran' in s;
export const isHadithArabic = (s: Say): s is {hadithArabic: string} => 'hadithArabic' in s;

export const START = 0.4;
const GAP = 0.35;
const HOLD = 0.6;
const STEP_GAP = 0.35;
/** After the last text the scene fades out and the page name shows for about 1.5 s (no follow card). */
export const OUTRO_SECONDS = 2.4;
export const CROSSFADE = 0.6;

/** Rough length before the audio exists, so previews and docs still have a timeline. */
const estimate = (s: Say) => (isQuran(s) ? 4 : isHadithArabic(s) ? 0.5 + [...s.hadithArabic].length * 0.07 : 0.4 + [...s.voice].length * 0.085);

export type Timeline = {
  cards: Card[];
  /** `arabic` marks recitation or hadith Arabic, under which the nature sound almost disappears. */
  sounds: {at: number; seconds: number; file?: string; quran: boolean; arabic: boolean; text: string}[];
  /** When the last text ends (the fade-out starts), and the whole length, in seconds. */
  endAt: number;
  total: number;
  /** Length of each scene (consecutive scenes overlap by CROSSFADE). */
  sceneSeconds: number;
  /** Gemini-voiced reels: where each clip starts and how long it is. */
  scenesAt?: {from: number; seconds: number}[];
};

const sayText = (s: Say) => (isQuran(s) ? `${s.quran}${s.words ? ` (শব্দ ${s.words[0]}–${s.words[1]})` : ''}` : isHadithArabic(s) ? s.hadithArabic : s.voice);

/** Lays the steps out one after another, each as long as its sounds. */
export const buildTimeline = (reel: Reel, media: ReelMedia = {}): Timeline => {
  const cards: Card[] = [];
  const sounds: Timeline['sounds'] = [];
  if (reel.geminiVoice) {
    // one step per clip, each as long as its clip (8 s until it arrives), clips overlapping by CROSSFADE
    const scenesAt: {from: number; seconds: number}[] = [];
    let from = 0;
    reel.steps.forEach((step, si) => {
      // a clip with Gemini's voice is cut a moment after the speech ends, so no long silence follows
      const clip = media.clips?.[String(si + 1)];
      const spoken = reel.scenes[si]?.voice && clip?.soundEnd;
      // from reel 51 on, nothing lingers after its sound: a voiced clip ends just after the voice (unless its text needs a little
      // longer to read), a recited part ends just after the recitation, and a silent text-only part lasts as long as its text
      // takes to read; earlier reels keep their original timing
      const tight = reel.number >= 51;
      const chars = step.lines.filter((l) => l.style === 'body' || l.style === 'note').reduce((n, l) => n + [...l.text].length, 0);
      const read = chars ? 1.5 + chars * 0.05 : 3;
      const seconds = !clip
        ? 8
        : !tight
          ? spoken
            ? Math.min(clip.seconds, Math.max(5, clip.soundEnd! + 1.8))
            : clip.seconds
          : spoken
            ? Math.min(clip.seconds, Math.max(4, clip.soundEnd! + 0.8, Math.min(read, clip.soundEnd! + 3)))
            : step.say.length
              ? 0
              : Math.max(4, read);
      scenesAt.push({from, seconds});
      const starts: number[] = [];
      let at = from + 0.4;
      step.say.forEach((s, k) => {
        const m = media.audio?.[soundKey(si, k)];
        const len = m?.seconds ?? estimate(s);
        starts.push(at);
        sounds.push({at, seconds: len, file: m?.file, quran: isQuran(s), arabic: true, text: sayText(s)});
        at += len + GAP;
      });
      // a recitation longer than its clip stretches the scene (the clip is slowed to fit, down to 0.7x for a voiced clip, 0.3x for a silent one)
      const to = tight ? Math.max(from + seconds, step.say.length ? at - GAP + 0.8 : from) : Math.max(from + seconds, at - GAP + 0.6);
      scenesAt[si].seconds = to - from;
      cards.push({from: from + 0.2, to: to - 0.2, lines: step.lines.map((l) => ({...l, at: Math.min((l.with !== undefined ? starts[l.with] ?? from : from + 0.2) + (l.delay ?? 0), to - 1)}))});
      from = to - CROSSFADE;
    });
    const endAt = from + CROSSFADE;
    return {cards, sounds, endAt, total: endAt + OUTRO_SECONDS, sceneSeconds: 8, scenesAt};
  }
  let t = START;
  reel.steps.forEach((step, si) => {
    const from = t;
    let at = from + (step.lead ?? 0.2);
    const starts: number[] = [];
    step.say.forEach((s, k) => {
      const m = media.audio?.[soundKey(si, k)];
      const seconds = m?.seconds ?? estimate(s);
      starts.push(at);
      sounds.push({at, seconds, file: m?.file, quran: isQuran(s), arabic: isQuran(s) || isHadithArabic(s), text: sayText(s)});
      at += seconds + GAP;
    });
    const to = Math.max(at - GAP + (step.hold ?? HOLD), from + 2.5);
    cards.push({
      from,
      to,
      lines: step.lines.map((l) => ({...l, at: Math.min((l.with !== undefined ? starts[l.with] ?? from : from) + (l.delay ?? 0), to - 0.8)})),
    });
    t = to + STEP_GAP;
  });
  const endAt = t;
  const total = endAt + OUTRO_SECONDS;
  const n = reel.scenes.length;
  return {cards, sounds, endAt, total, sceneSeconds: (total + (n - 1) * CROSSFADE) / n};
};
