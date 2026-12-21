import {
  Database,
  Layers,
  ShieldCheck,
  Zap,
  type LucideIcon,
} from "lucide-react";
import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import CodeBlock from "@/components/about/CodeBlock";
import SkillMarquee from "@/components/about/SkillMarquee";
import profile from "@/data/profile.json";
import skills from "@/data/skills.json";

const icons: Record<string, LucideIcon> = {
  layers: Layers,
  zap: Zap,
  shield: ShieldCheck,
  database: Database,
};

const { about } = profile;

export default function About() {
  return (
    <Section
      id="about"
      title={about.title}
      subtitle={about.summary}
      blob="right"
    >
      <Reveal>
        <CodeBlock file={about.codeFile} data={about.developer} />
      </Reveal>

      <Reveal className="mt-20">
        <h3 className="mb-2 text-center text-2xl font-bold">{skills.title}</h3>
        <SkillMarquee />
      </Reveal>

      <div className="mt-20 grid gap-6 sm:grid-cols-2">
        {about.highlights.map(({ icon, title, description }, i) => {
          const Icon = icons[icon] ?? Layers;
          return (
            <Reveal key={title} delay={i * 0.1}>
              <div className="card card-hover flex h-full gap-4 p-6">
                <span className="icon-chip h-12 w-12">
                  <Icon size={22} />
                </span>
                <div>
                  <h4 className="font-bold">{title}</h4>
                  <p className="mt-1 text-sm leading-relaxed text-muted">
                    {description}
                  </p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </Section>
  );
}
