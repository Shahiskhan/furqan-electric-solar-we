import { useState } from "react";
import { z } from "zod";
import { Send, MessageCircle, Loader2 } from "lucide-react";
import { FormField, FormItem, FormLabel, FormMessage, useZodForm } from "@/components/ui/form";
import { site } from "@/config/site";
import { buildTelLink, buildWhatsAppLink } from "@/lib/contact";
import { cn } from "@/lib/utils";
import { useT } from "@/i18n";

export const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name.").max(80),
  phone: z
    .string()
    .min(7, "Please enter a reachable phone number.")
    .max(20)
    .regex(/^[0-9+\-()\s]+$/, { message: "Use digits, spaces, +, - or ( ) only." }),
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
  "Solar panels",
  "Batteries",
  "Industrial electrical equipment",
  "Agricultural machinery",
  "Repairing & services",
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
    phone: "",
    interest: "",
    message: "",
  });

  const onSubmit = async (values: ContactFormValues) => {
    // No backend is configured; this only prepares a WhatsApp inquiry.
    setStatus("sending");
    setSubmitted(values);
    setStatus("valid");
    reset();
  };

  const composedMessage = submitted
    ? [
      t("New enquiry via website"),
      `Name: ${submitted.name}`,
      `${t("Phone")}: ${submitted.phone}`,
      `${t("Interest")}: ${t(submitted.interest)}`,
      `${t("Requirement")}: ${submitted.message}`,
    ]
      .filter(Boolean)
      .join("\n")
    : "";

  const whatsappHref = buildWhatsAppLink(composedMessage || (document.documentElement.lang === "ur" ? "السلام علیکم، مجھے قیمت کی پیشکش درکار ہے۔" : "Hello, I would like a quotation."));
  return (
    <div className="rounded-3xl border border-hairline bg-white p-6 shadow-lift sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-700 text-navy sm:text-2xl">{t("Send your requirement")}</h2>
        <p className="mt-2 text-[13.5px] leading-relaxed text-slate-muted">
          {t("Complete the form to prepare a WhatsApp message for our team. Nothing is stored on this website. Your inquiry is sent only when you open WhatsApp and tap send.")}
        </p>
      </div>

      {status === "valid" && submitted ? (
        <div className="rounded-2xl border border-[#bfe6cf] bg-[#f1fbf5] p-5">
          <p className="flex items-center gap-2 text-[14px] font-700 text-[#0f7a45]">
            <MessageCircle className="size-4.5" aria-hidden="true" />
            {t("Your enquiry is ready to send")}
          </p>
          <p className="mt-2 text-[13px] leading-relaxed text-[#22663f]">
            {t("Your details are ready. Tap below to open WhatsApp and send the inquiry to our team.")}
          </p>
          <div className="mt-4">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-[#25D366] text-[13px] font-600 text-white transition hover:brightness-95"
            >
              <MessageCircle className="size-4" aria-hidden="true" />
              {t("Send on WhatsApp")}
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
            <FormField error={errors.name?.message ? t(errors.name.message) : undefined}>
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

            <FormField error={errors.phone?.message ? t(errors.phone.message) : undefined}>
              <FormItem>
                <FormLabel htmlFor="phone">{t("Phone / WhatsApp *")}</FormLabel>
                <input
                  id="phone"
                  type="tel"
                  dir="ltr"
                  autoComplete="tel"
                  aria-invalid={!!errors.phone}
                  placeholder="+92 300 0000000"
                  className={cn(inputClasses, "text-left")}
                  {...register("phone")}
                />
                <FormMessage />
              </FormItem>
            </FormField>

          </div>

          <FormField error={errors.interest?.message ? t(errors.interest.message) : undefined}>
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

          <FormField error={errors.message?.message ? t(errors.message.message) : undefined}>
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
            {t("This website does not store your inquiry. It is prepared in WhatsApp and sent only after you tap send there.")}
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
