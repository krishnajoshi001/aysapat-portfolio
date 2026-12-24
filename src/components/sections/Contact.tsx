"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Container from "@/components/ui/Container";
import { services } from "@/data/site";


const serviceOptions = [
  { value: "business-websites", label: "Business Website" },
  { value: "landing-pages", label: "Landing Page" },
  { value: "ecommerce-websites", label: "E-commerce Website" },
  { value: "website-redesign", label: "Website Redesign" },
  { value: "other", label: "Other" },
];

const budgets = ["Under $500", "$500–$1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000+"];

const fields = [
  { name: "name", label: "Full name", type: "text", autoComplete: "name" },
  { name: "email", label: "Business email", type: "email", autoComplete: "email" },
  { name: "business", label: "Business name", type: "text", autoComplete: "organization" },
  { name: "country", label: "Country", type: "text", autoComplete: "country-name" },
];

const control = "mt-2 w-full rounded-lg border border-paper/40 bg-surface px-4 py-3.5 text-paper [color-scheme:dark] transition-colors focus:border-accent aria-[invalid=true]:border-accent";

type Errors = Record<string, string>;

const a11y = (name: string, errors: Errors) => ({
  id: name,
  name,
  required: true,
  "aria-invalid": Boolean(errors[name]),
  "aria-describedby": errors[name] ? `${name}-error` : undefined,
});

function ErrorText({ name, errors }: { name: string; errors: Errors }) {
  return errors[name] ? <p id={`${name}-error`} className="mt-2 text-sm text-accent">{errors[name]}</p> : null;
}

function ServiceSelect({ errors, slug = "" }: { errors: Errors; slug?: string }) {
  const initial = serviceOptions.some((o) => o.value === slug) ? slug : "";
  return (
    <select key={initial} {...a11y("service", errors)} defaultValue={initial} className={control}>
      <option value="" disabled>Select a service</option>
      {serviceOptions.map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
    </select>
  );
}

function ServiceFromUrl({ errors }: { errors: Errors }) {
  const slug = useSearchParams().get("service") ?? "";
  return <ServiceSelect errors={errors} slug={services.some((s) => s.slug === slug) ? slug : ""} />;
}

export default function Contact() {
  const [errors, setErrors] = useState<Errors>({});
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function onSubmit(event: React.SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(
      Array.from(new FormData(form), ([k, v]) => [k, String(v).trim()]),
    );

    const next: Errors = {};
    for (const name of ["name", "email", "business", "country", "service", "budget", "description"]) {
      if (!data[name]) next[name] = "Please complete this field.";
    }
    if (data.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
      next.email = "Enter a valid email address, such as name@company.com.";
    }
    setErrors(next);

    const first = Object.keys(next)[0];
    if (first) {
      (form.elements.namedItem(first) as HTMLElement | null)?.focus();
      setStatus("idle");
      return;
    }

    setStatus("sending");
    try {
        const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
        signal: AbortSignal.timeout(15000),
      });
      const result: { success?: boolean; errors?: Errors } = await response.json();
      if (response.status === 422 && result.errors) {
        setErrors(result.errors);
        setStatus("idle");
        return;
      }
      if (!response.ok || !result.success) throw new Error(`Request failed: ${response.status}`);
      form.reset();
      setStatus("success");
    } catch (error) {
      console.error(error);
      setStatus("error");
    }
  }

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-[-1rem] py-20 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[2fr_3fr] lg:gap-20">
        <div>
          <h2 id="contact-title" className="font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl">Start a project</h2>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-muted">
            Tell us about your business and what you want your website to do. All fields are required.
          </p>
        </div>

        <form onSubmit={onSubmit} noValidate className="grid gap-6 sm:grid-cols-2">
          {fields.map((f) => (
            <div key={f.name}>
              <label htmlFor={f.name}>{f.label}</label>
              <input {...a11y(f.name, errors)} type={f.type} autoComplete={f.autoComplete} className={control} />
              <ErrorText name={f.name} errors={errors} />
            </div>
          ))}

          <div>
            <label htmlFor="service">Service required</label>
            <Suspense fallback={<ServiceSelect errors={errors} />}>
              <ServiceFromUrl errors={errors} />
            </Suspense>
            <ErrorText name="service" errors={errors} />
          </div>

          <div>
            <label htmlFor="budget">Estimated budget (USD)</label>
            <select {...a11y("budget", errors)} defaultValue="" className={control}>
              <option value="" disabled>Select a range</option>
              {budgets.map((b) => <option key={b}>{b}</option>)}
            </select>
            <ErrorText name="budget" errors={errors} />
          </div>

          <div className="sm:col-span-2">
            <label htmlFor="description">Project description</label>
            <textarea {...a11y("description", errors)} rows={6} className={control} />
            <ErrorText name="description" errors={errors} />
          </div>

          {/* Spam trap: hidden from people */}
          <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

          <div className="sm:col-span-2">
            <button type="submit" disabled={status === "sending"} className="w-full rounded-full bg-accent px-8 py-4 font-semibold text-ink transition-colors hover:bg-paper disabled:opacity-60 sm:w-auto">
              {status === "sending" ? "Sending…" : "Send inquiry"}
            </button>
            <div aria-live="polite" className="mt-4">
              {status === "success" && <p>Your inquiry has been sent. Thank you.</p>}
              {status === "error" && <p className="text-accent">Your inquiry could not be sent. Your details are still in the form, so please try again later.</p>}
            </div>
          </div>
        </form>
      </Container>
    </section>
  );
}