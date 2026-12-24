import { NextResponse } from "next/server";
import { Resend } from "resend";

const limits = {
  name: 100,
  email: 254,
  business: 150,
  country: 80,
  service: 50,
  budget: 50,
  description: 5000,
} as const;

type Field = keyof typeof limits;
type Inquiry = Record<Field, string>;

const serviceLabels: Record<string, string> = {
  "business-websites": "Business Website",
  "landing-pages": "Landing Page",
  "ecommerce-websites": "E-commerce Website",
  "website-redesign": "Website Redesign",
  other: "Other",
};

const budgets = ["Under $500", "$500–$1,000", "$1,000–$2,500", "$2,500–$5,000", "$5,000+"];

const emailPattern = /^[^\s@<>,;]+@[^\s@<>,;]+\.[^\s@<>,;]+$/;

function fail(message: string, status: number, errors?: Partial<Inquiry>) {
  return NextResponse.json({ success: false, message, errors }, { status });
}

export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    const json: unknown = await request.json();
    if (!json || typeof json !== "object" || Array.isArray(json)) throw new Error("Not an object");
    body = json as Record<string, unknown>;
  } catch {
    return fail("Invalid request body.", 400);
  }

  // Spam trap: people never see this field, so a value means a bot.
  if (body._gotcha) return NextResponse.json({ success: true });

  const data = {} as Inquiry;
  const errors: Partial<Inquiry> = {};

  for (const field of Object.keys(limits) as Field[]) {
    const raw = body[field];
    const value = typeof raw === "string" ? raw.trim() : "";
    data[field] = value;
    if (!value) errors[field] = "This field is required.";
    else if (value.length > limits[field]) errors[field] = `Use ${limits[field]} characters or fewer.`;
  }

  if (!errors.email && !emailPattern.test(data.email)) errors.email = "Enter a valid email address.";
  if (!errors.service && !Object.hasOwn(serviceLabels, data.service)) errors.service = "Select a valid service.";
  if (!errors.budget && !budgets.includes(data.budget)) errors.budget = "Select a valid budget.";

  if (Object.keys(errors).length > 0) return fail("Please check the form fields.", 422, errors);

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  // resend.dev is Resend's test sender. Set CONTACT_FROM_EMAIL once your domain is verified.
  const from = process.env.CONTACT_FROM_EMAIL || "AYSAPAT <onboarding@resend.dev>";

  if (!apiKey || !to) {
    console.error("Contact API: RESEND_API_KEY or CONTACT_TO_EMAIL is not set.");
    return fail("The inquiry could not be sent. Please try again later.", 500);
  }

  const service = serviceLabels[data.service];

  try {
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: data.email,
      subject: `New inquiry: ${service} from ${data.business}`.replace(/[\r\n]+/g, " "),
      text: [
        `Name: ${data.name}`,
        `Email: ${data.email}`,
        `Business: ${data.business}`,
        `Country: ${data.country}`,
        `Service: ${service}`,
        `Budget (USD): ${data.budget}`,
        "",
        "Project description:",
        data.description,
      ].join("\n"),
    });

    if (error) {
      console.error("Contact API: Resend rejected the email.", error.name, error.message);
      return fail("The inquiry could not be sent. Please try again later.", 502);
    }
  } catch (error) {
    console.error("Contact API: sending failed.", error instanceof Error ? error.message : error);
    return fail("The inquiry could not be sent. Please try again later.", 502);
  }

  return NextResponse.json({ success: true });
}