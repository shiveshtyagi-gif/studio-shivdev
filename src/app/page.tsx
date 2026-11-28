import { getArtists } from "@/lib/data";
import { HomeArtists } from "@/components/home/HomeArtists";
import { HomeBand } from "@/components/home/HomeBand";
import { HomeHero } from "@/components/home/HomeHero";

export default async function Home() {
  const artists = await getArtists();

  return (
    <>
      <HomeHero />
      {artists.length > 0 && <HomeArtists artists={artists.slice(0, 5)} />}
      <HomeBand />
    </>
  );
}
