import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import type { Skill } from "@/types";

interface SkillModalProps {
  skill: Skill | null;
  onClose: () => void;
}

export default function SkillModal({ skill, onClose }: SkillModalProps) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  return (
    <AnimatePresence>
      {skill && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-bg/70 p-5 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-label={skill.name}
            className="card relative w-full max-w-sm bg-surface p-6 shadow-glow"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.9, y: 20 }}
            onClick={(e) => e.stopPropagation()}
          >
            <button onClick={onClose} aria-label="Close" className="absolute right-4 top-4 text-muted hover:text-accent">
              <X size={18} />
            </button>
            <div className="flex items-center gap-4">
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-white p-2">
                <img src={skill.icon} alt="" className="h-full w-full" />
              </span>
              <div>
                <h4 className="text-xl font-bold">{skill.name}</h4>
                <p className="text-sm text-muted">{skill.years}+ years of experience</p>
              </div>
            </div>
            <p className="mt-5 text-sm leading-relaxed text-muted">{skill.description}</p>
            <div className="mt-5 flex justify-between text-sm font-medium">
              <span>Proficiency</span>
              <span className="text-accent">{skill.level}%</span>
            </div>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-subtle">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-accent to-accent2"
                initial={{ width: 0 }}
                animate={{ width: `${skill.level}%` }}
                transition={{ duration: 0.8 }}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
