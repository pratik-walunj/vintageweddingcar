import type { ReactNode } from "react";
import { Reveal } from "@/components/motion/Reveal";

type SectionHeadingProps = { title: ReactNode; text?: ReactNode; className?: string; titleClassName?: string; tone?: "light" | "dark" };

export function SectionHeading({ title, text, className = "", titleClassName = "", tone = "light" }: SectionHeadingProps) {
  return (
    <Reveal className={className}>
      <h2 className={`text-title ${titleClassName}`}>{title}</h2>
      {text && (
        <p className={`mt-6 max-w-[54ch] text-lg ${tone === "dark" ? "text-cream/75" : "text-stone"}`}>{text}</p>
      )}
    </Reveal>
  );
}
