import { useCallback, useMemo, useRef, useState } from 'react';
import ForceGraph, { type ForceGraphMethods, type NodeObject } from 'react-force-graph-2d';
import type { Locale } from '../../lib/site';
import type { GraphData, GraphNode } from './data/graphData';
import { translations } from './data/labels';
import { edgeStyle, nodeStyles, simulationData } from './graph';

type Relationship = { type: string };
type Point = NodeObject<GraphNode>;

function paintHitArea(node: Point, color: string, context: CanvasRenderingContext2D) {
  context.fillStyle = color;
  context.beginPath();
  context.arc(node.x ?? 0, node.y ?? 0, 8, 0, 2 * Math.PI);
  context.fill();
}

interface Props {
  graph: GraphData;
  locale: Locale;
  size: { width: number; height: number };
}

export default function GraphCanvas({ graph, locale, size }: Props) {
  const graphRef = useRef<ForceGraphMethods<GraphNode, Relationship>>(undefined);
  const [hovered, setHovered] = useState<GraphNode | null>(null);
  const [reduceMotion] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);
  const data = useMemo(() => simulationData(graph), [graph]);
  const zh = locale === 'zh-TW';
  const copy = translations[locale];

  const paintNode = useCallback(
    (node: Point, ctx: CanvasRenderingContext2D, scale: number) => {
      const { x = 0, y = 0 } = node;
      const radius = node.group === 'Book' ? 4 : 6;
      const active = hovered?.id === node.id;
      ctx.beginPath();
      ctx.arc(x, y, active ? radius * 1.5 : radius, 0, 2 * Math.PI);
      ctx.fillStyle = nodeStyles[node.subgroup].color;
      ctx.fill();
      if (active) {
        ctx.strokeStyle = 'rgba(255,255,255,0.8)';
        ctx.lineWidth = 2 / scale;
        ctx.stroke();
      }
      const fontSize = Math.max(12 / scale, 3);
      ctx.font = `${fontSize}px "Crimson Text", serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = active ? '#1a1a1a' : '#4a3f35';
      ctx.fillText(node.label, x, y + radius + fontSize);
    },
    [hovered],
  );

  function zoom(factor: number) {
    const canvas = graphRef.current;
    if (canvas) canvas.zoom(canvas.zoom() * factor);
  }
  return (
    <>
      <div
        className="graph-canvas"
        aria-hidden="true"
        onPointerLeave={(event) => {
          if (event.pointerType === 'mouse') setHovered(null);
        }}
      >
        <ForceGraph<GraphNode, Relationship>
          ref={graphRef}
          graphData={data}
          width={size.width}
          height={size.height}
          nodeCanvasObject={paintNode}
          nodePointerAreaPaint={paintHitArea}
          linkWidth={(link) => edgeStyle(link.type).width}
          linkColor={(link) => edgeStyle(link.type).color}
          linkLineDash={(link) => edgeStyle(link.type).dash}
          onNodeHover={setHovered}
          onNodeClick={setHovered}
          onBackgroundClick={() => setHovered(null)}
          warmupTicks={reduceMotion ? 100 : 0}
          cooldownTicks={reduceMotion ? 0 : 100}
          d3AlphaDecay={0.02}
          d3VelocityDecay={0.3}
          backgroundColor="transparent"
        />
      </div>
      <div className="graph-zoom">
        <button type="button" aria-label={zh ? '放大' : 'Zoom in'} onClick={() => zoom(1.5)}>
          +
        </button>
        <button type="button" aria-label={zh ? '縮小' : 'Zoom out'} onClick={() => zoom(1 / 1.5)}>
          −
        </button>
        <button type="button" onClick={() => graphRef.current?.zoomToFit(0, 30)}>
          {zh ? '全圖' : 'Fit'}
        </button>
      </div>
      {hovered && data.nodes.some(({ id }) => id === hovered.id) && (
        <div className="graph-tooltip">
          <strong lang="en">{hovered.label}</strong>
          <div>{copy[nodeStyles[hovered.subgroup].label]}</div>
        </div>
      )}
    </>
  );
}
