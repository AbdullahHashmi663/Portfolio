"use client";

import { useMemo, useState, useRef } from "react";
import type { Skill as DbSkill } from "@prisma/client";

type SkillNode = {
  id: string;
  name: string;
  x: number;
  y: number;
  category: string;
  level: number;
  description: string;
  projects: string[];
};

type Edge = { from: string; to: string };

const CATEGORY_COLORS: Record<string, string> = {
  Language: "#00e5ff",
  Framework: "#b300ff",
  Styling: "#ff6b35",
  Animation: "#00ff88",
  Database: "#ffd700",
  Cloud: "#ff4466",
  DevOps: "#aaa",
  Design: "#ff99cc",
  Tools: "#88aaff",
};

function categoryColor(category: string) {
  return CATEGORY_COLORS[category] ?? "#00e5ff";
}

function layoutSkills(skills: DbSkill[]): SkillNode[] {
  const centerX = 400;
  const centerY = 280;
  const radius = 200;

  return skills.map((skill, index) => {
    const angle = (2 * Math.PI * index) / Math.max(skills.length, 1) - Math.PI / 2;
    return {
      id: skill.id,
      name: skill.name,
      x: skill.graphX ?? centerX + radius * Math.cos(angle),
      y: skill.graphY ?? centerY + radius * Math.sin(angle),
      category: skill.category,
      level: skill.level,
      description: skill.description,
      projects: skill.projects.split(",").map((p) => p.trim()).filter(Boolean),
    };
  });
}

function buildEdges(skills: SkillNode[]): Edge[] {
  const edges: Edge[] = [];
  const byCategory = new Map<string, string[]>();

  skills.forEach((skill) => {
    if (!byCategory.has(skill.category)) byCategory.set(skill.category, []);
    byCategory.get(skill.category)!.push(skill.id);
  });

  byCategory.forEach((ids) => {
    for (let i = 0; i < ids.length - 1; i += 1) {
      edges.push({ from: ids[i], to: ids[i + 1] });
    }
  });

  return edges;
}

function getConnected(nodeId: string, edges: Edge[]) {
  const ids = new Set<string>();
  edges.forEach((edge) => {
    if (edge.from === nodeId) ids.add(edge.to);
    if (edge.to === nodeId) ids.add(edge.from);
  });
  return ids;
}

