import { motion } from "framer-motion";
import Tag from "@/components/ui/Tag";
import type { Company } from "@/types";

export default function CompanyDetail({ company, role, period, website, projects, technologies }: Company) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      transition={{ duration: 0.3 }}
      className="card p-6 sm:p-8"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-2xl font-bold">{company}</h3>
          <p className="text-muted">{role}</p>
        </div>
        <div className="text-right text-sm">
          <p className="text-muted">{period}</p>
          <a href={website} target="_blank" rel="noreferrer" className="font-medium text-accent hover:underline">
            Website
          </a>
        </div>
      </div>

      <h4 className="mt-6 font-semibold">Projects & Contributions</h4>
      <ul className="mt-3 space-y-2 text-sm text-muted">
        {projects.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="text-accent">▹</span>
            {item}
          </li>
        ))}
      </ul>

      <h4 className="mt-6 font-semibold">Technologies Used</h4>
      <div className="mt-3 flex flex-wrap gap-2">
        {technologies.map((tech) => (
          <Tag key={tech} label={tech} />
        ))}
      </div>
    </motion.div>
  );
}
