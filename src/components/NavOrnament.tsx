const NavOrnament: React.FC = () => {
  return (
    <div className="hidden md:flex items-center gap-3 select-none" aria-hidden>
      <div className="glass glass-inner rounded-full pl-2 pr-3 py-1.5 flex items-center gap-2">
        <span
          className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[hsl(var(--accent-lime))]"
        >
          <span className="absolute inline-flex h-full w-full rounded-full bg-[hsl(var(--accent-lime))] opacity-60 animate-ping"></span>
        </span>
        <span className="text-xs text-white/85">Open to collab</span>
      </div>

      <div className="glass rounded-full px-3 py-1.5 flex items-center gap-2">
        <span className="hand-wave">👋</span>
        <span className="text-xs text-white/85">Hi there!</span>
      </div>
    </div>
  );
};

export default NavOrnament;


