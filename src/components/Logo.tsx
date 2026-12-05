export function Logo({ className = "" }: { className?: string }) {
  return (
    <span className={`flex items-center gap-2.5 ${className}`}>
      <span
        aria-hidden="true"
        className="relative grid h-8 w-8 place-items-center rounded-[9px] bg-gradient-to-br from-brand-500 to-violet-500 font-display text-[13px] font-extrabold text-white shadow-glow"
      >
        AI
      </span>
      <span className="font-display text-[15px] font-bold tracking-tight text-white">
        AI Career <span className="text-brand-300">Blueprint</span>
      </span>
    </span>
  );
}
