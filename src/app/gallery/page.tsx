import { BrandName } from "@/components/BrandName";
import type { Metadata } from "next";
import { GalleryGrid } from "@/components/GalleryGrid";
import { GALLERY } from "@/lib/gallery";

export const metadata: Metadata = {
  title: "Photo Gallery",
  description:
    "Photos from Studio ShivDev, a music studio and independent label in Faridabad.",
};

export default function GalleryPage() {
  return (
    <section className="py-16">
      <h1 className="ds-h1 text-center">Gallery</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-muted">
        Moments from <BrandName />.
      </p>
      <div className="mt-10">
        <GalleryGrid photos={GALLERY} />
      </div>
    </section>
  );
}
