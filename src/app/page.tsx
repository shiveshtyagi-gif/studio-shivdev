import { getArtists } from "@/lib/data";
import { HOME_ARTIST_COUNT } from "@/lib/artists";
import { HomeArtists } from "@/components/home/HomeArtists";
import { HomeBand } from "@/components/home/HomeBand";
import { HomeHero } from "@/components/home/HomeHero";

export default async function Home() {
  const artists = await getArtists();

  return (
    <>
      <HomeHero />
      <HomeBand />
      {artists.length > 0 && <HomeArtists artists={artists.slice(0, HOME_ARTIST_COUNT)} />}
    </>
  );
}
