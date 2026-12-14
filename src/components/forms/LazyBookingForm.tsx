"use client";

import { useInView } from "framer-motion";
import dynamic from "next/dynamic";
import { useRef, type ComponentProps } from "react";

/** Holds the form's height so nothing below it jumps. */
const Placeholder = () => <div className="min-h-[115rem] sm:min-h-[78rem]" />;

const BookingForm = dynamic(() => import("./BookingForm").then((module) => module.BookingForm), {
  ssr: false,
  loading: Placeholder,
});

/** Loads the form and its validation code shortly before it scrolls into view. */
export function LazyBookingForm(props: ComponentProps<typeof BookingForm>) {
  const ref = useRef<HTMLDivElement>(null);
  const near = useInView(ref, { once: true, margin: "900px 0px" });
  return (
    <div ref={ref}>{near ? <BookingForm {...props} /> : <Placeholder />}</div>
  );
}
