/** Builds a copy-paste Gemini (Veo) prompt with the fixed safety rules at the end. */
export const veo = (subject: string, sounds: string, seconds = 8) =>
  [
    `PORTRAIT video, aspect ratio 9:16 (vertical, taller than wide, like a phone reel), ${seconds} seconds, photorealistic cinematic nature footage.`,
    subject,
    'Very slow, calm camera movement. Soft natural light, peaceful mood, gentle colours.',
    'Keep the middle of the frame soft and uncluttered so text can be placed over it.',
    `Audio: only natural sounds — ${sounds}.`,
    'No people, no animals, no birds or insects visible, no faces, no hands, no buildings, no text, no logos, no watermark, no music, no voice, only natural sounds. Make it vertical 9:16, not landscape.',
  ].join(' ');

/**
 * A Gemini (Veo) prompt whose clip also carries the Bengali narration: a soft male voiceover (nobody on screen).
 * Used for reels where Gemini makes the voice; Quran recitation is never asked of Gemini.
 */
/**
 * The narrator the user chose (reel 25, clip 3): a soft young boy's voice, fairly high (about 250 Hz), calm and warm.
 * Described the same way in every prompt so Gemini's voice stays as close to it as possible.
 */
export const VOICE =
  'only ONE voice in the whole clip, a single narrator and never a second voice: a little Bangladeshi boy of about 8, with a small, sweet, high childlike voice, calm, warm and kind, smiling slightly, never an adult, man or woman, never robotic';

export const veoVoice = (subject: string, sounds: string, line: string) =>
  [
    'PORTRAIT video, aspect ratio 9:16 (vertical, taller than wide, like a phone reel), 8 seconds, photorealistic cinematic nature footage.',
    subject,
    'Very slow, calm camera movement. Soft natural light, peaceful mood, gentle colours.',
    'Keep the middle of the frame soft and uncluttered so text can be placed over it.',
    `NARRATOR VOICE: A YOUNG CHILD, a little boy about 8 years old, with a clearly childlike, high-pitched voice. NOT an adult man, NOT an adult woman. Audio: soft natural sounds (${sounds}) and ${VOICE}, speaking slowly and clearly in Bengali as a voiceover with no one on screen, starting after one second and saying exactly: "${line}" The same little boy says the whole line; no other voice speaks. Remember: the voice must sound like a small child.`,
    'No people, no animals, no birds or insects visible, no faces, no hands, no buildings, no text, no subtitles, no logos, no watermark, no music. Make it vertical 9:16, not landscape.',
  ].join(' ');
