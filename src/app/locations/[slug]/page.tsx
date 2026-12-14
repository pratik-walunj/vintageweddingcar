import { notFound } from "next/navigation";
import { CarCollection } from "@/components/home/CarCollection";
import { Reveal } from "@/components/motion/Reveal";
import { EnquirySection } from "@/components/sections/EnquirySection";
import { PageHero } from "@/components/sections/PageHero";
import { JsonLd } from "@/components/ui/JsonLd";
import { locations } from "@/data/locations";
import { pageMetadata, serviceSchema } from "@/lib/seo";

// Pages exist only for cities listed in src/data/locations.ts.
export const dynamicParams = false;
export const generateStaticParams = () => locations.map(({ slug }) => ({ slug }));

type Props = PageProps<"/locations/[slug]">;

const findLocation = async (params: Props["params"]) => {
  const { slug } = await params;
  return locations.find((location) => location.slug === slug);
};

export async function generateMetadata({ params }: Props) {
  const location = await findLocation(params);
  if (!location) return {};
  return pageMetadata({
    title: `Wedding Car Rental in ${location.city} | Vintage Wedding Car`,
    description: location.metaDescription,
    path: `/locations/${location.slug}`,
  });
}

export default async function LocationPage({ params }: Props) {
  const location = await findLocation(params);
  if (!location) notFound();
  const path = `/locations/${location.slug}`;
  return (
    <>
      <JsonLd data={serviceSchema(`Wedding car rental in ${location.city}`, location.metaDescription, path, `${location.city}, ${location.state}`)} />
      <PageHero
        title={`Wedding Cars in ${location.city}`}
        lead={`Vintage and luxury wedding car rental in ${location.city}, ${location.state}.`}
        photo={location.photo}
        crumbs={[{ label: location.city, href: path }]}
      />
      <section className="section-y">
        <Reveal className="shell grid gap-x-20 gap-y-10 lg:grid-cols-2">
          <p className="font-display text-3xl leading-snug">{location.intro}</p>
          <ul>
            {location.notes.map((note) => (
              <li key={note.title} className="border-t border-charcoal/20 py-6">
                <h2 className="text-heading">{note.title}</h2>
                <p className="mt-2 text-stone">{note.text}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>
      <CarCollection />
      <EnquirySection />
    </>
  );
}
