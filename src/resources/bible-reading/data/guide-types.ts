export interface Segment {
  text: string;
  strong?: boolean;
}

export type GuideBlock =
  | { kind: 'paragraph'; content: Segment[] }
  | { kind: 'note'; content: Segment[] }
  | { kind: 'list'; items: Segment[][] }
  | { kind: 'quote'; content: Segment[] };

export interface GuideStep {
  id: string;
  name: string;
  time: string;
  action: string;
  blocks: GuideBlock[];
}

export interface GuideTip {
  problem: string;
  solution: string;
}

export interface GuideMethod {
  id: string;
  title: string;
  intro: string;
  timeHeading: string;
  steps: GuideStep[];
  tipsHeading: string;
  tips: GuideTip[];
}

export interface MeditationGuideContent {
  methods: GuideMethod[];
}

/** Plain text segment. */
export const s = (text: string): Segment => ({ text });

/** Bold segment, as the source guide's strong elements. */
export const b = (text: string): Segment => ({ text, strong: true });

const segments = (parts: (string | Segment)[]): Segment[] =>
  parts.map((part) => (typeof part === 'string' ? { text: part } : part));

export const para = (...parts: (string | Segment)[]): GuideBlock => ({
  kind: 'paragraph',
  content: segments(parts),
});

export const note = (...parts: (string | Segment)[]): GuideBlock => ({
  kind: 'note',
  content: segments(parts),
});

export const list = (...items: (string | Segment)[][]): GuideBlock => ({
  kind: 'list',
  items: items.map(segments),
});

export const quote = (...parts: (string | Segment)[]): GuideBlock => ({
  kind: 'quote',
  content: segments(parts),
});
