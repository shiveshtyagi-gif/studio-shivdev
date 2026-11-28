import { Instrument_Serif } from "next/font/google";
import Link from "next/link";
import { LogoMark } from "@/components/LogoMark";
import { HeroHeader } from "@/components/home/HeroHeader";
import { ImageTunnel } from "@/components/home/ImageTunnel";

const serif = Instrument_Serif({ weight: "400", subsets: ["latin"] });

/** The whole first screen of the home page. */
export function HomeHero() {
  return (
    <section id="home-hero" className="home-hero">
      <HeroHeader />

      <h1
        className={`${serif.className} relative z-10 mt-12 px-4 text-center text-[clamp(2.5rem,5vw,4rem)] leading-[1.02] tracking-[-0.01em] sm:mt-14`}
      >
        One label.
        <br />
        Every honest sound.
      </h1>

      <div className="-mt-2 sm:-mt-8">
        <ImageTunnel />
      </div>

      <div className="relative z-10 -mt-2 px-4 pb-16 text-center sm:-mt-12 sm:pb-24">
        <p className="mx-auto max-w-[430px] text-[15px] leading-[1.45] text-black/85">
          We find, record and release music by independent artists. Explore our roster, listen to
          the latest releases, and send us the song only you could make.
        </p>
        <Link
          href="/contact"
          className="mx-auto mt-9 flex h-[52px] max-w-[290px] items-center gap-3 rounded-[14px] bg-hero-ink pr-3 pl-4 text-sm text-white/70 shadow-[0_18px_36px_-12px_rgb(0_0_0/0.45)] transition-colors hover:text-white"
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
