import type { Locale } from '../../lib/site';
import { translations } from './data/labels';
import {
  kingsData,
  prophetsData,
  periodsData,
  TIMELINE_START,
  TIMELINE_END,
  PIXELS_PER_YEAR,
  type King,
  type Prophet,
  type Period,
} from './data/timelineData';

export const timelineWidth = (TIMELINE_START - TIMELINE_END) * PIXELS_PER_YEAR;
export const offset = (year: number) => (TIMELINE_START - year) * PIXELS_PER_YEAR;
export const ticks = Array.from(
  { length: (TIMELINE_START - TIMELINE_END) / 10 + 1 },
  (_, i) => TIMELINE_START - i * 10,
);

type Entry = King | Prophet | Period;

export function entryDetails(item: Entry, locale: Locale) {
  const zh = locale === 'zh-TW';
  const name = zh ? item.nameZh : item.name;
  const dates = `${item.startYear}–${item.endYear} BC`;
  if ('description' in item) {
    return { name, subtitle: dates, text: zh ? item.descriptionZh : item.description };
  }
  const reference = zh ? item.biblicalRefZh : item.biblicalRef;
  const explanation = zh ? item.datingExplanationZh : item.datingExplanation;
  if ('keyActions' in item) {
    const subtitle = [
      zh ? item.classificationZh : item.classification,
      zh ? item.kingdomZh : item.kingdom,
      dates,
      zh ? item.associatedKingsZh : item.associatedKings,
    ].join(' • ');
    return {
      name,
      subtitle,
      reference,
      explanation,
      location: zh ? item.locationZh : item.location,
      text: zh ? item.keyActionsZh : item.keyActions,
    };
  }
  const kingdom = zh
    ? translations[locale]['legend.' + item.kingdom.toLowerCase()]
    : item.kingdom + ' Kingdom';
  return {
    name,
    subtitle: `${kingdom} • ${dates}`,
    reference,
    explanation,
    prophets: zh ? item.prophetsActiveZh : item.prophetsActive,
    text: zh ? item.detailZh : item.detail,
  };
}

// Pack by rendered width as well as the dates. Short reigns still need a readable label.
function layout(items: Entry[], locale: Locale) {
  const ends: number[] = [];
  const bars = items
    .toSorted((a, b) => b.startYear - a.startYear)
    .map((item) => {
      const detail = entryDetails(item, locale);
      const left = offset(item.startYear);
      const labelWidth = detail.name.length * (locale === 'zh-TW' ? 14 : 7) + 16;
      const width = Math.max(offset(item.endYear) - left, labelWidth, 60);
      const free = ends.findIndex((end) => end < left);
      const row = free === -1 ? ends.length : free;
      ends[row] = left + width;
      return { id: item.id, left, width, top: row * 36, detail };
    });
  return { bars, height: ends.length * 36 + 16 };
}

export function timelines(locale: Locale) {
  const copy = translations[locale];
  const kings = (['United', 'Israel', 'Judah'] as const).map((kingdom) => ({
    color: kingdom.toLowerCase(),
    label: copy['legend.' + kingdom.toLowerCase()],
    ...layout(
      kingsData.filter((king) => king.kingdom === kingdom),
      locale,
    ),
  }));
  const prophets = (['Major', 'Minor', 'Historical'] as const).map((kind) => ({
    color: kind.toLowerCase(),
    label: copy['legend.' + kind.toLowerCase() + 'Prophet'],
    ...layout(
      prophetsData.filter((prophet) => prophet.classification.includes(kind)),
      locale,
    ),
  }));
  const periods = [
    {
      color: 'period',
      label: locale === 'zh-TW' ? '歷史時期' : 'Historical Periods',
      ...layout(periodsData, locale),
    },
  ];
  return [
    { id: 'kings', label: copy['timeline.kings'], groups: kings },
    { id: 'prophets', label: copy['timeline.prophets'], groups: prophets },
    { id: 'periods', label: copy['timeline.periods'], groups: periods },
  ];
}
