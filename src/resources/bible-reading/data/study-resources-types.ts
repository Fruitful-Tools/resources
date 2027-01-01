import type { BookSlug } from './books';

export interface AudioItem {
  lesson: number;
  title: string;
  url: string;
  duration?: string;
}

export interface YouTubeResource {
  type: 'YouTubeVideo';
  author: string;
  title: string;
  url: string;
}

export interface AudioResource {
  type: 'Audio';
  author: string;
  title: string;
  instructor?: string;
  total_lessons?: number;
  items: AudioItem[];
}

export type Resource = YouTubeResource | AudioResource;

export type StudyResourceMap = Record<BookSlug, Resource[]>;
