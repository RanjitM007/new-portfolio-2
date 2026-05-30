"use client";

import { BainSplitAnimations } from "@/components/experience/timeline-animations/bain-animations";
import { RoleSideAnimation } from "@/components/experience/timeline-animations";

interface TimelineSideAnimationProps {
  roleId: string;
  active: boolean;
  side: "left" | "right";
  technologies: readonly string[];
}

export function TimelineSideAnimation({
  roleId,
  active,
  side,
  technologies,
}: TimelineSideAnimationProps) {
  const pad = side === "left" ? "lg:pr-2" : "lg:pl-2";

  if (roleId === "bain") {
    return (
      <div className={`h-full w-full ${pad}`}>
        <BainSplitAnimations
          active={active}
          side={side}
          technologies={technologies}
        />
      </div>
    );
  }

  return (
    <div className={`h-full w-full ${side === "left" ? "lg:pr-4" : "lg:pl-4"}`}>
      <RoleSideAnimation
        roleId={roleId}
        active={active}
        side={side}
        technologies={technologies}
      />
    </div>
  );
}
