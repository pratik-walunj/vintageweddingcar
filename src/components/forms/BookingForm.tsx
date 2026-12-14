"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Check, LoaderCircle } from "lucide-react";
import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { ButtonArrow, buttonClass } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/icons";
import { carCategoryOptions } from "@/data/car-options";
import { enquiryMessage, enquirySchema, sendEnquiry, eventTypes, todayInIndia, type Enquiry, type EnquiryInput } from "@/lib/enquiry";
import { whatsappUrl } from "@/lib/site";
import { Field, describedBy } from "./Field";

type BookingFormProps = { eventType?: EnquiryInput["eventType"]; carCategory?: string };
type Outcome = { status: "idle" } | { status: "sent" | "failed"; enquiry: Enquiry; message: string };

const noSubscription = () => () => {};

const failureMessages = {
  rate_limited: "You have sent several enquiries in a short time. Please wait a few minutes and try again.",
  failed: "We could not send your enquiry. Your details are still in the form, so you can try again.",
};

export function BookingForm({ eventType = "Wedding ceremony", carCategory = "not-sure" }: BookingFormProps) {
  const id = useId();
  const [outcome, setOutcome] = useState<Outcome>({ status: "idle" });
  const statusRef = useRef<HTMLDivElement>(null);
  const minDate = useSyncExternalStore(noSubscription, todayInIndia, () => undefined);

  const { register, handleSubmit, setValue, reset, formState } = useForm<EnquiryInput, unknown, Enquiry>({
    resolver: zodResolver(enquirySchema),
    mode: "onTouched",
    defaultValues: {
      fullName: "", mobile: "", whatsapp: "", email: "", weddingDate: "", weddingCity: "", pickup: "",
      destination: "", carCategory, vehicles: 1, eventType, requirements: "", company: "",
    },
  });
  const { errors, isSubmitting } = formState;

  // Car pages link here with ?car=<slug>.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("car");
    if (requested && carCategoryOptions.some((option) => option.value === requested)) setValue("carCategory", requested);
  }, [setValue]);

  useEffect(() => {
    if (outcome.status === "idle") return;
    statusRef.current?.focus({ preventScroll: true });
    statusRef.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [outcome]);

  const onSubmit = async (enquiry: Enquiry) => {
    const result = await sendEnquiry(enquiry);
    if (result === "sent") {
      setOutcome({ status: "sent", enquiry, message: "" });
      reset();
      return;
    }
    setOutcome({ status: "failed", enquiry, message: failureMessages[result] });
  };

  const whatsapp = outcome.status === "idle" ? null : whatsappUrl(enquiryMessage(outcome.enquiry));

  if (outcome.status === "sent") {
    return (
      <div ref={statusRef} tabIndex={-1} role="status" className="self-start card px-6 py-12 outline-none sm:px-12">
        <Check aria-hidden className="size-9 text-gold-muted" strokeWidth={1.2} />
        <h3 className="mt-5 text-title">Enquiry sent</h3>
        <p className="mt-4 max-w-[50ch] text-stone">
          Thank you, {outcome.enquiry.fullName}. We have received your details and will be in touch about availability and
          pricing. This is not a booking confirmation, and no car has been reserved yet.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className={buttonClass("dark")}>
              <WhatsAppIcon className="size-5" /> Continue on WhatsApp
            </a>
          )}
          <button type="button" onClick={() => setOutcome({ status: "idle" })} className={buttonClass("outline")}>Send another enquiry</button>
        </div>
      </div>
    );
  }

  /** Shared wiring for a control: id, validation state and described-by. */
  const control = (name: keyof EnquiryInput, hint?: string) => ({
    id: `${id}-${name}`,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": describedBy(`${id}-${name}`, errors[name]?.message, hint),
    className: "field",
    ...register(name),
  });
  const wrapper = (name: keyof EnquiryInput) => ({ id: `${id}-${name}`, error: errors[name]?.message });
  const whatsappHint = "Leave blank if it is the same as your mobile.";

  return (
    <form onSubmit={handleSubmit(onSubmit)} noValidate className="card relative overflow-hidden px-5 py-8 sm:p-10 xl:p-12" aria-label="Wedding car enquiry">
      <fieldset className="grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <legend className="mb-6 font-display text-[1.7rem] font-medium">Your details</legend>
        <Field label="Full Name" {...wrapper("fullName")}>
          <input type="text" autoComplete="name" {...control("fullName")} />
        </Field>
        <Field label="Email Address" optional {...wrapper("email")}>
          <input type="email" autoComplete="email" {...control("email")} />
        </Field>
        <Field label="Mobile Number" {...wrapper("mobile")}>
          <input type="tel" autoComplete="tel" {...control("mobile")} />
        </Field>
        <Field label="WhatsApp Number" optional hint={whatsappHint} {...wrapper("whatsapp")}>
          <input type="tel" {...control("whatsapp", whatsappHint)} />
        </Field>
      </fieldset>

      <fieldset className="mt-12 grid gap-x-8 gap-y-7 sm:grid-cols-2">
        <legend className="mb-6 font-display text-[1.7rem] font-medium">Your celebration</legend>
        <Field label="Wedding Date" {...wrapper("weddingDate")}>
          <input type="date" min={minDate} {...control("weddingDate")} />
        </Field>
        <Field label="Wedding City" {...wrapper("weddingCity")}>
          <input type="text" autoComplete="address-level2" {...control("weddingCity")} />
        </Field>
        <Field label="Event Type" {...wrapper("eventType")}>
          <select {...control("eventType")}>
            {eventTypes.map((type) => <option key={type}>{type}</option>)}
          </select>
        </Field>
        <Field label="Number of Vehicles Required" {...wrapper("vehicles")}>
          <input type="number" inputMode="numeric" min={1} max={100} {...control("vehicles")} />
        </Field>
        <Field label="Car Category" className="sm:col-span-2" {...wrapper("carCategory")}>
          <select {...control("carCategory")}>
            {carCategoryOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}
          </select>
        </Field>
        <Field label="Pickup Location" optional {...wrapper("pickup")}>
          <input type="text" {...control("pickup")} />
        </Field>
        <Field label="Destination" optional {...wrapper("destination")}>
          <input type="text" {...control("destination")} />
        </Field>
        <Field label="Additional Requirements" optional className="sm:col-span-2" {...wrapper("requirements")}>
          <textarea rows={3} placeholder="Timings, decoration, guest numbers, other events" {...control("requirements")} />
        </Field>
      </fieldset>

      <div aria-hidden className="absolute -left-[9999px]">
        <label>Company <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} /></label>
      </div>

      {outcome.status === "failed" && (
        <div ref={statusRef} tabIndex={-1} role="alert" className="mt-9 rounded-2xl bg-error/8 px-5 py-4 outline-none">
          <p>{outcome.message}</p>
          {whatsapp && (
            <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center gap-2.5 font-semibold underline underline-offset-4">
              <WhatsAppIcon className="size-5" /> Send these details on WhatsApp
            </a>
          )}
        </div>
      )}

      <button type="submit" disabled={isSubmitting} className={buttonClass("dark", "mt-9 w-full justify-between! pr-2! sm:w-auto")}>
        {isSubmitting ? "Sending your enquiry" : "Get My Wedding Car Quote"}
        {isSubmitting ? <LoaderCircle aria-hidden className="m-2 size-6 animate-spin" strokeWidth={1.6} /> : <ButtonArrow variant="dark" />}
      </button>
      <p className="mt-4 text-sm text-stone">
        This is an enquiry, not a booking. We use your details to reply, as described in our{" "}
        <Link href="/privacy-policy" className="underline underline-offset-4">Privacy Policy</Link>.
      </p>
    </form>
  );
}
