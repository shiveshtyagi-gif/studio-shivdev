/** The Troop's logo with white lettering, for black backgrounds. It is the
 *  band's own logo, in its own colours: don't recolour it. */
export function TroopLogo({ className, eager = false }: { className?: string; eager?: boolean }) {
  return (
    // Plain <img> keeps images off Vercel's image-optimisation quota.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/band/the-troop-logo-white.png"
      alt="The Troop: a musical bond"
      width={1200}
      height={654}
      loading={eager ? "eager" : "lazy"}
      className={`mx-auto h-auto w-full max-w-xl ${className ?? ""}`}
    />
  );
}

/** Not a button yet: it becomes a link once the showreel is ready. */
export function ShowreelSoon() {
  return (
    <span className="cursor-default ds-btn-secondary border-dashed text-muted hover:!border-foreground hover:!text-muted">
      Showreel coming soon
    </span>
  );
}
