import { MotionConfig } from "framer-motion";
import Background from "@/components/layout/Background";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Hero from "./pages/Hero";
import Projects from "./pages/Projects";
import Experience from "./pages/Experience";
import { Toaster } from "sonner";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <Toaster richColors position="top-right" />
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  );
}
