export type ToolId =
  | 'chabod'
  | 'prayer'
  | 'bibleReading'
  | 'linkAlchemy'
  | 'simPrayer'
  | 'hymns'
  | 'chronicle'
  | 'bibleReading2026';

export type ToolColorScheme =
  'purple' | 'blue' | 'orange' | 'red' | 'green' | 'teal' | 'amber' | 'indigo';

export interface ToolDefinition {
  id: ToolId;
  icon: string;
  url: string;
  colorScheme: ToolColorScheme;
}

export const TOOLS: readonly ToolDefinition[] = [
  {
    id: 'chabod',
    icon: '🚀',
    url: 'https://chabod.fruitful-tools.com/',
    colorScheme: 'purple',
  },
  {
    id: 'prayer',
    icon: '🙏',
    url: 'https://prayer.fruitful-tools.com/',
    colorScheme: 'blue',
  },
  {
    id: 'bibleReading',
    icon: '📖',
    url: 'https://2025-bible-reading.fruitful-tools.com/',
    colorScheme: 'orange',
  },
  {
    id: 'linkAlchemy',
    icon: '🔗',
    url: 'https://link-alchemy.fruitful-tools.com/',
    colorScheme: 'red',
  },
  {
    id: 'simPrayer',
    icon: '🌍',
    url: 'https://prayer.simtaiwan.org/',
    colorScheme: 'green',
  },
  {
    id: 'hymns',
    icon: '🎵',
    url: 'https://hymns.fruitful-tools.com/',
    colorScheme: 'teal',
  },
  {
    id: 'chronicle',
    icon: '📜',
    url: 'https://chronicle.fruitful-tools.com/',
    colorScheme: 'amber',
  },
  {
    id: 'bibleReading2026',
    icon: '📚',
    url: 'https://2026-bible-reading.fruitful-tools.com/',
    colorScheme: 'indigo',
  },
];
