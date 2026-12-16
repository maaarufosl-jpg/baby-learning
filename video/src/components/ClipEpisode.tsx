import React, {createContext, useContext} from 'react';
import {AbsoluteFill, Html5Audio, Img, interpolate, OffthreadVideo, Sequence, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {EP01_CONFIG} from '../episodes/ep01-clips';
import type {ClipConfig, ClipOverlay, SceneMedia} from '../episodes/clip-types';
import {getLayout} from '../layout';
import {colors} from '../theme';
import {toBn} from './Episode';
import {DuaPanel, Footnote, QuestionMark, RiddleCountdown, SilencePrompt, SpeechBubble, Star, TEXT_FONT, Title, TurnPrompt} from './Overlays';

const PLACEHOLDER_SECONDS = 3;

const Cfg = createContext<ClipConfig>(EP01_CONFIG);
const useCfg = () => useContext(Cfg);
const INTRO_SECONDS = 3.5;

/** Dua panels over full-frame artwork are drawn smaller and higher so they don't cover the characters' faces. */
const Compact: React.FC<{children: React.ReactNode; align?: 'center' | 'right' | 'left'; scale?: number}> = ({children, align = 'center', scale}) => (
  <AbsoluteFill
    style={{
      transform:
        align === 'right'
          ? `translate(-40px, -72px) scale(${scale ?? 0.6})`
          : align === 'left'
            ? `translate(40px, -72px) scale(${scale ?? 0.6})`
            : `translateY(-72px) scale(${scale ?? 0.62})`,
      transformOrigin: align === 'right' ? '100% 0%' : align === 'left' ? '0% 0%' : '50% 0%',
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Scenes in order: own video clip, own image, a borrowed image, or a placeholder. */
export const clipScenes = (fps: number, cfg: ClipConfig = EP01_CONFIG) =>
  Array.from({length: cfg.sceneCount}, (_, i) => {
    const n = i + 1;
    const own = cfg.clips[String(n)] ?? cfg.borrowClip?.[n];
    const fb = cfg.fallbackImage?.[n];
    const borrowed = !own && fb ? cfg.clips[String(fb)] : undefined;
    const media: SceneMedia | undefined = own ?? (borrowed?.image ? {image: borrowed.image} : undefined);
    const seconds = media?.file ? media.seconds ?? PLACEHOLDER_SECONDS : cfg.imageSeconds?.[n] ?? PLACEHOLDER_SECONDS;
    const li = cfg.leadIn?.[n];
    const lead = media?.file && li ? Math.round(li.seconds * fps) : 0;
    const full = Math.round(seconds * fps);
    const cut = media?.file ? cfg.trim?.[n] : undefined;
    const skip = cut ? Math.round(cut[0] * fps) : 0;
    const kept = cut ? Math.min(full, Math.round(cut[1] * fps)) - skip : full;
    return {n, media, lead, skip, full, frames: lead + kept};
  });

const introFramesOf = (fps: number, cfg: ClipConfig) => Math.round((cfg.introSeconds ?? INTRO_SECONDS) * fps);
const teaserFramesOf = (fps: number, cfg: ClipConfig) => (cfg.teaser ? Math.round((cfg.teaser.to - cfg.teaser.from) * fps) : 0);

export const clipEpisodeFrames = (fps: number, cfg: ClipConfig = EP01_CONFIG) =>
  teaserFramesOf(fps, cfg) + introFramesOf(fps, cfg) + clipScenes(fps, cfg).reduce((s, c) => s + c.frames, 0);

/** The teaser before the title card: a moment from one scene, with its sound and an optional speech bubble. */
const Teaser: React.FC<{frames: number}> = ({frames}) => {
  const cfg = useCfg();
  const {fps, width, height} = useVideoConfig();
  const frame = useCurrentFrame();
  const t = cfg.teaser!;
  const media = cfg.clips[String(t.scene)];
  const fadeOut = interpolate(frame, [frames - 6, frames], [0, 1], {extrapolateLeft: 'clamp'});
  return (
    <AbsoluteFill style={{background: colors.cream}}>
      {media?.file && <OffthreadVideo src={staticFile(media.file)} startFrom={Math.round(t.from * fps)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />}
      {t.say && <SpeechBubble speech={{who: t.say.who, text: t.say.text}} layout={getLayout(width, height)} top={880} />}
      {fadeOut > 0 && <AbsoluteFill style={{background: colors.cream, opacity: fadeOut}} />}
    </AbsoluteFill>
  );
};

/** Opening card: series logo and episode name above the four characters. */
const IntroCard: React.FC<{frames: number}> = ({frames}) => {
  const cfg = useCfg();
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const layout = getLayout(width, height);
  const fadeOut = interpolate(frame, [frames - 10, frames], [0, 1], {extrapolateLeft: 'clamp'});
  const rise = interpolate(frame, [0, 24], [40, 0], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg, ${colors.sky} 0%, ${colors.cream} 60%)`}}>
      <Img src={staticFile('thumb/lineup.jpg')} style={{position: 'absolute', left: '50%', bottom: 0, width: 1500, transform: `translate(-50%, ${rise}px)`, borderRadius: '48px 48px 0 0'}} />
      <Title layout={{...layout, titleTop: 60}} episodeLabel={`পর্ব ${toBn(cfg.number)} · ${cfg.title}`} />
      {fadeOut > 0 && <AbsoluteFill style={{background: colors.cream, opacity: fadeOut}} />}
    </AbsoluteFill>
  );
};

const Window: React.FC<{frames: number; from?: number; to?: number; children: React.ReactNode}> = ({frames, from = 0, to = 1, children}) => {
  const start = Math.round(from * frames);
  const end = Math.round(to * frames);
  return (
    <Sequence from={start} durationInFrames={Math.max(1, end - start)} layout="none">
      {children}
    </Sequence>
  );
};

const RepeatOverlay: React.FC<{frames: number; parts: number[]; until?: number; align?: 'center' | 'right' | 'left'; scale?: number; second?: boolean}> = ({frames, parts, until = 1, align, scale, second}) => {
  const cfg = useCfg();
  const dua = (second && cfg.dua2) || cfg.dua;
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const layout = getLayout(width, height);
  const starts = parts.map((p) => Math.round(p * frames));
  const active = starts.reduce((acc, s, i) => (frame >= s ? i : acc), -1);
  const last = starts[starts.length - 1];
  const silenceFrom = last + 20;
  const silenceTo = Math.round(until * frames);
  // The panel arrives just before the first syllable, so an earlier speech bubble is not hidden behind it.
  if (frame < starts[0] - 8) return null;
  return (
    <>
      <Compact align={align} scale={scale}>
        <DuaPanel dua={dua} display={{mode: 'full', highlightPart: active >= 0 ? active : undefined}} layout={layout} beatFrames={frames} hasSpeech={false} animateIn />
      </Compact>
      {silenceTo > silenceFrom && (
        <Sequence from={silenceFrom} durationInFrames={silenceTo - silenceFrom} layout="none">
          <SilencePrompt layout={layout} beatFrames={silenceTo - silenceFrom} />
        </Sequence>
      )}
    </>
  );
};

/** Lights up one syllable after another at given moments (fractions of the scene). */
const TimedSyllables: React.FC<{frames: number; times: number[]; align?: 'center' | 'right' | 'left'; pop: boolean; scale?: number; hideArabic?: boolean; second?: boolean}> = ({frames, times, align, pop, scale, hideArabic, second}) => {
  const cfg = useCfg();
  const dua = (second && cfg.dua2) || cfg.dua;
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const layout = getLayout(width, height);
  const starts = times.map((t) => Math.round(t * frames));
  const active = starts.reduce((acc, s, i) => (frame >= s ? i : acc), -1);
  return (
    <Compact align={align} scale={scale}>
      <DuaPanel dua={dua} display={{mode: 'full', highlightPart: active >= 0 ? active : undefined, hideArabic}} layout={layout} beatFrames={frames} hasSpeech={false} animateIn={pop} />
    </Compact>
  );
};

/** Small reminder of the previous episode's dua. */
const Recap: React.FC = () => {
  const cfg = useCfg();
  const frame = useCurrentFrame();
  if (!cfg.previousDua) return null;
  const long = cfg.previousDua.arabic.length > 34;
  const pop = interpolate(frame, [0, 10], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div
      style={{
        position: 'absolute',
        top: 40,
        left: 40,
        opacity: pop,
        transform: `translateY(${(1 - pop) * -20}px)`,
        background: colors.white,
        border: `6px solid ${colors.gold}`,
        borderRadius: 32,
        padding: '10px 30px 14px',
        display: 'flex',
        alignItems: 'center',
        gap: 24,
        boxShadow: '0 10px 0 rgba(59,58,74,0.10)',
      }}
    >
      <span style={{fontFamily: TEXT_FONT, fontWeight: 700, fontSize: 34, color: colors.inkSoft, whiteSpace: 'nowrap'}}>গত পর্বের দোয়া</span>
      <span style={{fontFamily: "'Amiri', serif", fontWeight: 700, fontSize: long ? 40 : 64, color: colors.ink, direction: 'rtl', whiteSpace: 'nowrap'}}>{cfg.previousDua.arabic}</span>
      {/* A long dua keeps only its Arabic, so the pill stays one line above the characters' heads. */}
      {!long && <span style={{fontFamily: TEXT_FONT, fontWeight: 700, fontSize: 40, color: colors.peachDark}}>{cfg.previousDua.parts.join('-')}</span>}
    </div>
  );
};

const Overlay: React.FC<{o: ClipOverlay; frames: number}> = ({o, frames}) => {
  const cfg = useCfg();
  const {width, height} = useVideoConfig();
  const layout = getLayout(width, height);
  switch (o.type) {
    case 'title':
      return (
        <Window frames={frames} to={o.to ?? 0.85}>
          <Title layout={layout} episodeLabel={`পর্ব ${toBn(cfg.number)} · ${cfg.title}`} />
        </Window>
      );
    case 'dua':
      if (o.mode === 'broken' && o.times)
        return (
          <Window frames={frames} from={o.from} to={o.to}>
            <TimedSyllables frames={frames} times={o.times.map((t) => t - (o.from ?? 0))} align={o.align} pop={o.pop ?? (o.from ?? 0) < 0.1} scale={o.scale} hideArabic={o.hideArabic} second={o.second} />
          </Window>
        );
      return (
        <Window frames={frames} from={o.from} to={o.to}>
          <Compact align={o.align} scale={o.scale}>
            <DuaPanel
              dua={(o.second && cfg.dua2) || cfg.dua}
              display={{mode: o.mode, showMeaning: o.showMeaning, hideArabic: o.hideArabic}}
              layout={layout}
              beatFrames={Math.round(((o.to ?? 1) - (o.from ?? 0)) * frames)}
              hasSpeech={false}
              animateIn={o.pop ?? (o.from ?? 0) < 0.1}
            />
          </Compact>
        </Window>
      );
    case 'repeat':
      return <RepeatOverlay frames={frames} parts={o.parts} until={o.until} align={o.align} scale={o.scale} second={o.second} />;
    case 'star':
      return (
        <Window frames={frames} from={o.at} to={Math.min(1, o.at + 0.35)}>
          <Star layout={layout} />
          <Html5Audio src={staticFile('sfx/ting.wav')} />
        </Window>
      );
    case 'footnote':
      return <Footnote text={o.text} layout={layout} />;
    case 'question':
      return (
        <Window frames={frames} from={o.from}>
          <QuestionMark layout={{...layout, questionX: o.x ?? layout.questionX, questionY: o.y ?? layout.questionY}} />
          <Html5Audio src={staticFile('sfx/pop.wav')} />
        </Window>
      );
    case 'countdown':
      return (
        <Window frames={frames} from={o.from} to={o.to}>
          <RiddleCountdown layout={layout} beatFrames={Math.round((o.to - o.from) * frames)} x={o.x} y={o.y} />
        </Window>
      );
    case 'turn':
      return (
        <Window frames={frames} from={o.from} to={o.to}>
          <TurnPrompt layout={layout} beatFrames={Math.round((o.to - o.from) * frames)} />
        </Window>
      );
    case 'say':
      return (
        <Window frames={frames} from={o.from} to={o.to}>
          <SpeechBubble speech={{who: o.who, text: o.text, label: o.label}} layout={layout} top={o.top} />
        </Window>
      );
    case 'recap':
      return (
        <Window frames={frames} from={o.from} to={o.to}>
          <Recap />
        </Window>
      );
    case 'card':
      return (
        <Window frames={frames} from={o.from}>
          <DuaPanel dua={(o.second && cfg.dua2) || cfg.dua} display={{mode: 'card'}} layout={layout.portrait ? layout : {...layout, cardCenterX: 1470, cardW: 780}} beatFrames={frames} hasSpeech={false} animateIn />
        </Window>
      );
  }
};

const Placeholder: React.FC<{n: number}> = ({n}) => (
  <AbsoluteFill style={{background: colors.sage, alignItems: 'center', justifyContent: 'center'}}>
    <div style={{fontFamily: TEXT_FONT, fontWeight: 700, fontSize: 90, color: colors.ink}}>দৃশ্য {toBn(n)}</div>
    <div style={{fontFamily: TEXT_FONT, fontSize: 48, color: colors.inkSoft, marginTop: 20}}>ক্লিপ এখনো যোগ হয়নি</div>
  </AbsoluteFill>
);

const StillImage: React.FC<{n: number; src: string; frames: number}> = ({n, src, frames}) => {
  const cfg = useCfg();
  const frame = useCurrentFrame();
  const move = cfg.imageMove?.[n] ?? {to: 1.07, origin: [n % 2 ? 40 : 60, 45] as [number, number]};
  const t = interpolate(frame, [0, frames], [0, 1], {extrapolateRight: 'clamp'});
  const eased = t * t * (3 - 2 * t);
  const scale = 1 + (move.to - 1) * eased;
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img
        src={staticFile(src)}
        style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})`, transformOrigin: `${move.origin[0]}% ${move.origin[1]}%`}}
      />
    </AbsoluteFill>
  );
};

/**
 * One scene's clip with its voice-overs and overlays. `skip` frames are cut from the start of the clip;
 * overlays and voice-overs are timed against the whole clip (`full` frames), so they are shifted back by `skip`.
 */
const SceneBody: React.FC<{n: number; media?: SceneMedia; frames: number; skip: number; full: number}> = ({n, media, frames, skip, full}) => {
  const cfg = useCfg();
  const {fps} = useVideoConfig();
  const voices = cfg.voiceOver?.[n] ?? [];
  const windows = voices.map((v) => [Math.round(v.at * full), Math.round(v.at * full + v.seconds * fps)] as const);
  const clipVolume = (f: number) => (windows.some(([s, e]) => f + skip >= s - 6 && f + skip <= e + 6) ? 0.25 : 1);
  return (
    <AbsoluteFill>
      {media?.file ? (
        <OffthreadVideo src={staticFile(media.file)} startFrom={skip} volume={clipVolume} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      ) : media?.image ? (
        <StillImage n={n} src={media.image} frames={frames} />
      ) : (
        <Placeholder n={n} />
      )}
      <Sequence from={-skip} layout="none">
        {voices.map((v, i) => (
          <Sequence key={i} from={windows[i][0]} layout="none">
            <Html5Audio src={staticFile(v.audio)} />
          </Sequence>
        ))}
        {(cfg.overlays[n] ?? []).map((o, i) => (
          <Overlay key={i} o={o} frames={full} />
        ))}
      </Sequence>
    </AbsoluteFill>
  );
};

const LeadIn: React.FC<{n: number; frames: number}> = ({n, frames}) => {
  const cfg = useCfg();
  const frame = useCurrentFrame();
  const {width, height} = useVideoConfig();
  const layout = getLayout(width, height);
  const lead = cfg.leadIn![n];
  const t = interpolate(frame, [0, frames], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(lead.image)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${1 + 0.08 * t})`, transformOrigin: '30% 50%'}} />
      <Sequence from={8} layout="none">
        <Html5Audio src={staticFile(lead.audio)} />
      </Sequence>
      <Sequence from={4} durationInFrames={frames - 4} layout="none">
        <SpeechBubble speech={{who: 'narrator', text: lead.text}} layout={layout} />
      </Sequence>
    </AbsoluteFill>
  );
};

const Scene: React.FC<{n: number; media?: SceneMedia; frames: number; lead: number; skip: number; full: number; first: boolean; last: boolean}> = ({
  n,
  media,
  frames,
  lead,
  skip,
  full,
  first,
  last,
}) => {
  const frame = useCurrentFrame();
  const fadeIn = interpolate(frame, [0, first ? 12 : 8], [first ? 1 : 0.6, 0], {extrapolateRight: 'clamp'});
  const fadeOut = last ? interpolate(frame, [frames - 20, frames], [0, 1], {extrapolateLeft: 'clamp'}) : 0;
  return (
    <AbsoluteFill style={{background: colors.cream}}>
      {lead > 0 && (
        <Sequence durationInFrames={lead} layout="none">
          <LeadIn n={n} frames={lead} />
        </Sequence>
      )}
      <Sequence from={lead} durationInFrames={frames - lead} layout="none">
        <SceneBody n={n} media={media} frames={frames - lead} skip={skip} full={media?.file ? full : frames - lead} />
      </Sequence>
      {fadeIn > 0 && <AbsoluteFill style={{background: colors.cream, opacity: fadeIn}} />}
      {fadeOut > 0 && <AbsoluteFill style={{background: colors.cream, opacity: fadeOut}} />}
    </AbsoluteFill>
  );
};

/** An episode assembled from AI-generated scene clips, with title, dua panels, repeat prompt and end card on top. */
export const ClipEpisode: React.FC<{cfg?: ClipConfig}> = ({cfg = EP01_CONFIG}) => (
  <Cfg.Provider value={cfg}>
    <ClipEpisodeBody />
  </Cfg.Provider>
);

const ClipEpisodeBody: React.FC = () => {
  const cfg = useCfg();
  const {fps} = useVideoConfig();
  const scenes = clipScenes(fps, cfg);
  const teaserFrames = teaserFramesOf(fps, cfg);
  const introFrames = introFramesOf(fps, cfg);
  let from = teaserFrames + introFrames;
  return (
    <AbsoluteFill style={{background: colors.cream}}>
      {teaserFrames > 0 && (
        <Sequence durationInFrames={teaserFrames} name="শুরুর ঝলক">
          <Teaser frames={teaserFrames} />
        </Sequence>
      )}
      <Sequence from={teaserFrames} durationInFrames={introFrames} name="পরিচিতি">
        <IntroCard frames={introFrames} />
      </Sequence>
      {scenes.map((s, i) => {
        const seq = (
          <Sequence key={s.n} from={from} durationInFrames={s.frames} name={`দৃশ্য ${s.n}`}>
            <Scene n={s.n} media={s.media} frames={s.frames} lead={s.lead} skip={s.skip} full={s.full} first={false} last={i === scenes.length - 1} />
          </Sequence>
        );
        from += s.frames;
        return seq;
      })}
    </AbsoluteFill>
  );
};
