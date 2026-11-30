import dagre from "@dagrejs/dagre";
import {
  Background,
  BaseEdge,
  Controls,
  getBezierPath,
  MarkerType,
  Position,
  ReactFlow,
  useInternalNode,
  type Edge,
  type EdgeProps,
  type Node,
  type XYPosition,
} from "@xyflow/react";
import { useMemo } from "react";
import type { ArchitectureGraph } from "@/types/portfolio";
import "@xyflow/react/dist/style.css";

const nodeWidth = 208;
const nodeHeight = 78;

type RoutedEdge = Edge<{
  path: string;
  labelX: number;
  labelY: number;
  sourceOrigin: XYPosition;
  targetOrigin: XYPosition;
}>;

function moved(position: XYPosition | undefined, origin: XYPosition) {
  return position && (position.x !== origin.x || position.y !== origin.y);
}

function RelationshipEdge({
  data,
  label,
  markerEnd,
  style,
  source,
  target,
  sourceX,
  sourceY,
  sourcePosition,
  targetX,
  targetY,
  targetPosition,
}: EdgeProps<RoutedEdge>) {
  const sourceNode = useInternalNode(source);
  const targetNode = useInternalNode(target);
  if (!data) return null;

  const [path, labelX, labelY] =
    moved(sourceNode?.position, data.sourceOrigin) ||
    moved(targetNode?.position, data.targetOrigin)
      ? getBezierPath({
          sourceX,
          sourceY,
          sourcePosition,
          targetX,
          targetY,
          targetPosition,
        })
      : [data.path, data.labelX, data.labelY];

  return (
    <BaseEdge
      path={path}
      markerEnd={markerEnd}
      style={style}
      label={label}
      labelX={labelX}
      labelY={labelY}
      labelStyle={{ fill: "hsl(var(--foreground))", fontSize: 11 }}
      labelBgStyle={{ fill: "hsl(var(--muted))" }}
    />
  );
}

const edgeTypes = { relationship: RelationshipEdge };

function layoutArchitecture(
  { nodes, edges }: ArchitectureGraph,
  horizontal: boolean,
) {
  const hasClassMembers = nodes.some(({ members }) => Boolean(members));
  const graph = new dagre.graphlib.Graph({ multigraph: true })
    .setGraph({
      rankdir: horizontal ? "LR" : "TB",
      nodesep: 40,
      ranksep: hasClassMembers ? 105 : 72,
    })
    .setDefaultEdgeLabel(() => ({}));

  for (const { id, members } of nodes) {
    const width = Math.max(
      nodeWidth,
      ...(members ?? []).map((member) => member.length * 7.25 + 26),
    );
    graph.setNode(id, {
      width,
      height: members ? 46 + members.length * 18 : nodeHeight,
    });
  }
  const namedEdges = edges.map((edge, index) => ({
    ...edge,
    id: `edge-${index}`,
  }));
  for (const { id, source, target, label } of namedEdges) {
    graph.setEdge(
      source,
      target,
      label ? { width: label.length * 6 + 12, height: 20, labelpos: "c" } : {},
      id,
    );
  }

  dagre.layout(graph);

  const flowNodes: Node[] = nodes.map(({ id, label, members }) => {
    const { x, y, width, height } = graph.node(id);
    const [title, detail] = label.split(" · ", 2);
    return {
      id,
      ariaLabel: members ? `${label}: ${members.join(", ")}` : label,
      className: members ? "[&_.react-flow__handle]:opacity-0" : undefined,
      position: { x: x - width / 2, y: y - height / 2 },
      sourcePosition: horizontal ? Position.Right : Position.Bottom,
      targetPosition: horizontal ? Position.Left : Position.Top,
      data: {
        label: (
          <>
            <span className="block text-sm font-semibold text-foreground">
              {title}
            </span>
            {members ? (
              <ul className="mt-1 border-t border-border pt-1 text-left font-mono text-xs leading-[18px] text-muted-foreground">
                {members.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            ) : (
              detail && (
                <span className="mt-1 block text-xs leading-snug text-muted-foreground">
                  {detail}
                </span>
              )
            )}
          </>
        ),
      },
      style: {
        width,
        height,
        border: "1px solid var(--border)",
        borderRadius: "var(--radius)",
        backgroundColor: "hsl(var(--card))",
        display: "grid",
        placeContent: "center",
        padding: "8px 12px",
      },
    };
  });

  const origins = new Map(flowNodes.map(({ id, position }) => [id, position]));
  const flowEdges: Edge[] = namedEdges.map(({ id, source, target, label }) => {
    const route: { points: { x: number; y: number }[]; x: number; y: number } =
      graph.edge({ v: source, w: target, name: id });
    return {
      id,
      source,
      target,
      label,
      ...(label && {
        type: "relationship",
        ariaLabel: label,
        data: {
          path: route.points
            .map(({ x, y }, index) => `${index === 0 ? "M" : "L"} ${x} ${y}`)
            .join(" "),
          labelX: route.x,
          labelY: route.y,
          sourceOrigin: origins.get(source)!,
          targetOrigin: origins.get(target)!,
        },
      }),
      style: { stroke: "hsl(var(--muted-foreground))", strokeWidth: 1.5 },
      markerEnd: { type: MarkerType.ArrowClosed, color: "hsl(var(--muted-foreground))" },
    };
  });

  return { nodes: flowNodes, edges: flowEdges };
}

export default function ArchitectureFlow({
  architecture,
  label = "System architecture diagram",
  horizontal = false,
}: {
  architecture: ArchitectureGraph;
  label?: string;
  horizontal?: boolean;
}) {
  const { nodes, edges } = useMemo(
    () => layoutArchitecture(architecture, horizontal),
    [architecture, horizontal],
  );

  return (
    <div
      role="region"
      aria-label={label}
      className="h-[360px] overflow-hidden rounded-xl border border-border bg-muted sm:h-[440px]"
    >
      <ReactFlow
        nodes={nodes}
        edges={edges}
        edgeTypes={edgeTypes}
        zoomOnPinch
        zoomOnScroll={false}
        zoomOnDoubleClick
        fitView
        fitViewOptions={{ padding: 0.12, maxZoom: 1 }}
        minZoom={0.25}
        maxZoom={2.5}
        nodesDraggable={false}
        panOnDrag
        nodesConnectable={false}
        elementsSelectable={false}
      >
        <Background color="hsl(var(--border))" gap={16} />
        <Controls showInteractive={false} />
      </ReactFlow>
    </div>
  );
}
