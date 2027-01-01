import type { Locale } from '../../lib/site';
import zhTW from './content.zh-TW';
import en from './content.en';

export interface ExternalLink {
  label: string;
  href: string;
}

export interface Quote {
  label?: string;
  text: string;
  source?: string;
}

export interface Fact {
  label: string;
  detail?: string;
  quote?: Quote;
}

export interface ListEntry {
  title: string;
  lines: string[];
}

export type ListItem = string | ListEntry;

export interface Card {
  title: string;
  items: string[];
}

export type Block =
  | { kind: 'paragraph'; text: string; link?: ExternalLink }
  | { kind: 'facts'; items: Fact[]; credit?: string }
  | { kind: 'list'; items: ListItem[] }
  | { kind: 'cards'; items: Card[] }
  | {
      kind: 'callout';
      title?: string;
      paragraphs?: string[];
      items?: ListItem[];
      link?: ExternalLink;
    };

export interface Group {
  title: string;
  blocks: Block[];
}

export interface Detail {
  title: string;
  groups: Group[];
}

export type SectionItem = { kind: 'bullet'; text: string } | { kind: 'detail'; detail: Detail };

export interface Section {
  id: string;
  title: string;
  items: SectionItem[];
  scholar: string;
}

export interface NotesContent {
  subtitle: string;
  author: string;
  date: string;
  dateLabel: string;
  intro: { heading: string; quote: string };
  sections: Section[];
  conclusion: { heading: string; quote: string };
  back: string;
}

export const content: Record<Locale, NotesContent> = { 'zh-TW': zhTW, en };
