import profile from "@/data/profile.json";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-center text-sm text-muted">
      © {new Date().getFullYear()} <span className="gradient-text font-semibold">{profile.name}</span>. All rights
      reserved.
    </footer>
  );
}
