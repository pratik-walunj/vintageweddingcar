import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { CtaSection } from "@/components/sections/CtaSection";
import { PageHero } from "@/components/sections/PageHero";
import { gallery, galleryCategories } from "@/data/gallery";
import { photos } from "@/data/photos";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Wedding Car Gallery: Entries, Décor & Classics | Vintage Wedding Car",
  description:
    "Find inspiration in vintage wedding cars, bride and groom entries, floral car decoration, baraats and joyful Indian wedding celebrations.",
  path: "/gallery",
  og: "gallery",
});

export default function GalleryPage() {
  return (
    <>
      <PageHero
        title="The Gallery"
        lead="Petals on chrome, hands held tight and the moment just before the doors open."
        photo={photos.newlywedsBouquetConvertible}
        position="50% 50%"
        crumbs={[{ label: "Gallery", href: "/gallery" }]}
      />
      <section className="section-y">
        <div className="shell">
          <h2 className="sr-only">Wedding car inspiration</h2>
          <GalleryGrid items={gallery} categories={galleryCategories} />
          <p className="mt-10 max-w-[60ch] text-sm text-stone">
            These are inspirational photographs, not pictures of specific cars in our collection. Ask us for current photographs
            of any car you are considering.
          </p>
        </div>
      </section>
      <CtaSection />
    </>
  );
}
