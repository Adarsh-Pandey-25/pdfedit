import Link from "next/link";
import { Shield, ChevronDown } from "lucide-react";
import { HOME_FAQS } from "@/lib/seo-content";

// The testimonials section ("Loved by thousands") was removed: nothing showed
// the quotes or names were genuine or authorized. Add real, permitted quotes
// back only with their source.

export default function HomeBelowFold() {
  return (
    <>
      <section
        id="faq"
        aria-labelledby="faq-heading"
        className="container-max section-pad py-16 sm:py-20 below-fold"
      >
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 id="faq-heading" className="text-3xl sm:text-4xl font-bold tracking-tight">
              Frequently Asked Questions
            </h2>
            <p className="mt-2 text-text-secondary">Quick answers to common questions.</p>
          </div>
          {/* Native <details> (as on the tool pages) so every answer is in the
              server HTML; the Radix accordion only rendered an answer once
              opened, so the FAQ structured data described hidden text. Styled
              to match the previous accordion. */}
          <div className="card-surface rounded-3xl px-5 sm:px-6">
            {HOME_FAQS.map((faq) => (
              <details key={faq.q} className="group border-b border-primary/15">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-4 text-left font-semibold text-text-primary transition-all hover:text-primary [&::-webkit-details-marker]:hidden">
                  <h3>{faq.q}</h3>
                  <ChevronDown
                    className="h-4 w-4 shrink-0 text-text-secondary transition-transform duration-200 group-open:rotate-180"
                    aria-hidden
                  />
                </summary>
                <div className="pb-4 pt-0 text-sm text-text-secondary">{faq.a}</div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section
        id="privacy"
        aria-labelledby="privacy-heading"
        className="container-max section-pad pb-16 below-fold"
      >
        <div className="rounded-3xl bg-primary p-8 sm:p-10 text-white text-center shadow-soft">
          <Shield className="mx-auto h-10 w-10 mb-3" aria-hidden />
          <h2 id="privacy-heading" className="text-2xl font-bold">
            Your privacy is the product
          </h2>
          <p className="mt-2 max-w-xl mx-auto text-white/90 text-sm sm:text-base">
            We don&apos;t store, scan, or transmit your documents. Everything
            runs locally with pdf-lib, PDF.js, and related libraries in your
            browser.
          </p>
          <Link
            href="/privacy"
            className="inline-flex mt-5 text-sm font-medium text-white underline underline-offset-4 hover:text-white/90"
          >
            Read the full Privacy Policy
          </Link>
        </div>
      </section>
    </>
  );
}
