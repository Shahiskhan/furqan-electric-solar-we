import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  MessageCircle,
  Phone,
  Mail,
  CheckCircle2,
  Boxes,
  BadgeCheck,
} from "lucide-react";
import { Seo } from "@/components/seo/Seo";
import { PageHeader } from "@/components/layout/PageHeader";
import { SmartImage } from "@/components/ui/smart-image";
import { Badge } from "@/components/ui/badge";
import { ProductCard } from "@/components/products/ProductCard";
import { Reveal } from "@/components/motion/Reveal";
import { getCategoryById, getProductBySlug, products } from "@/data/products";
import { site } from "@/config/site";
import {
  buildMailLink,
  buildTelLink,
  buildWhatsAppLink,
  productInquiryMessage,
} from "@/lib/contact";

export default function ProductDetailPage() {
  const { slug = "" } = useParams();
  const product = getProductBySlug(slug);

  if (!product) {
    return (
      <>
        <Seo title="Product not found" noIndex path={`/products/${slug}`} />
        <PageHeader
          eyebrow="Product"
          title="This product could not be found"
          description="The item you are looking for may have been renamed or is not part of our current catalogue."
          crumbs={[{ label: "Products", href: "/products" }, { label: "Not found" }]}
        />
        <section className="bg-white py-20">
          <div className="container-page text-center">
            <Link
              to="/products"
              className="inline-flex h-11 items-center gap-2 rounded-full bg-navy px-6 text-sm font-600 text-white transition hover:bg-navy-700"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              Back to all products
            </Link>
          </div>
        </section>
      </>
    );
  }

  const category = getCategoryById(product.category);
  const related = products
    .filter((item) => item.category === product.category && item.slug !== product.slug)
    .slice(0, 3);
  const inquiry = productInquiryMessage(product.name, product.model);

  return (
    <>
      <Seo
        title={`${product.name} — Model ${product.model}`}
        description={product.shortDescription}
        path={`/products/${product.slug}`}
        type="article"
      />
      <PageHeader
        eyebrow={category?.name ?? "Product"}
        title={product.name}
        description={product.shortDescription}
        crumbs={[
          { label: "Products", href: "/products" },
          { label: product.name },
        ]}
      />

      <section className="bg-white py-14 sm:py-20">
        <div className="container-page grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-hairline bg-mist shadow-soft">
              <SmartImage
                src={product.image}
                alt={product.imageAlt}
                priority
                wrapperClassName="aspect-[5/4]"
              />
            </div>
            <p className="mt-3 text-[11.5px] text-slate-muted/80">
              {product.imageCaption ??
                "Illustrative reference photo — confirm the exact product, brand and model with sales before ordering."}
            </p>

            <div className="mt-7 flex flex-wrap gap-2">
              <Badge tone="electric">{category?.name ?? "Product"}</Badge>
              <Badge tone="outline">Model {product.model}</Badge>
              <Badge tone="solar">Quote on request</Badge>
            </div>

            <h2 className="mt-7 text-xl font-700 text-navy">Overview</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-slate-muted">
              {product.description}
            </p>

            <h2 className="mt-8 text-xl font-700 text-navy">Key features</h2>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {product.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 text-[13.5px] leading-relaxed text-slate-ink"
                >
                  <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-electric" aria-hidden="true" />
                  {feature}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-xl font-700 text-navy">Typical applications</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.applications.map((app) => (
                <span
                  key={app}
                  className="inline-flex items-center gap-1.5 rounded-full bg-mist px-3 py-1.5 text-[12px] font-500 text-navy"
                >
                  <Boxes className="size-3.5 text-electric" aria-hidden="true" />
                  {app}
                </span>
              ))}
            </div>
          </Reveal>

          <div className="lg:sticky lg:top-24 lg:self-start">
            <Reveal delay={0.08}>
              <div className="rounded-3xl border border-hairline bg-white p-6 shadow-lift sm:p-7">
                <p className="text-[11px] font-600 uppercase tracking-[0.14em] text-slate-muted">
                  Technical specifications
                </p>
                <dl className="mt-4 divide-y divide-hairline">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="flex items-start justify-between gap-4 py-3">
                      <dt className="text-[13px] text-slate-muted">{spec.label}</dt>
                      <dd className="text-right text-[13px] font-600 text-navy">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
                <p className="mt-4 flex items-start gap-2 rounded-xl bg-solar-50 px-3.5 py-3 text-[11.5px] leading-relaxed text-[#7a5d04]">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                  Specifications are illustrative placeholders. Final ratings are confirmed in
                  writing with your quotation.
                </p>

                <div className="mt-6 grid gap-2.5">
                  <a
                    href={buildWhatsAppLink(inquiry)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-12 items-center justify-center gap-2 rounded-full bg-[#25D366] text-sm font-600 text-white transition hover:brightness-95"
                  >
                    <MessageCircle className="size-4.5" aria-hidden="true" />
                    Request a Quote on WhatsApp
                  </a>
                  <div className="grid grid-cols-2 gap-2.5">
                    <a
                      href={buildTelLink()}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full bg-navy text-[13px] font-600 text-white transition hover:bg-navy-700"
                    >
                      <Phone className="size-4" aria-hidden="true" />
                      Call Now
                    </a>
                    <a
                      href={buildMailLink(site.contact.salesEmail, `Quote request: ${product.name}`)}
                      className="inline-flex h-11 items-center justify-center gap-2 rounded-full border border-navy/15 text-[13px] font-600 text-navy transition hover:bg-mist"
                    >
                      <Mail className="size-4" aria-hidden="true" />
                      Email
                    </a>
                  </div>
                </div>

                <p className="mt-4 text-center text-[11.5px] text-slate-muted">
                  Pricing, lead time and availability are confirmed after we review your
                  requirement.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="bg-mist py-16 sm:py-20" aria-labelledby="related-heading">
          <div className="container-page">
            <div className="flex items-end justify-between gap-4">
              <h2 id="related-heading" className="text-xl font-700 text-navy sm:text-2xl">
                More in {category?.name ?? "this category"}
              </h2>
              <Link
                to={`/products?category=${product.category}`}
                className="inline-flex items-center gap-1.5 text-[13px] font-600 text-electric-600 transition hover:text-navy"
              >
                View category
                <ArrowRight className="size-3.5" aria-hidden="true" />
              </Link>
            </div>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ProductCard product={item} compact />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
