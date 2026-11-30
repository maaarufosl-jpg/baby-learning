// Optional: real video clips that replace a reel's drawn scenes.
//   Clips: public/clips/<reel>/scene1.mp4, scene2.mp4, … (mp4/mov/webm; only the number matters), up to 15 s each
// Clips become 1080x1920, 30 fps H.264, at most 15 s, with loudness-matched natural sound in _ready/.
// Usage: node scripts/attach.mjs reel01
import {execFileSync} from 'node:child_process';
import {existsSync, mkdirSync, readdirSync} from 'node:fs';
import {join} from 'node:path';
import {duration, readMedia, reelArg, writeMedia} from './lib.mjs';

const reel = await reelArg();
const media = readMedia();
const entry = (media[reel.id] ??= {});
entry.clips = {};

const clipDir = join('public', 'clips', reel.id);
if (existsSync(clipDir)) {
  const ready = join(clipDir, '_ready');
  mkdirSync(ready, {recursive: true});
  for (const name of readdirSync(clipDir).sort()) {
    const m = name.match(/(\d+)/);
    if (!m || name.startsWith('_') || !/\.(mp4|mov|webm|mkv|m4v)$/i.test(name)) continue;
    const n = Number(m[1]);
    const src = join(clipDir, name);
    const out = join(ready, `scene${n}.mp4`);
    const hasAudio = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'a', '-show_entries', 'stream=index', '-of', 'csv=p=0', src]).toString().trim() !== '';
    const args = ['-loglevel', 'error', '-y', '-i', src];
    if (!hasAudio) args.push('-f', 'lavfi', '-i', 'anullsrc=r=48000:cl=stereo');
    args.push(
      '-t', '15',
      '-vf', 'scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p',
      ...(hasAudio ? ['-af', 'loudnorm=I=-20:TP=-2:LRA=11'] : ['-shortest']),
      '-c:v', 'libx264', '-preset', 'medium', '-crf', '18', '-c:a', 'aac', '-b:a', '192k', '-ar', '48000', out,
    );
    execFileSync('ffmpeg', args);
    // when the sound last rises above a quiet level: for Gemini-voiced clips, where the speech ends
    const raw = execFileSync('ffmpeg', ['-loglevel', 'error', '-i', out, '-vn', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], {maxBuffer: 1 << 26});
    const pcm = new Int16Array(raw.buffer, raw.byteOffset, Math.floor(raw.length / 2));
    const levels = [];
    for (let i = 0; i + 800 <= pcm.length; i += 800) {
      let sum = 0;
      for (let j = i; j < i + 800; j++) sum += pcm[j] * pcm[j];
      levels.push(20 * Math.log10(Math.sqrt(sum / 800) / 32768 + 1e-9));
    }
    // loudnorm can lift quiet ambience above -35 dB, so also stay within 12 dB of the loudest moment (the voice)
    const quiet = Math.max(-35, Math.max(...levels) - 12);
    let soundEnd = 0;
    levels.forEach((db, k) => { if (db > quiet) soundEnd = (k + 1) * 0.1; });
    entry.clips[n] = {file: `clips/${reel.id}/_ready/scene${n}.mp4`, seconds: duration(out), soundEnd: Math.round(soundEnd * 100) / 100};
    console.log(`scene ${n}: ${name} -> ${entry.clips[n].seconds}s${hasAudio ? '' : ' (no sound in clip)'}`);
  }
}

writeMedia(media);
const missing = reel.scenes.map((_, i) => i + 1).filter((n) => !entry.clips[n]);
console.log(missing.length ? `${reel.id}: still waiting for scene ${missing.join(', ')}.` : `${reel.id}: all ${reel.scenes.length} scene(s) ready.`);
