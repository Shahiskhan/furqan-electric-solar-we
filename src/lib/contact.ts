import { site } from "@/config/site";

/** Builds a wa.me deep link with a prefilled, URL-encoded message. */
export function buildWhatsAppLink(message: string, number: string = site.contact.whatsappNumber) {
  return `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
}

export function buildTelLink(phone: string = site.contact.phonePrimary) {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

export function buildMailLink(email: string = site.contact.email, subject?: string) {
  const params = subject ? `?subject=${encodeURIComponent(subject)}` : "";
  return `mailto:${email}${params}`;
}

export const productInquiryMessage = (productName: string, model?: string) =>
  document.documentElement.lang === "ur"
    ? `السلام علیکم فرقان الیکٹرک اینڈ سولر، مجھے ${productName}${model ? ` (ماڈل: ${model})` : ""} کی قیمت اور دستیابی معلوم کرنی ہے۔ براہِ کرم رہنمائی فرمائیں۔`
    : `Hello Furqan Electric & Solar, I would like to request a quote for ${productName}${model ? ` (Model: ${model})` : ""}. Please share pricing and availability.`;

export const generalInquiryMessage = () => document.documentElement.lang === "ur"
  ? "السلام علیکم فرقان الیکٹرک اینڈ سولر، مجھے سولر یا برقی آلات کے بارے میں معلومات درکار ہیں۔ براہِ کرم رابطہ کریں۔"
  : "Hello Furqan Electric & Solar, I would like to discuss a solar / electrical requirement. Please get in touch.";
