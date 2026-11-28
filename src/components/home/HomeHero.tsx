import { Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { ImageTunnel } from "@/components/home/ImageTunnel";

const VIDEO_URL = "https://youtu.be/7OlT32oFlhU";

const serif = Instrument_Serif({ weight: "400", subsets: ["latin"] });

/** The top of the home page, below the site header. */
export function HomeHero() {
  return (
    <section id="home-hero" className="home-hero">
      <p className="flex min-h-11 flex-wrap items-center justify-center gap-x-3 border-b border-line bg-surface px-3 text-center text-[13px]">
        <span>The Betrayal music video is out now</span>
        <a href={VIDEO_URL} target="_blank" rel="noopener" className="ds-tap font-medium text-accent hover:underline">
          Watch now →<span className="sr-only"> (opens in new tab)</span>
        </a>
      </p>

      <h1
        className={`${serif.className} relative z-10 mt-12 px-4 text-center text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] tracking-[-0.01em] sm:mt-14`}
      >
        New sounds from
        <br />
        Studio Shivdev
      </h1>

      <div className="-mt-2 sm:-mt-8">
        <ImageTunnel />
      </div>

      <div className="relative z-10 -mt-2 px-4 pb-16 text-center sm:-mt-12 sm:pb-24">
        <p className="mx-auto max-w-[430px] text-[15px] leading-[1.45] text-muted">
          We find, record and release music by independent artists. Explore our roster, listen to
          the latest releases, and send us the song only you could make.
        </p>
        <Link
          href="/contact"
          className="mx-auto mt-9 flex h-[52px] max-w-[290px] items-center gap-3 rounded-[14px] border border-line bg-surface-2 pr-3 pl-4 text-sm text-muted transition-colors hover:border-accent hover:text-foreground"
        >
          <LogoMark className="h-3.5 w-auto [&_rect]:fill-current" />
          Send us your music
          <span aria-hidden className="ml-auto grid size-7 place-items-center rounded-full bg-[#d0161d] text-white">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}
