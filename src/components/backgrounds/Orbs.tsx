import type { CSSProperties } from "react";
import type { OrbSpec } from "@/lib/orbs";

interface OrbsProps {
  orbs: OrbSpec[];
  className?: string;
}

/**
 * Gradientes difusos animados (deriva + respiração, ver .orb em globals.css).
 * Preenche o contêiner pai, que precisa de `relative overflow-hidden`.
 * Decorativo: não recebe foco nem cliques.
 */
export function Orbs({ orbs, className = "" }: OrbsProps) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {orbs.map((o, i) => (
        <div
          key={i}
          className="orb"
          style={
            {
              left: `${o.x * 100}%`,
              top: `${o.y * 100}%`,
              width: `${o.r * 200}%`,
              background: `radial-gradient(circle closest-side, rgba(${o.c},${o.a}), rgba(${o.c},0))`,
              "--dd": `${o.dd}s`,
              "--dl": `${o.dl}s`,
              "--dx": `${o.dx}px`,
              "--dy": `${o.dy}px`,
              "--bd": `${o.bd}s`,
              "--bl": `${o.bl}s`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
