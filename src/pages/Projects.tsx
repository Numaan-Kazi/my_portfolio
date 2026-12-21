import Section from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import ProjectCard from "@/components/projects/ProjectCard";
import projects from "@/data/projects.json";

export default function Projects() {
  return (
    <Section id="projects" title={projects.title} subtitle={projects.subtitle} blob="left">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projects.items.map((project, i) => (
          <Reveal key={project.id} delay={i * 0.12}>
            <ProjectCard {...project} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
