export default function Tag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
      {label}
    </span>
  );
}
