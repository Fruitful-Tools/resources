import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import type { Locale } from '../../lib/site';
import { translations } from './data/labels';
import { edgeStyles, filterGraph, initialFilters, nodeStyles, type GraphFilters } from './graph';

const GraphCanvas = lazy(() => import('./GraphCanvas'));

const filterRows = [
  {
    label: 'graph.filterNodes',
    options: [
      ['King', 'controls.kings'],
      ['Prophet', 'controls.prophets'],
      ['Book', 'graph.books'],
      ['isolated', 'graph.hideIsolated'],
    ],
  },
  {
    label: 'graph.filterEdges',
    options: [
      ['family', 'graph.edgeFamily'],
      ['associated', 'graph.edgeAssociated'],
      ['overlap', 'graph.edgeOverlap'],
      ['mentioned', 'graph.edgeMentioned'],
    ],
  },
] as const;

export default function GraphView({ locale }: { locale: Locale }) {
  const copy = translations[locale];
  const [filters, setFilters] = useState<GraphFilters>(initialFilters);
  const graph = useMemo(() => filterGraph(filters), [filters]);
  const [showList, setShowList] = useState(false);
  const zh = locale === 'zh-TW';
  const stage = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState({ width: 0, height: 0 });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      if (width && height) setSize({ width, height });
    });
    observer.observe(stage.current!);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="graph-view">
      <div className="graph-filters parchment">
        {filterRows.map(({ label, options }) => (
          <fieldset key={label}>
            <legend>{copy[label]}</legend>
            {options.map(([key, name]) => (
              <label key={key}>
                <input
                  type="checkbox"
                  name={key}
                  checked={filters[key]}
                  onChange={() => setFilters((current) => ({ ...current, [key]: !current[key] }))}
                />
                {copy[name]}
              </label>
            ))}
          </fieldset>
        ))}
      </div>
      <div className="graph-key parchment">
        <h2>{copy['graph.legend.nodes']}</h2>
        <ul>
          {Object.values(nodeStyles).map(({ label, color }) => (
            <li key={label}>
              <i style={{ backgroundColor: color }} />
              {copy[label]}
            </li>
          ))}
        </ul>
        <h2>{copy['graph.legend.edges']}</h2>
        <ul>
          {Object.entries(edgeStyles).map(([key, { color, dash, width }]) => (
            <li key={key}>
              <svg width="24" height="8" aria-hidden="true">
                <line
                  x1="0"
                  x2="24"
                  y1="4"
                  y2="4"
                  stroke={color}
                  strokeWidth={Math.max(width, 1)}
                  strokeDasharray={dash.join(' ')}
                />
              </svg>
              {copy['graph.legend.' + key]}
            </li>
          ))}
        </ul>
      </div>
      <div
        ref={stage}
        className="graph-stage parchment"
        role="region"
        aria-label={copy['view.graph']}
      >
        {size.width > 0 && (
          <Suspense fallback={null}>
            <GraphCanvas locale={locale} graph={graph} size={size} />
          </Suspense>
        )}
      </div>
      <details className="graph-list" onToggle={(event) => setShowList(event.currentTarget.open)}>
        <summary>
          {zh ? '關係清單' : 'Relationship list'}
          <span aria-live="polite">
            {' '}
            · {graph.nodes.length} {copy['graph.filterNodes']} · {graph.links.length}{' '}
            {copy['graph.filterEdges']}
          </span>
        </summary>
        {showList && (
          <ul lang="en">
            {graph.links.map(({ source, target, type }, index) => (
              <li key={index}>
                {source} — {type} — {target}
              </li>
            ))}
          </ul>
        )}
      </details>
    </div>
  );
}
