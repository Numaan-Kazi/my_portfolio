import { ExternalLink, GitFork, Github, Star } from "lucide-react";
import Tag from "@/components/ui/Tag";
import type { Project } from "@/types";

export default function ProjectCard({
  title,
  status,
  stars,
  forks,
  description,
  image,
  tags,
  demoUrl,
  codeUrl,
}: Project) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative overflow-hidden">
        <img
          src={image}
          alt={title}
          className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute left-3 top-3 rounded-full bg-gradient-to-r from-accent to-accent2 px-3 py-1 text-xs font-semibold text-accent-fg">
          {status}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-xl font-bold">{title}</h3>
          <div className="flex shrink-0 gap-3 pt-1 text-xs text-muted">
            <span className="flex items-center gap-1">
              <Star size={14} /> {stars}
            </span>
            <span className="flex items-center gap-1">
              <GitFork size={14} /> {forks}
            </span>
          </div>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-muted">{description}</p>

        <div className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <Tag key={tag} label={tag} />
          ))}
        </div>

        <div className="mt-auto flex gap-3 pt-6">
          <a
            href={demoUrl}
            target="_blank"
            rel="noreferrer"
            className="btn-gradient flex-1 justify-center"
          >
            <ExternalLink size={16} /> Demo
          </a>
          <a
            href={codeUrl}
            target="_blank"
            rel="noreferrer"
            className="card card-hover flex flex-1 items-center justify-center gap-2 text-sm font-semibold"
          >
            <Github size={16} /> Code
          </a>
        </div>
      </div>
    </article>
  );
}
