export default function Background() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-40 -top-40 h-[32rem] w-[32rem] animate-float rounded-full bg-accent/20 blur-3xl" />
      <div className="absolute -right-40 top-1/3 h-[32rem] w-[32rem] animate-float rounded-full bg-accent2/20 blur-3xl [animation-delay:-4s]" />
      <div className="absolute -bottom-40 left-1/4 h-[28rem] w-[28rem] animate-float rounded-full bg-accent/15 blur-3xl [animation-delay:-8s]" />
    </div>
  );
}
