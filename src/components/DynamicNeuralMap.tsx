"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

interface Neuron {
  id: number;
  x: number;
  y: number;
  active: boolean;
}

interface Connection {
  id: string;
  from: Neuron;
  to: Neuron;
}

export default function NeuralNetwork() {
  const [neurons, setNeurons] = useState<Neuron[]>([]);
  const [connections, setConnections] = useState<Connection[]>([]);

  // Initialize neurons and connections
  useEffect(() => {
    const nodes: Neuron[] = Array.from({ length: 50 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      active: false,
    }));
    setNeurons(nodes);

    // Build sparse connections (8% chance)
    const conns: Connection[] = [];
    nodes.forEach((n1, i) => {
      nodes.forEach((n2, j) => {
        if (i < j && Math.random() < 0.05) {
          conns.push({ id: `${i}-${j}`, from: n1, to: n2 });
        }
      });
    });
    setConnections(conns);

    // Random neuron activation
    const interval = setInterval(() => {
      setNeurons((prev) =>
        prev.map((n) =>
          Math.random() < 0.15 ? { ...n, active: !n.active } : n
        )
      );
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex items-center justify-center h-60 w-full">
      <svg
        viewBox="0 0 100 100"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Connections */}
        {connections.map((c) => (
          <g key={c.id}>
            <line
              x1={c.from.x}
              y1={c.from.y}
              x2={c.to.x}
              y2={c.to.y}
              stroke="#10b98120"
              strokeWidth="0.4"
            />
            {/* Flowing signal animation */}
            {c.from.active && (
              <motion.circle
                cx={c.from.x}
                cy={c.from.y}
                r={0.8}
                fill="#10b981"
                initial={{ cx: c.from.x, cy: c.from.y }}
                animate={{ cx: c.to.x, cy: c.to.y }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
              />
            )}
          </g>
        ))}

        {/* Neurons */}
        {neurons.map((n) => (
          <g key={n.id}>
            {/* Firing ripple */}
            {n.active && (
              <motion.circle
                cx={n.x}
                cy={n.y}
                r={2}
                stroke="#10b981"
                strokeWidth="0.3"
                fill="none"
                initial={{ r: 2, opacity: 0.8 }}
                animate={{ r: 6, opacity: 0 }}
                transition={{ duration: 1, ease: "easeOut" }}
              />
            )}

            {/* Neuron body */}
            <motion.circle
              cx={n.x}
              cy={n.y}
              r={1.8}
              initial={{ fill: "#444444ff" }}
              animate={{
                fill: n.active ? "#10b981" : "#444444ff",
                filter: n.active
                  ? "drop-shadow(0px 0px 6px #10b981)"
                  : "drop-shadow(0px 0px 0px #000)",
              }}
              transition={{ duration: 0.5 }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}

// import * as d3 from "d3";
// import "d3-weighted-voronoi";
// import "d3-voronoi-map";
// import data from "./data.json";
// import { voronoiTreemap } from "d3-voronoi-treemap";
// import "./styles.css";

// let WIDTH, HEIGHT, HALF_WIDTH, HALF_HEIGHT, TREEMAP_RADIUS;

// const _voronoiTreemap = voronoiTreemap();
// let hierarchy, circlingPolygon;

// const fontScale = d3.scaleLinear();

// let svg, drawingArea, treemapContainer;

// svg = d3.select("svg");
// WIDTH = +svg.node().getBoundingClientRect().width;
// HEIGHT = +svg.node().getBoundingClientRect().height;
// HALF_WIDTH = WIDTH / 2;
// HALF_HEIGHT = HEIGHT / 2;
// TREEMAP_RADIUS = Math.min(HALF_WIDTH, HALF_HEIGHT);
// svg.attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);

// init(data);

// window.addEventListener("resize", () => {
//   WIDTH = +svg.node().getBoundingClientRect().width;
//   HEIGHT = +svg.node().getBoundingClientRect().height;
//   HALF_WIDTH = WIDTH / 2;
//   HALF_HEIGHT = HEIGHT / 2;
//   TREEMAP_RADIUS = Math.min(HALF_WIDTH, HALF_HEIGHT);
//   svg.attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);
//   init(data);
// });

// function init(rootData) {
//   initData();
//   initLayout();
//   hierarchy = d3.hierarchy({ children: rootData }).sum((d) => d.votes);
//   _voronoiTreemap.clip(circlingPolygon)(hierarchy);

//   drawTreemap(hierarchy);
// }

// function initData() {
//   circlingPolygon = computeCirclingPolygon();
//   fontScale.domain([1, 10]).range([10, 25]).clamp(true); // Tamaño mínimo y máximo del texto
// }

// function computeCirclingPolygon() {
//   return [
//     [0, 0],
//     [WIDTH, 0],
//     [WIDTH, HEIGHT],
//     [0, HEIGHT]
//   ];
// }

// function initLayout() {
//   drawingArea = svg.append("g").classed("drawingArea", true);
//   treemapContainer = drawingArea.append("g").classed("treemap-container", true);

//   treemapContainer
//     .append("path")
//     .classed("world", true)
//     .attr("transform", `translate(${-TREEMAP_RADIUS}, ${-TREEMAP_RADIUS})`)
//     .attr("d", `M${circlingPolygon.join(",")}Z`);
// }

// function drawTreemap(hierarchy) {
//   const leaves = hierarchy.leaves();

//   const line = d3.line().curve(d3.curveCardinalClosed.tension(1.1));

//   treemapContainer
//     .append("g")
//     .classed("cells", true)
//     .selectAll(".cell")
//     .data(leaves)
//     .enter()
//     .append("path")
//     .classed("cell", true)
//     .attr("d", (d) => line(d.polygon))
//     .style("stroke", "white") // color del borde
//     .style("stroke-width", "10px") // anchura del borde
//     .style("fill", (d) => d.data.color); // color de fondo del polígono

//   const labels = treemapContainer
//     .append("g")
//     .classed("labels", true)
//     .selectAll(".label")
//     .data(leaves)
//     .enter()
//     .append("g")
//     .classed("label", true)
//     .attr(
//       "transform",
//       (d) => `translate(${d.polygon.site.x}, ${d.polygon.site.y})`
//     )
//     .style("font-size", (d) => fontScale(d.data.votes));

//   labels
//     .append("text")
//     .classed("name", true)
//     .html((d) => d.data.term);
//   labels
//     .append("text")
//     .classed("value", true)
//     .text((d) => `${d.data.votes}%`);
// }
