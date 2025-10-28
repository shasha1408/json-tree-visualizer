import React, { useState } from "react";
import ReactFlow, { MiniMap, Controls, Background } from "reactflow";
import "reactflow/dist/style.css";

export default function App() {
  const [input, setInput] = useState("");
  const [jsonData, setJsonData] = useState(null);
  const [error, setError] = useState("");

  const handleParse = () => {
    try {
      const parsed = JSON.parse(input);
      setJsonData(parsed);
      setError("");
    } catch (err) {
      setError("Invalid JSON! Please check your input.");
      setJsonData(null);
    }
  };

  const buildNodes = (obj, parentId = "root", depth = 0) => {
    const nodes = [];
    const edges = [];
    let count = 0;

    for (const key in obj) {
      const id = `${parentId}-${key}-${depth}-${count}`;
      nodes.push({
        id,
        data: { label: `${key}: ${JSON.stringify(obj[key])}` },
        position: { x: depth * 250, y: count * 80 },
      });

      if (parentId !== "root") {
        edges.push({ id: `e-${parentId}-${id}`, source: parentId, target: id });
      }

      if (typeof obj[key] === "object" && obj[key] !== null) {
        const { nodes: childNodes, edges: childEdges } = buildNodes(
          obj[key],
          id,
          depth + 1
        );
        nodes.push(...childNodes);
        edges.push(...childEdges);
      }
      count++;
    }
    return { nodes, edges };
  };

  const { nodes, edges } = jsonData ? buildNodes(jsonData) : { nodes: [], edges: [] };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>JSON Tree Visualizer 🌳</h2>
      <textarea
        style={{ width: "100%", height: "150px" }}
        placeholder='Enter JSON here...'
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />
      <button onClick={handleParse} style={{ marginTop: "10px" }}>
        Parse JSON
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {jsonData && (
        <div style={{ height: "500px", border: "1px solid #ccc", marginTop: "20px" }}>
          <ReactFlow nodes={nodes} edges={edges} fitView>
            <MiniMap />
            <Controls />
            <Background />
          </ReactFlow>
        </div>
      )}
    </div>
  );
}
