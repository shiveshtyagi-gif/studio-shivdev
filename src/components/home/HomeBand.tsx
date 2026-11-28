/** White home page section introducing the label's in-house band. */
export function HomeBand() {
  return (
    // -mb-24 closes the footer's top gap; the footer's own line separates them.
    <section className="ds-bleed -mb-24 bg-background py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
        {/* Styled like the "Our team" label in the section above. */}
        <h2 className="text-balance ds-eyebrow">
          Meet our <span className="whitespace-nowrap">in-house</span> band
        </h2>
        {/* The band's own logo, in its own colours: don't recolour it. */}
        {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/band/the-troop-logo.png"
          alt="The Troop: a musical bond"
          width={1200}
          height={655}
          loading="lazy"
          className="mx-auto mt-10 h-auto w-full max-w-xl"
        />
      </div>
    </section>
  );
}
