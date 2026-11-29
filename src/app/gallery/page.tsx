import type { Metadata } from "next";
import { EmptyState } from "@/components/Cards";

export const metadata: Metadata = {
  title: "Gallery",
  description: "Photos from Studio Shivdev.",
};

export default function GalleryPage() {
  return (
    <section className="py-16">
      <h1 className="ds-h1 text-center">Gallery</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-muted">
        Moments from Studio Shivdev.
      </p>
      <div className="mt-10">
        <EmptyState title="Photos coming soon" body="We're putting the gallery together." />
      </div>
    </section>
  );
}
