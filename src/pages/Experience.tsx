import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import CompanyDetail from "@/components/experience/CompanyDetail";
import experience from "@/data/experience.json";

export default function Experience() {
  const [activeId, setActiveId] = useState(experience.items[0].id);
  const active = experience.items.find((item) => item.id === activeId) ?? experience.items[0];

  return (
    <Section id="experience" title={experience.title} subtitle={experience.subtitle} blob="right">
      <Reveal className="grid gap-4 sm:grid-cols-3">
        {experience.items.map(({ id, company, role, logo }) => (
          <button
            key={id}
            onClick={() => setActiveId(id)}
            className={`card card-hover flex items-center gap-4 p-4 text-left ${
              id === activeId ? "border-accent bg-subtle/60 shadow-glow" : ""
            }`}
          >
            <img src={logo} alt="" className="h-12 w-12 rounded-xl" />
            <span>
              <span className="block font-bold">{company}</span>
              <span className="block text-xs text-muted">{role}</span>
            </span>
          </button>
        ))}
      </Reveal>

      <div className="mt-6">
        <AnimatePresence mode="wait">
          <CompanyDetail key={active.id} {...active} />
        </AnimatePresence>
      </div>

      <Reveal className="mt-20">
        <h3 className="text-center text-xl font-bold">{experience.trustedTitle}</h3>
        <ul className="mt-8 flex flex-wrap items-center justify-center gap-10">
          {experience.items.map(({ id, company, logo, website }) => (
            <li key={id}>
              <a href={website} target="_blank" rel="noreferrer" className="block opacity-60 grayscale transition hover:scale-110 hover:opacity-100 hover:grayscale-0">
                <img src={logo} alt={company} className="h-14 w-14 rounded-xl" />
              </a>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
