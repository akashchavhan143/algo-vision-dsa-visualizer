import * as d3 from "d3";
import { useEffect, useRef } from "react";

const edgeMatches = (activeEdge, source, target) =>
  activeEdge &&
  ((activeEdge.source === source && activeEdge.target === target) ||
    (activeEdge.source === target && activeEdge.target === source));

export default function GraphVisualizer({ state, highlight = {} }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!svgRef.current) {
      return undefined;
    }

    const width = 760;
    const height = 430;
    const svg = d3.select(svgRef.current);
    svg.selectAll("*").remove();

    const nodes = state.nodes.map((node) => ({ ...node }));
    const links = state.edges.map((edge) => ({ ...edge }));

    const simulation = d3
      .forceSimulation(nodes)
      .force("link", d3.forceLink(links).id((node) => node.id).distance(120))
      .force("charge", d3.forceManyBody().strength(-380))
      .force("center", d3.forceCenter(width / 2, height / 2));

    const link = svg
      .append("g")
      .attr("stroke-width", 3)
      .selectAll("line")
      .data(links)
      .join("line")
      .attr("stroke", (edge) =>
        edgeMatches(highlight.activeEdge, edge.source.id ?? edge.source, edge.target.id ?? edge.target) ? "#ff6b3d" : "rgba(148, 163, 184, 0.6)"
      );

    const node = svg
      .append("g")
      .selectAll("g")
      .data(nodes)
      .join("g");

    node
      .append("circle")
      .attr("r", 28)
      .attr("fill", (nodeDatum) => {
        if ((highlight.visitedNodeIds ?? []).includes(nodeDatum.id)) return "#10b981";
        if ((highlight.activeNodeIds ?? []).includes(nodeDatum.id)) return "#ff6b3d";
        return "#0f172a";
      })
      .attr("stroke", "rgba(255,255,255,0.8)")
      .attr("stroke-width", 3);

    node
      .append("text")
      .text((nodeDatum) => nodeDatum.label)
      .attr("fill", "white")
      .attr("text-anchor", "middle")
      .attr("dy", 5)
      .attr("font-size", 14)
      .attr("font-weight", 700);

    simulation.on("tick", () => {
      link
        .attr("x1", (edge) => edge.source.x)
        .attr("y1", (edge) => edge.source.y)
        .attr("x2", (edge) => edge.target.x)
        .attr("y2", (edge) => edge.target.y);

      node.attr("transform", (nodeDatum) => `translate(${nodeDatum.x},${nodeDatum.y})`);
    });

    return () => {
      simulation.stop();
    };
  }, [highlight.activeEdge, highlight.activeNodeIds, highlight.visitedNodeIds, state]);

  return <svg ref={svgRef} className="tree-svg" viewBox="0 0 760 430" />;
}
