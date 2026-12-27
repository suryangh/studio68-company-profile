"use client";

import React, { useState } from "react";
import Link from "next/link";
import type { ProjectCaseStudy } from "@/data/projects";
import { AnimatedBorders } from "./AnimatedBorders";
import { ProjectArtwork } from "./ProjectArtwork";

interface OtherWorkFloatListProps {
  projects: ProjectCaseStudy[];
}

export function OtherWorkFloatList({ projects }: OtherWorkFloatListProps) {
  const [hovered, setHovered] = useState<ProjectCaseStudy | null>(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });

  const onMouseMove = (e: React.MouseEvent) => {
    setPos({ x: e.clientX, y: e.clientY });
  };

  return (
    <div className="relative" onMouseMove={onMouseMove}>
      <ul className="list-none m-0 p-0">
        {projects.map((project) => (
          <li key={project.slug} className="relative">
            <Link
              href={`/work/${project.slug}`}
              className="float-row"
              data-cursor="pointer"
              onMouseEnter={() => setHovered(project)}
              onMouseLeave={() => setHovered(null)}
              onFocus={() => setHovered(project)}
              onBlur={() => setHovered(null)}
            >
              <span>{project.title}</span>
              <span className="hidden sm:inline-block">{project.category}</span>
            </Link>
            <AnimatedBorders bottom />
          </li>
        ))}
      </ul>

      {/* Floating 1:1 square preview image on desktop hover (OddCommon FloatList pattern) */}
      {hovered && (
        <div
          className="hidden lg:block fixed pointer-events-none z-50 w-[280px] h-[280px] border"
          style={{
            left: Math.min(pos.x + 28, typeof window !== "undefined" ? window.innerWidth - 310 : pos.x),
            top: Math.max(96, pos.y - 140),
            borderColor: "var(--fg-color)",
          }}
          aria-hidden="true"
        >
          <ProjectArtwork project={hovered} variant="square" />
        </div>
      )}
    </div>
  );
}
