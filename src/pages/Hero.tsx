import { motion } from "framer-motion";
import SocialLinks from "@/components/ui/SocialLinks";
import profile from "@/data/profile.json";

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay },
});

export default function Hero() {
  return (
    <section id="home" className="scroll-mt-16">
      <div className="mx-auto grid max-w-6xl min-h-screen items-center gap-14 px-5 py-20 sm:py-0 md:grid-cols-2">
        <div>
          <motion.h1
            {...fadeUp(0.1)}
            className="gradient-text text-5xl font-extrabold tracking-tight sm:text-7xl"
          >
            {profile.name}
          </motion.h1>
          <motion.p
            {...fadeUp(0.25)}
            className="mt-5 font-mono text-xl text-accent sm:text-2xl"
          >
            {profile.role}
          </motion.p>
          <motion.p
            {...fadeUp(0.4)}
            className="mt-4 max-w-md text-lg text-muted"
          >
            {profile.tagline}
          </motion.p>
          <motion.div {...fadeUp(0.55)} className="mt-8">
            <SocialLinks socials={profile.socials} />
          </motion.div>

          {/* <motion.div {...fadeUp(0.7)} className="mt-8">
            <a href="#about" className="btn-gradient font-mono">
              {profile.ctaLabel}
            </a>
          </motion.div> */}
          <div className="flex flex-col gap-4 items-start lg:flex-row">
            <motion.div {...fadeUp(0.7)} className="mt-4 lg:mt-8">
              <a
                href="/pdf/Numaan_Kazi_Cv_FullStack.pdf"
                download="Numaan-Kazi-Cv-FullStack.pdf"
                className="btn-gradient font-mono"
              >
                {profile.ctaLabel}
              </a>
            </motion.div>
            <motion.div {...fadeUp(0.7)} className="lg:mt-8 ">
              <a href="#contact" className="btn-gradient font-mono">
                {profile.ctaLabel2}
              </a>
            </motion.div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-accent to-accent2 opacity-40 blur-2xl" />
          <div className="relative animate-float rounded-3xl bg-gradient-to-br from-accent to-accent2 p-1">
            <img
              src={profile.image}
              alt={profile.name}
              className="aspect-square w-full rounded-[1.35rem] object-cover"
            />
            <span className="card absolute -bottom-5 -right-5 bg-surface px-4 py-2 font-mono text-xl text-accent shadow-glow">
              {"</>"}
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
