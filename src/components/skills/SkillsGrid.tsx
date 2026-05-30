"use client";

import { SkillCategoryCard } from "@/components/skills/SkillCategoryCard";
import { SKILL_CATEGORIES } from "@/lib/skills-data";

export function SkillsGrid() {
  return (
    <div className="skills-bento grid grid-cols-1 gap-5 lg:grid-cols-2 lg:gap-6">
      {SKILL_CATEGORIES.map((category, i) => (
        <SkillCategoryCard
          key={category.id}
          categoryId={category.id}
          title={category.title}
          skills={category.skills}
          proficiency={category.proficiency}
          index={i}
        />
      ))}
    </div>
  );
}
