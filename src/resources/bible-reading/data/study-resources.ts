import type { Locale } from '../../../lib/site';
import type { BookSlug } from './books';
import type { Resource, StudyResourceMap } from './study-resources-types';
import { studyResources as en } from './study-resources.en';
import { studyResources as zhTW } from './study-resources.zh-TW';

export type {
  AudioItem,
  AudioResource,
  Resource,
  StudyResourceMap,
  YouTubeResource,
} from './study-resources-types';

export const studyResources: Record<Locale, StudyResourceMap> = {
  'zh-TW': zhTW,
  en,
};

export function resourcesFor(book: BookSlug, locale: Locale): Resource[] {
  return studyResources[locale][book];
}
