import { motion } from "framer-motion";
import contact from "@/data/contact.json";

const { terminal } = contact;
const lines = [terminal.command, ...terminal.lines];

export default function Terminal() {
  return (
    <div className="card mx-auto max-w-xl overflow-hidden font-mono text-sm">
      <div className="flex items-center gap-2 border-b border-line px-5 py-3">
        <span className="h-3 w-3 rounded-full bg-red-400" />
        <span className="h-3 w-3 rounded-full bg-yellow-400" />
        <span className="h-3 w-3 rounded-full bg-green-400" />
        <span className="ml-3 text-xs text-muted">{terminal.file}</span>
      </div>
      <div className="space-y-1.5 p-5">
        {lines.map((line, i) => (
          <motion.p
            key={line}
            className={
              i === 0 ? "text-accent" : "text-emerald-600 dark:text-emerald-300"
            }
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.5, duration: 0.3 }}
          >
            {line}
          </motion.p>
        ))}
        <span className="inline-block animate-blink text-accent">▋</span>
      </div>
    </div>
  );
}
