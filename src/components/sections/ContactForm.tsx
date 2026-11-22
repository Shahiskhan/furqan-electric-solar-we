import { useState } from "react";
import { z } from "zod";
import { Send, MessageCircle, Mail, Loader2 } from "lucide-react";
import { FormField, FormItem, FormLabel, FormMessage, useZodForm } from "@/components/ui/form";
import { site } from "@/config/site";
import { buildMailLink, buildTelLink, buildWhatsAppLink } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name.").max(80),
  email: z.email("Enter a valid email address.").min(1, "Email is required."),
  phone: z
    .string()
    .min(7, "Please enter a reachable phone number.")
    .max(20)
    .regex(/^[0-9+\-()\s]+$/, { message: "Use digits, spaces, +, - or ( ) only." }),
  company: z.string().max(100).optional().or(z.literal("")),
  interest: z.string().min(1, "Select what you are interested in."),
  message: z
    .string()
    .min(15, "Please describe your requirement in at least 15 characters.")
    .max(1500, "Please keep the message under 1500 characters."),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

const interests = [
  "Solar inverters / solar systems",
  "VFD drives & motor control",
  "LED lighting",
  "Electrical products",
  "Solar accessories",
  "Industrial electrical equipment",
  "Custom panel assembly",
  "Other enquiry",
];

const inputClasses =
  "h-11 w-full rounded-xl border border-hairline bg-mist px-4 text-sm text-slate-ink outline-none transition placeholder:text-slate-muted/60 focus:border-electric focus:bg-white focus:ring-4 focus:ring-electric/10 aria-[invalid=true]:border-red-400 aria-[invalid=true]:bg-red-50/40";

