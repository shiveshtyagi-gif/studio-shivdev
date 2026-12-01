import type { Metadata } from "next";
import { JsonLd } from "@/components/JsonLd";
import { getArtists } from "@/lib/data";
import { studio } from "@/lib/structured-data";
import { HOME_ARTIST_COUNT } from "@/lib/artists";
import { HomeArtists } from "@/components/home/HomeArtists";
import { HomeBand } from "@/components/home/HomeBand";
import { HomeHero } from "@/components/home/HomeHero";

export const metadata: Metadata = {
  // Without this the home page's canonical address comes out as "/index".
  alternates: { canonical: "/" },
};

export default async function Home() {
  const artists = await getArtists();

  return (
    <>
      <JsonLd data={studio} />
      <HomeHero />
      <HomeBand />
      {artists.length > 0 && <HomeArtists artists={artists.slice(0, HOME_ARTIST_COUNT)} />}
    </>
  );
}
