import { ButtonLink } from "@/components/ui/Button";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="shell flex min-h-[80svh] flex-col items-start justify-center py-32">
      <h1 className="max-w-[14ch] text-[clamp(2.8rem,6vw,5.5rem)] leading-none">This road leads nowhere</h1>
      <p className="mt-6 max-w-[46ch] text-lg text-stone">The page you are looking for has moved or never existed. Let’s get you back on route.</p>
      <div className="mt-9 flex flex-wrap gap-3">
        <ButtonLink href="/" variant="dark">Back to Home</ButtonLink>
        <ButtonLink href="/our-vintage-cars" variant="outline">See Our Cars</ButtonLink>
      </div>
    </div>
  );
}