export function ContactForm() {
  const t = useT();
  const [status, setStatus] = useState<"idle" | "valid" | "sending">("idle");
  const [submitted, setSubmitted] = useState<ContactFormValues | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useZodForm<ContactFormValues, unknown, ContactFormValues>(contactSchema, {
    name: "",
    email: "",
    phone: "",
    company: "",
    interest: "",
    message: "",
  });

  const onSubmit = async (values: ContactFormValues) => {
    // No backend is configured yet: surface the enquiry through WhatsApp/email
    // instead of pretending the submission was stored.
    setStatus("sending");
    await new Promise((resolve) => setTimeout(resolve, 350));
    setSubmitted(values);
    setStatus("valid");
    reset();
  };

  const composedMessage = submitted
    ? [
      t("New enquiry via website"),
      `Name: ${submitted.name}`,
      `${t("Phone")}: ${submitted.phone}`,
      submitted.email ? `${t("Email")}: ${submitted.email}` : "",
      submitted.company ? `${t("Company")}: ${submitted.company}` : "",
      `${t("Interest")}: ${t(submitted.interest)}`,
      `${t("Requirement")}: ${submitted.message}`,
    ]
      .filter(Boolean)
      .join("\n")
    : "";

  const whatsappHref = buildWhatsAppLink(composedMessage || (document.documentElement.lang === "ur" ? "السلام علیکم، مجھے قیمت کی پیشکش درکار ہے۔" : "Hello, I would like a quotation."));
  const mailHref = buildMailLink(
    site.contact.salesEmail,
    submitted ? `Website enquiry — ${submitted.interest}` : "Website enquiry",
  );

  return (
    <div className="rounded-3xl border border-hairline bg-white p-6 shadow-lift sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-700 text-navy sm:text-2xl">{t("Send your requirement")}</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-slate-muted">
          {t("Complete the form and we will prepare a WhatsApp or email enquiry for you. Nothing is stored on this website — your message goes directly to our team.")}
        </p>
      </div>

      {status === "valid" && submitted ? (
        <div className="rounded-2xl border border-[#bfe6cf] bg-[#f1fbf5] p-5">
          <p className="flex items-center gap-2 text-[14px] font-700 text-[#0f7a45]">
            <Mail className="size-4.5" aria-hidden="true" />
            {t("Your enquiry is ready to send")}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#22663f]">
            {t("Choose WhatsApp for the fastest response, or send the same details by email. Our team replies during")} {site.contact.hours}.
          </p>
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[13px] font-600 text-white transition hover:brightness-95"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {t("Send on WhatsApp")}
            </a>
            <a
              href={mailHref}
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy text-[13px] font-600 text-white transition hover:bg-navy-700"
            >
              <Mail className="size-4" aria-hidden="true" />
              {t("Send by Email")}
            </a>
          </div>
          <button
            type="button"
            onClick={() => {
              setStatus("idle");
              setSubmitted(null);
            }}
            className="mt-4 text-[12px] font-600 text-navy/60 underline-offset-4 transition hover:text-navy hover:underline"
          >
            {t("Submit another enquiry")}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <FormField error={errors.name?.message}>
              <FormItem>
                <FormLabel htmlFor="name">{t("Full name *")}</FormLabel>
                <input
                  id="name"
                  autoComplete="name"
                  aria-invalid={!!errors.name}
                  placeholder={t("Your name")}
                  className={inputClasses}
                  {...register("name")}
                />
                <FormMessage />
              </FormItem>
            </FormField>

            <FormField error={errors.phone?.message}>
              <FormItem>
                <FormLabel htmlFor="phone">{t("Phone / WhatsApp *")}</FormLabel>
                <input
                  id="phone"
                  type="tel"
                  autoComplete="tel"
                  aria-invalid={!!errors.phone}
                  placeholder="+92 300 0000000"
                  className={inputClasses}
                  {...register("phone")}
                />
                <FormMessage />
              </FormItem>
            </FormField>

            <FormField error={errors.email?.message}>
              <FormItem>
                <FormLabel htmlFor="email">{t("Email *")}</FormLabel>
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  aria-invalid={!!errors.email}
                  placeholder="you@company.com"
                  className={inputClasses}
                  {...register("email")}
                />
                <FormMessage />
              </FormItem>
            </FormField>

            <FormField error={errors.company?.message}>
              <FormItem>
                <FormLabel htmlFor="company">{t("Company (optional)")}</FormLabel>
                <input
                  id="company"
                  autoComplete="organization"
                  placeholder={t("Company name")}
                  className={inputClasses}
                  {...register("company")}
                />
                <FormMessage />
              </FormItem>
            </FormField>
          </div>

          <FormField error={errors.interest?.message}>
            <FormItem>
              <FormLabel htmlFor="interest">{t("I am interested in *")}</FormLabel>
              <select
                id="interest"
                aria-invalid={!!errors.interest}
                className={cn(inputClasses, "appearance-none pr-10")}
                defaultValue=""
                {...register("interest")}
              >
                <option value="" disabled>
                  {t("Select a category")}
                </option>
                {interests.map((interest) => (
                  <option key={interest} value={interest}>
                    {t(interest)}
                  </option>
                ))}
              </select>
              <FormMessage />
            </FormItem>
          </FormField>

          <FormField error={errors.message?.message}>
            <FormItem>
              <FormLabel htmlFor="message">{t("Your requirement *")}</FormLabel>
              <textarea
                id="message"
                rows={5}
                aria-invalid={!!errors.message}
                placeholder={t("Tell us about the load, quantity, site location and timeline.")}
                className={cn(inputClasses, "h-auto resize-y py-3 leading-relaxed")}
                {...register("message")}
              />
              <FormMessage />
            </FormItem>
          </FormField>

          <button
            type="submit"
            disabled={status === "sending"}
            className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-navy text-sm font-600 text-white transition hover:bg-navy-700 disabled:opacity-70"
          >
            {status === "sending" ? (
              <>
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                {t("Preparing your enquiry…")}
              </>
            ) : (
              <>
                <Send className="size-4" aria-hidden="true" />
                {t("Prepare enquiry")}
              </>
            )}
          </button>

          <p className="text-center text-[11.5px] leading-relaxed text-slate-muted">
            {t("By submitting you agree to be contacted about your enquiry. We never share your details.")}
          </p>
        </form>
      )}

      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-hairline pt-5">
        <span className="text-[12px] text-slate-muted">{t("Prefer to talk?")}</span>
        <a
          href={buildWhatsAppLink(document.documentElement.lang === "ur" ? "السلام علیکم، مجھے سولر یا برقی ضرورت پر بات کرنی ہے۔" : "Hello, I would like to discuss an electrical / solar requirement.")}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[12px] font-600 text-[#128C4B] transition hover:underline"
        >
          {t("WhatsApp")}
        </a>
        <span className="text-slate-muted">·</span>
        <a
          href={buildTelLink()}
          className="text-[12px] font-600 text-navy transition hover:underline"
        >
          {site.contact.phonePrimary}
        </a>
      </div>
    </div>
  );
}
