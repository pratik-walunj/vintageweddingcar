import { ServicePageView } from "@/components/sections/ServicePageView";
import { getService } from "@/data/services";
import { pageMetadata } from "@/lib/seo";

const service = getService("wedding-guest-transportation");

export const metadata = pageMetadata({
  title: service.metaTitle,
  description: service.metaDescription,
  path: `/${service.slug}`,
  og: service.og,
});

export default function Page() {
  return <ServicePageView service={service} />;
}