export default function SkillNetworkSection({ skills }: { skills: DbSkill[] }) {
  const [selected, setSelected] = useState<SkillNode | null>(null);
  const [connected, setConnected] = useState<Set<string>>(new Set());
  const svgRef = useRef<SVGSVGElement>(null);

  const nodes = useMemo(() => layoutSkills(skills), [skills]);
  const edges = useMemo(() => buildEdges(nodes), [nodes]);
  const categories = useMemo(
    () => Array.from(new Set(nodes.map((s) => s.category))),
    [nodes]
  );

  const handleClick = (skill: SkillNode) => {
    if (selected?.id === skill.id) {
      setSelected(null);
      setConnected(new Set());
    } else {
      setSelected(skill);
      setConnected(getConnected(skill.id, edges));
    }
  };

  const isActive = (id: string) => !selected || selected.id === id || connected.has(id);
  const isEdgeActive = (edge: Edge) =>
    !selected || edge.from === selected.id || edge.to === selected.id;

  if (skills.length === 0) {
    return (
      <p className="text-zinc-500 font-mono text-sm text-center">
        No skills configured yet.
      </p>
    );
  }

  return (
    <div className="w-full flex flex-col items-center px-4">
      <div className="text-center mb-10">
        <p className="text-[#00e5ff]/60 text-xs tracking-[0.5em] uppercase mb-2">
          — Interconnected —
        </p>
        <h2 className="text-4xl md:text-6xl font-black tracking-tighter uppercase text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.5)]">
          Skill <span className="text-[#b300ff]">Network</span>
        </h2>
        <p className="text-zinc-500 text-sm mt-3 font-mono">
          Click a node to explore connections
        </p>
      </div>

      <div className="flex flex-wrap justify-center gap-3 mb-8">
        {categories.map((cat) => (
          <span key={cat} className="flex items-center gap-1.5 text-xs font-mono text-zinc-400">
            <span
              style={{ background: categoryColor(cat) }}
              className="w-2.5 h-2.5 rounded-full inline-block"
            />
            {cat}
          </span>
        ))}
      </div>

      <div className="relative w-full max-w-[820px]">
        <svg
          ref={svgRef}
          viewBox="60 100 720 430"
          className="w-full"
          style={{ height: "clamp(340px, 55vw, 520px)" }}
          role="img"
          aria-label="Interactive skill network graph"
        >
          {edges.map((edge, index) => {
            const from = nodes.find((s) => s.id === edge.from);
            const to = nodes.find((s) => s.id === edge.to);
            if (!from || !to) return null;
            const active = isEdgeActive(edge);
            return (
              <line
                key={`${edge.from}-${edge.to}-${index}`}
                x1={from.x}
                y1={from.y}
                x2={to.x}
                y2={to.y}
                stroke={active ? "#00e5ff" : "#1a3a5c"}
                strokeWidth={active ? 1.5 : 0.6}
                strokeOpacity={active ? 0.6 : 0.2}
              />
            );
          })}

          {nodes.map((skill) => {
            const color = categoryColor(skill.category);
            const active = isActive(skill.id);
            const isSelected = selected?.id === skill.id;
            const r = isSelected ? 16 : 10;
            return (
              <g key={skill.id}>
                {isSelected && (
                  <circle
                    cx={skill.x}
                    cy={skill.y}
                    r={24}
                    fill="none"
                    stroke={color}
                    strokeWidth={1.5}
                    strokeOpacity={0.4}
                  />
                )}
                <circle
                  cx={skill.x}
                  cy={skill.y}
                  r={r}
                  fill={color}
                  fillOpacity={active ? (isSelected ? 0.9 : 0.7) : 0.15}
                  stroke={color}
                  strokeWidth={active ? 1.5 : 0.5}
                  strokeOpacity={active ? 1 : 0.2}
                  className="cursor-pointer"
                  role="button"
                  tabIndex={0}
                  aria-label={`${skill.name}, ${skill.level}% proficiency`}
                  onClick={() => handleClick(skill)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      handleClick(skill);
                    }
                  }}
                />
                <text
                  x={skill.x}
                  y={skill.y + r + 12}
                  textAnchor="middle"
                  fontSize="9"
                  fontFamily="monospace"
                  fill={active ? "#ffffff" : "#334"}
                  fillOpacity={active ? 1 : 0.3}
                  style={{ pointerEvents: "none", userSelect: "none" }}
                >
                  {skill.name}
                </text>
              </g>
            );
          })}
        </svg>

        {selected && (
          <div className="mt-6 w-full rounded-2xl border border-[#00e5ff]/40 bg-[#020c18]/95 backdrop-blur-md p-6 shadow-[0_0_40px_rgba(0,229,255,0.12)]">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span
                    style={{ background: categoryColor(selected.category) }}
                    className="w-3 h-3 rounded-full"
                  />
                  <span className="text-xs font-mono text-zinc-500 tracking-widest uppercase">
                    {selected.category}
                  </span>
                </div>
                <h3 className="text-2xl font-black uppercase text-white tracking-tight">
                  {selected.name}
                </h3>
              </div>
              <div className="flex flex-col items-end gap-1 min-w-[140px]">
                <span className="text-xs font-mono text-zinc-500">PROFICIENCY</span>
                <div className="flex items-center gap-2">
                  <div className="w-28 h-2 bg-[#0a192f] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${selected.level}%`,
                        background: `linear-gradient(90deg, #00e5ff, ${categoryColor(selected.category)})`,
                      }}
                    />
                  </div>
                  <span className="text-sm font-bold text-white">{selected.level}%</span>
                </div>
              </div>
            </div>

            <p className="text-zinc-400 text-sm leading-relaxed mb-4">{selected.description}</p>

            {selected.projects.length > 0 && (
              <div className="flex flex-wrap gap-2 items-center">
                <span className="text-xs font-mono text-zinc-500 mr-1">USED IN:</span>
                {selected.projects.map((project) => (
                  <span
                    key={project}
                    className="text-xs font-mono text-[#b300ff] bg-[#b300ff]/10 border border-[#b300ff]/30 px-2 py-0.5 rounded"
                  >
                    {project}
                  </span>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
