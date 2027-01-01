import type { Locale } from '../../../lib/site';
import { guide as en } from './guide.en';
import type { MeditationGuideContent } from './guide-types';
import { guide as zhTW } from './guide.zh-TW';

export type {
  GuideBlock,
  GuideMethod,
  GuideStep,
  GuideTip,
  MeditationGuideContent,
  Segment,
} from './guide-types';

export const meditationGuide: Record<Locale, MeditationGuideContent> = {
  'zh-TW': zhTW,
  en,
};
