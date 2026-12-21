import { useState } from "react";
import { motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import ThemeToggle from "@/components/ui/ThemeToggle";
import { useActiveSection } from "@/hooks/useActiveSection";
import profile from "@/data/profile.json";
import navigation from "@/data/navigation.json";

const sectionIds = navigation.map(({ href }) => href.slice(1));

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  return (
    <motion.header
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 border-b border-line bg-bg/70 backdrop-blur-xl"
    >
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
        <a
          href="#home"
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-accent to-accent2 font-mono text-sm font-bold text-accent-fg"
        >
          {profile.initials}
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {navigation.map(({ label, href }) => {
            const isActive = active === href.slice(1);
            return (
              <li key={href} className="relative">
                <a
                  href={href}
                  className={`block px-4 py-2 text-sm font-medium transition-colors hover:text-accent ${
                    isActive ? "text-accent" : "text-muted"
                  }`}
                >
                  {label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute inset-x-4 -bottom-0.5 h-0.5 rounded-full bg-gradient-to-r from-accent to-accent2"
                  />
                )}
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            className="card flex h-10 w-10 items-center justify-center text-muted md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg/95 px-5 py-3 md:hidden">
          {navigation.map(({ label, href }) => (
            <li key={href}>
              <a
                href={href}
                onClick={() => setOpen(false)}
                className="block py-3 text-sm font-medium text-muted hover:text-accent"
              >
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </motion.header>
  );
}
