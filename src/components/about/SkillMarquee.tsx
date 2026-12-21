import { useState } from "react";
import SkillModal from "./SkillModal";
import skills from "@/data/skills.json";
import type { Skill } from "@/types";

export default function SkillMarquee() {
  const [selected, setSelected] = useState<Skill | null>(null);
  const loop = [...skills.items, ...skills.items];

  return (
    <>
      <p className="mb-6 text-center text-sm text-muted">{skills.hint}</p>
      <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee gap-4 py-3 hover:[animation-play-state:paused]">
          {loop.map((skill, i) => (
            <button
              key={`${skill.name}-${i}`}
              onClick={() => setSelected(skill)}
              className="card card-hover w-44 p-4 text-left"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-white p-1.5">
                  <img src={skill.icon} alt="" className="h-full w-full" loading="lazy" />
                </span>
                <span className="text-sm font-semibold">{skill.name}</span>
              </div>
              <p className="mt-3 text-right text-xs text-muted">{skill.level}%</p>
            </button>
          ))}
        </div>
      </div>
      <SkillModal skill={selected} onClose={() => setSelected(null)} />
    </>
  );
}
