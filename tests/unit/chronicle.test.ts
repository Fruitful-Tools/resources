import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { expect, it } from 'vitest';
import { graphData } from '../../src/resources/chronicle/data/graphData';
import {
  kingsData,
  prophetsData,
  periodsData,
} from '../../src/resources/chronicle/data/timelineData';
import { timelines } from '../../src/resources/chronicle/timeline';
import { filterGraph, initialFilters, simulationData } from '../../src/resources/chronicle/graph';

// Git blob IDs from bible-chronicles at f34d3f185702ce74c7fe09c6d72a1967a6c8047c.
// Keep this verification offline so a public checkout needs no access to the source repository.
const dataPath = 'src/resources/chronicle/data/';
it.each([
  [dataPath + 'timelineData.ts', 'efceb13a942ff3f071907553d048a815e0edcd53'],
  [dataPath + 'graphData.ts', 'b90d79f81a14bd77346ab7d35749c75e1495d2f0'],
  [dataPath + 'bible_graph_data_final.json', 'a76fd8d20471df576b2b3453d62d81ca465db06a'],
  ['public/assets/chronicle/favicon.svg', '662afb40f7f480a7eaaeb50a3871a8a666a9398d'],
  ['public/assets/chronicle/og-image.png', 'b399d03486b243c7dd43414536e696bb11501605'],
])('preserves %s byte for byte', (file, expected) => {
  const bytes = readFileSync(file);
  const blob = createHash('sha1').update(`blob ${bytes.length}\0`).update(bytes).digest('hex');
  expect(blob).toBe(expected);
});

it('preserves the translation declaration extracted from LanguageContext.tsx', () => {
  const source = readFileSync(dataPath + 'labels.ts', 'utf8');
  const table = source.slice(source.indexOf('const translations:'));
  expect(createHash('sha256').update(table).digest('hex')).toBe(
    '7ba2ef5b8282b2de9743826e7e3e64383a377e1fdff9d6398343e02aa1333412',
  );
});

it.each(['zh-TW', 'en'] as const)(
  'places all records once without overlapping labels in %s',
  (locale) => {
    const sections = timelines(locale);
    const records = [...kingsData, ...prophetsData, ...periodsData];
    expect(records).toHaveLength(86);
    const bars = sections.flatMap((section) => section.groups.flatMap((group) => group.bars));
    expect(bars.map((bar) => bar.id).sort()).toEqual(records.map((record) => record.id).sort());
    for (const group of sections.flatMap((section) => section.groups)) {
      const ends = new Map<number, number>();
      for (const bar of group.bars) {
        expect(bar.left).toBeGreaterThan(ends.get(bar.top) ?? -1);
        ends.set(bar.top, bar.left + bar.width);
        const record = records.find((entry) => entry.id === bar.id)!;
        expect(bar.detail.name).toBe(locale === 'zh-TW' ? record.nameZh : record.name);
        expect(bar.detail.text).toBeTruthy();
      }
    }
  },
);

it('filters a graph copy without discarding duplicate relationships or mutating source nodes', () => {
  const all = filterGraph({ ...initialFilters, overlap: true, isolated: false });
  expect(all).toEqual(graphData);
  expect(all.nodes).toHaveLength(99);
  expect(all.links).toHaveLength(579);
  const simulation = simulationData(all);
  expect(simulation.nodes[0]).not.toBe(graphData.nodes[0]);
  expect(simulation.links[0]).not.toBe(graphData.links[0]);
  const family = filterGraph({
    ...initialFilters,
    Prophet: false,
    Book: false,
    associated: false,
    mentioned: false,
  });
  expect(family.links.length).toBeGreaterThan(0);
  expect(family.links.every((link) => link.type.includes('Family'))).toBe(true);
  expect(family.nodes.every((node) => node.group === 'King')).toBe(true);
  expect(
    family.nodes.every((node) =>
      family.links.some((link) => link.source === node.id || link.target === node.id),
    ),
  ).toBe(true);
});
