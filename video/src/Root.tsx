import React from 'react';
import {cancelRender, Composition, continueRender, delayRender} from 'remotion';
import {ClipEpisode, clipEpisodeFrames} from './components/ClipEpisode';
import {Ep01Thumbnail, EPISODE_THUMBNAILS, EpisodeThumbnail} from './components/Thumbnail';
import {SHORT_BISMILLAH, SHORT_RIGHT_HAND, shortFrames, ShortVideo} from './components/Shorts';
import {FacebookCover, ProfilePicture, YouTubeBanner} from './components/Brand';
import {EpisodeVideo, episodeFrames, PreviewReel} from './components/Episode';
import {ep01} from './episodes/ep01';
import {EP02_CONFIG} from './episodes/ep02-clips';
import {EP03_CONFIG} from './episodes/ep03-clips';
import {EP04_CONFIG} from './episodes/ep04-clips';
import {EP05_CONFIG} from './episodes/ep05-clips';
import {EP06_CONFIG} from './episodes/ep06-clips';
import {EP07_CONFIG} from './episodes/ep07-clips';
import {EP08_CONFIG} from './episodes/ep08-clips';
import {EP09_CONFIG} from './episodes/ep09-clips';
import {EP10_CONFIG} from './episodes/ep10-clips';
import {EP11_CONFIG} from './episodes/ep11-clips';
import {EP12_CONFIG} from './episodes/ep12-clips';
import {EP13_CONFIG} from './episodes/ep13-clips';
import {EP14_CONFIG} from './episodes/ep14-clips';
import {EP15_CONFIG} from './episodes/ep15-clips';
import {EP16_CONFIG} from './episodes/ep16-clips';
import {EP17_CONFIG} from './episodes/ep17-clips';
import {EP18_CONFIG} from './episodes/ep18-clips';
import {EP19_CONFIG} from './episodes/ep19-clips';
import {EP20_CONFIG} from './episodes/ep20-clips';
import {EP21_CONFIG} from './episodes/ep21-clips';
import {EP22_CONFIG} from './episodes/ep22-clips';
import {EP23_CONFIG} from './episodes/ep23-clips';
import {EP24_CONFIG} from './episodes/ep24-clips';
import {EP25_CONFIG} from './episodes/ep25-clips';
import {EP26_CONFIG} from './episodes/ep26-clips';
import {EP27_CONFIG} from './episodes/ep27-clips';
import {EP28_CONFIG} from './episodes/ep28-clips';
import {EP29_CONFIG} from './episodes/ep29-clips';
import {EP30_CONFIG} from './episodes/ep30-clips';
import {EP31_CONFIG} from './episodes/ep31-clips';
import {EP32_CONFIG} from './episodes/ep32-clips';
import {EP33_CONFIG} from './episodes/ep33-clips';
import {EP34_CONFIG} from './episodes/ep34-clips';
import {EP35_CONFIG} from './episodes/ep35-clips';
import {EP36_CONFIG} from './episodes/ep36-clips';
import {EP37_CONFIG} from './episodes/ep37-clips';
import {EP38_CONFIG} from './episodes/ep38-clips';
import {EP39_CONFIG} from './episodes/ep39-clips';
import {EP40_CONFIG} from './episodes/ep40-clips';
import {EP41_CONFIG} from './episodes/ep41-clips';
import {EP42_CONFIG} from './episodes/ep42-clips';
import {EP43_CONFIG} from './episodes/ep43-clips';
import {EP44_CONFIG} from './episodes/ep44-clips';
import {EP45_CONFIG} from './episodes/ep45-clips';
import {EP46_CONFIG} from './episodes/ep46-clips';
import {EP47_CONFIG} from './episodes/ep47-clips';
import {EP48_CONFIG} from './episodes/ep48-clips';
import {EP49_CONFIG} from './episodes/ep49-clips';
import {EP50_CONFIG} from './episodes/ep50-clips';
import {EP51_CONFIG} from './episodes/ep51-clips';
import {EP52_CONFIG} from './episodes/ep52-clips';
import {EP53_CONFIG} from './episodes/ep53-clips';
import {EP54_CONFIG} from './episodes/ep54-clips';
import {EP55_CONFIG} from './episodes/ep55-clips';
import {EP56_CONFIG} from './episodes/ep56-clips';
import {EP57_CONFIG} from './episodes/ep57-clips';
import {EP58_CONFIG} from './episodes/ep58-clips';
import {EP59_CONFIG} from './episodes/ep59-clips';
import {EP60_CONFIG} from './episodes/ep60-clips';
import {EP61_CONFIG} from './episodes/ep61-clips';
import {EP62_CONFIG} from './episodes/ep62-clips';
import {EP63_CONFIG} from './episodes/ep63-clips';
import {EP64_CONFIG} from './episodes/ep64-clips';
import {EP65_CONFIG} from './episodes/ep65-clips';
import {EP66_CONFIG} from './episodes/ep66-clips';
import {EP67_CONFIG} from './episodes/ep67-clips';
import {EP68_CONFIG} from './episodes/ep68-clips';
import {EP69_CONFIG} from './episodes/ep69-clips';
import {EP70_CONFIG} from './episodes/ep70-clips';
import {EP71_CONFIG} from './episodes/ep71-clips';
import {EP72_CONFIG} from './episodes/ep72-clips';
import {EP73_CONFIG} from './episodes/ep73-clips';
import {promoFrames, ToyPromo} from './components/ToyPromo';
import {loadAllFonts} from './fonts';

