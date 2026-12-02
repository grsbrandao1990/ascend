"use client";
import { useEffect, useMemo } from "react";
import { Target, Trophy, Zap, type LucideIcon } from "lucide-react";
import { Orbs } from "@/components/backgrounds/Orbs";
import { buildOrbs, orbSetForLevel, type OrbSet } from "@/lib/orbs";
import { getBadgeForLevel } from "@/lib/levelBadge";

export type CelebrationVariant = "daily" | "weekly" | "monthly" | "levelup";

interface CelebrationModalProps {
  variant: CelebrationVariant;
  level?: number;
  onDismiss: () => void;
}

const DURATION = 4500;

const CONTENT: Record<
  CelebrationVariant,
  { Icon: LucideIcon; title: string; tagline: string; orbSet: OrbSet; seed: number }
> = {
  daily: {
    Icon: Target,
    title: "Meta diária atingida",
    tagline: "Mantenha o foco na produtividade.",
    orbSet: "gold",
    seed: 11,
  },
  weekly: {
    Icon: Trophy,
    title: "Meta da semana atingida",
    tagline: "Continue assim.",
    orbSet: "gold-indigo",
    seed: 23,
  },
  monthly: {
    Icon: Trophy,
    title: "Meta do mês atingida",
    tagline: "Resultado incrível. Continue assim.",
    orbSet: "gold-indigo",
    seed: 47,
  },
  levelup: {
    Icon: Zap,
    title: "Subiu de nível",
    tagline: "Cada vez mais produtivo. Continue assim.",
    orbSet: "gold",
    seed: 0,
  },
};

export function CelebrationModal({
  variant,
  level,
  onDismiss,
}: CelebrationModalProps) {
  useEffect(() => {
    const t = setTimeout(onDismiss, DURATION);
    return () => clearTimeout(t);
  }, [onDismiss]);

  const content = CONTENT[variant];
  const { Icon, title, tagline } = content;
  const isLevelUp = variant === "levelup" && level != null;
  const badge = isLevelUp ? getBadgeForLevel(level) : null;

  // Level up: os orbes seguem o rank (e a semente é o próprio nível). Demais: fixos por tipo.
  const orbs = useMemo(
    () =>
      isLevelUp
        ? buildOrbs(orbSetForLevel(level), level)
        : buildOrbs(content.orbSet, content.seed),
    [isLevelUp, level, content.orbSet, content.seed]
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onDismiss}
    >
      <div
        role="dialog"
        aria-label={title}
        className="celebration-enter relative mx-6 flex min-h-[420px] w-full max-w-[720px] flex-col overflow-hidden rounded-lg border border-primary/40 bg-background sm:h-[480px]"
        onClick={(e) => e.stopPropagation()}
      >
        <Orbs orbs={orbs} />

        <div className="relative flex flex-1 flex-col px-10 pt-10">
          <div className="mb-8 flex h-[52px] w-[52px] items-center justify-center rounded-full border-[1.5px] border-primary text-on-surface">
            <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
          </div>

          <h2 className="text-2xl font-bold uppercase tracking-[0.1em] text-on-surface sm:text-[28px]">
            {title}
          </h2>

          {isLevelUp && badge && (
            <>
              <p className="-ml-1 mt-3 text-[112px] font-bold leading-none tabular-nums text-primary">
                {level}
              </p>
              <p className="mt-6 text-[11px] font-bold uppercase tracking-[0.16em] text-on-surface-variant">
                {badge.name} · Níveis {badge.minLevel} a {badge.maxLevel}
              </p>
            </>
          )}
        </div>

        {/* Fio dourado e rodapé (o fio avança como contagem do tempo da celebração) */}
        <div className="relative pl-10">
          <div className="h-0.5 bg-primary/30">
            <div
              className="h-full bg-primary"
              style={{ animation: `celebration-progress ${DURATION}ms linear forwards` }}
            />
          </div>
          <div className="flex items-center justify-between py-4 pr-5">
            <p className="text-xs text-on-surface/90">{tagline}</p>
            <p className="text-[13px] font-bold uppercase tracking-[0.22em] text-on-surface">
              Ascend
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
