import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { gallery } from "@/data/gallery";

export function GalleryPreview() {
  return (
    <section className="section-y">
      <div className="shell">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
          <SectionHeading title="Arrivals Worth Remembering" titleClassName="max-w-[16ch]" />
          <TextLink href="/gallery">Open the full gallery</TextLink>
        </div>
        <GalleryGrid items={gallery.slice(0, 9)} />
      </div>
    </section>
  );
}
