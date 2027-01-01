import { getEdgeCategory, graphData, type GraphNode, type EdgeCategory } from './data/graphData';

export type GraphFilters = Record<GraphNode['group'] | EdgeCategory | 'isolated', boolean>;

export const initialFilters: GraphFilters = {
  King: true,
  Prophet: true,
  Book: true,
  isolated: true,
  family: true,
  associated: true,
  overlap: false,
  mentioned: true,
};

export function filterGraph(filters: GraphFilters) {
  const nodes = graphData.nodes.filter((node) => filters[node.group]);
  const allowed = new Set(nodes.map((node) => node.id));
  const links = graphData.links.filter(
    (link) =>
      filters[getEdgeCategory(link.type)] && allowed.has(link.source) && allowed.has(link.target),
  );
  const connected = new Set(links.flatMap((link) => [link.source, link.target]));
  return {
    nodes: filters.isolated ? nodes.filter((node) => connected.has(node.id)) : nodes,
    links,
  };
}

// The graph engine adds coordinates and replaces endpoints with node objects.
export function simulationData(graph: ReturnType<typeof filterGraph>) {
  return {
    nodes: graph.nodes.map((node) => ({ ...node })),
    links: graph.links.map((link) => ({ ...link })),
  };
}

export const nodeStyles = {
  United: { label: 'legend.united', color: '#8B7355' },
  Israel: { label: 'legend.israel', color: '#2D9596' },
  Judah: { label: 'legend.judah', color: '#7C3AED' },
  'Major Prophet': { label: 'legend.majorProphet', color: '#9B2335' },
  'Minor Prophet': { label: 'legend.minorProphet', color: '#C65D3B' },
  'Historical Prophet': { label: 'legend.historicalProphet', color: '#A8896C' },
  Book: { label: 'graph.books', color: '#6B7280' },
};

export const edgeStyles = {
  family: { color: '#D4A574', dash: [], width: 3 },
  grandfather: { color: '#B8956C', dash: [4, 3], width: 2 },
  uncle: { color: '#C4A570', dash: [2, 2], width: 2 },
  associated: { color: '#2D9596', dash: [], width: 2 },
  overlap: { color: 'rgba(107, 114, 128, 0.35)', dash: [2, 3], width: 0.5 },
  mentioned: { color: 'rgba(168, 137, 108, 0.5)', dash: [4, 4], width: 1 },
};

export function edgeStyle(type: string) {
  if (type.includes('Grandfather')) return edgeStyles.grandfather;
  if (type.includes('Uncle')) return edgeStyles.uncle;
  return edgeStyles[getEdgeCategory(type)];
}