const FPS = 30;

const fontsHandle = delayRender('Loading Bengali and Arabic fonts');
loadAllFonts()
  .then(() => continueRender(fontsHandle))
  .catch((err) => cancelRender(err));

/** Moments of episode 1 shown in the motion preview (start second, length in seconds). */
const EP01_PREVIEW = [
  {start: 0, seconds: 4.5}, // title + nasheed
  {start: 13, seconds: 3}, // Umayer runs in
  {start: 32, seconds: 6.5}, // the mistake, Miu shakes its head
  {start: 40, seconds: 4}, // question mark
  {start: 45, seconds: 3.5}, // Ammu walks in
  {start: 66, seconds: 5}, // dua: syllables light up one by one
  {start: 71, seconds: 3}, // golden star
  {start: 91, seconds: 3.5}, // plate glow
  {start: 106, seconds: 5}, // "now you say it" with silence dots
  {start: 131.5, seconds: 5}, // right hand
  {start: 141, seconds: 4}, // Umayer eating with his right hand
  {start: 164, seconds: 4}, // end card
];

export const Root: React.FC = () => (
  <>
    <Composition id="ShortBismillah" component={ShortVideo} durationInFrames={shortFrames(SHORT_BISMILLAH)} fps={FPS} width={1080} height={1920} defaultProps={{spec: SHORT_BISMILLAH}} />
    <Composition id="ShortRightHand" component={ShortVideo} durationInFrames={shortFrames(SHORT_RIGHT_HAND)} fps={FPS} width={1080} height={1920} defaultProps={{spec: SHORT_RIGHT_HAND}} />
    <Composition id="YouTubeBanner" component={YouTubeBanner} durationInFrames={1} fps={FPS} width={2560} height={1440} />
    <Composition id="FacebookCover" component={FacebookCover} durationInFrames={1} fps={FPS} width={1640} height={624} />
    <Composition id="ProfilePicture" component={ProfilePicture} durationInFrames={1} fps={FPS} width={1080} height={1080} />
    <Composition id="Ep01Thumbnail" component={Ep01Thumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} />
    {EPISODE_THUMBNAILS.map((t) => (
      <Composition key={t.number} id={`Ep${String(t.number).padStart(2, "0")}Thumbnail`} component={EpisodeThumbnail} durationInFrames={1} fps={FPS} width={1280} height={720} defaultProps={t} />
    ))}
    <Composition id="Ep01Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS)} fps={FPS} width={1920} height={1080} />
    <Composition id="Ep02Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP02_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP02_CONFIG}} />
    <Composition id="Ep03Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP03_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP03_CONFIG}} />
    <Composition id="Ep04Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP04_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP04_CONFIG}} />
    <Composition id="Ep05Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP05_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP05_CONFIG}} />
    <Composition id="Ep06Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP06_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP06_CONFIG}} />
    <Composition id="Ep07Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP07_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP07_CONFIG}} />
    <Composition id="Ep08Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP08_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP08_CONFIG}} />
    <Composition id="Ep09Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP09_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP09_CONFIG}} />
    <Composition id="Ep10Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP10_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP10_CONFIG}} />
    <Composition id="Ep11Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP11_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP11_CONFIG}} />
    <Composition id="Ep12Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP12_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP12_CONFIG}} />
    <Composition id="Ep13Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP13_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP13_CONFIG}} />
    <Composition id="Ep14Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP14_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP14_CONFIG}} />
    <Composition id="Ep15Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP15_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP15_CONFIG}} />
    <Composition id="Ep16Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP16_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP16_CONFIG}} />
    <Composition id="Ep17Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP17_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP17_CONFIG}} />
    <Composition id="Ep18Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP18_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP18_CONFIG}} />
    <Composition id="Ep19Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP19_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP19_CONFIG}} />
    <Composition id="Ep20Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP20_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP20_CONFIG}} />
    <Composition id="Ep21Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP21_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP21_CONFIG}} />
    <Composition id="Ep22Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP22_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP22_CONFIG}} />
    <Composition id="Ep23Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP23_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP23_CONFIG}} />
    <Composition id="Ep24Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP24_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP24_CONFIG}} />
    <Composition id="Ep25Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP25_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP25_CONFIG}} />
    <Composition id="Ep26Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP26_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP26_CONFIG}} />
    <Composition id="Ep27Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP27_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP27_CONFIG}} />
    <Composition id="Ep28Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP28_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP28_CONFIG}} />
    <Composition id="Ep29Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP29_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP29_CONFIG}} />
    <Composition id="Ep30Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP30_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP30_CONFIG}} />
    <Composition id="Ep31Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP31_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP31_CONFIG}} />
    <Composition id="Ep32Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP32_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP32_CONFIG}} />
    <Composition id="Ep33Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP33_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP33_CONFIG}} />
    <Composition id="Ep34Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP34_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP34_CONFIG}} />
    <Composition id="Ep35Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP35_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP35_CONFIG}} />
    <Composition id="Ep36Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP36_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP36_CONFIG}} />
    <Composition id="Ep37Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP37_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP37_CONFIG}} />
    <Composition id="Ep38Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP38_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP38_CONFIG}} />
    <Composition id="Ep39Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP39_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP39_CONFIG}} />
    <Composition id="Ep40Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP40_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP40_CONFIG}} />
    <Composition id="Ep41Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP41_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP41_CONFIG}} />
    <Composition id="Ep42Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP42_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP42_CONFIG}} />
    <Composition id="Ep43Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP43_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP43_CONFIG}} />
    <Composition id="Ep44Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP44_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP44_CONFIG}} />
    <Composition id="Ep45Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP45_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP45_CONFIG}} />
    <Composition id="Ep46Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP46_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP46_CONFIG}} />
    <Composition id="Ep47Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP47_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP47_CONFIG}} />
    <Composition id="Ep48Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP48_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP48_CONFIG}} />
    <Composition id="Ep49Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP49_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP49_CONFIG}} />
    <Composition id="Ep50Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP50_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP50_CONFIG}} />
    <Composition id="Ep51Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP51_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP51_CONFIG}} />
    <Composition id="Ep52Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP52_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP52_CONFIG}} />
    <Composition id="Ep53Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP53_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP53_CONFIG}} />
    <Composition id="Ep54Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP54_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP54_CONFIG}} />
    <Composition id="Ep55Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP55_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP55_CONFIG}} />
    <Composition id="Ep56Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP56_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP56_CONFIG}} />
    <Composition id="Ep57Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP57_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP57_CONFIG}} />
    <Composition id="Ep58Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP58_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP58_CONFIG}} />
    <Composition id="Ep59Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP59_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP59_CONFIG}} />
    <Composition id="Ep60Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP60_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP60_CONFIG}} />
    <Composition id="Ep61Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP61_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP61_CONFIG}} />
    <Composition id="Ep62Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP62_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP62_CONFIG}} />
    <Composition id="Ep63Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP63_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP63_CONFIG}} />
    <Composition id="Ep64Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP64_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP64_CONFIG}} />
    <Composition id="Ep65Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP65_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP65_CONFIG}} />
    <Composition id="Ep66Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP66_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP66_CONFIG}} />
    <Composition id="Ep67Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP67_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP67_CONFIG}} />
    <Composition id="Ep68Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP68_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP68_CONFIG}} />
    <Composition id="Ep69Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP69_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP69_CONFIG}} />
    <Composition id="Ep70Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP70_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP70_CONFIG}} />
    <Composition id="Ep71Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP71_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP71_CONFIG}} />
    <Composition id="Ep72Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP72_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP72_CONFIG}} />
    <Composition id="Ep73Clips" component={ClipEpisode} durationInFrames={clipEpisodeFrames(FPS, EP73_CONFIG)} fps={FPS} width={1920} height={1080} defaultProps={{cfg: EP73_CONFIG}} />
    <Composition id="ToyPromo" component={ToyPromo} durationInFrames={promoFrames()} fps={FPS} width={1920} height={1080} />
    <Composition
      id="Ep01"
      component={EpisodeVideo}
      durationInFrames={episodeFrames(ep01, false, FPS)}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{episode: ep01, shorts: false}}
    />
    <Composition
      id="Ep01Shorts"
      component={EpisodeVideo}
      durationInFrames={episodeFrames(ep01, true, FPS)}
      fps={FPS}
      width={1080}
      height={1920}
      defaultProps={{episode: ep01, shorts: true}}
    />
    <Composition
      id="Ep01Preview"
      component={PreviewReel}
      durationInFrames={Math.round(EP01_PREVIEW.reduce((s, c) => s + c.seconds, 0) * FPS)}
      fps={FPS}
      width={1920}
      height={1080}
      defaultProps={{episode: ep01, clips: EP01_PREVIEW}}
    />
  </>
);
