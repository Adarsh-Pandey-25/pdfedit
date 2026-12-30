import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AboutPageSchema } from "@/components/seo/StructuredData";
import { SITE_EMAIL, SITE_NAME, TOOLS, type ToolSlug } from "@/lib/constants";
import { MAX_FILE_LABEL } from "@/lib/limits";
import { PAGE_UPDATED } from "@/lib/page-dates";
import { createMetadata } from "@/lib/seo";

export const metadata: Metadata = createMetadata({
  absoluteTitle: `About ${SITE_NAME} | Free, Private PDF Tools Made in India`,
  description: `${SITE_NAME} is a free set of ${TOOLS.length} PDF tools built in India. Your files are processed in your browser and never uploaded.`,
  path: "/about",
  keywords: ["about pdfedit+", "about us", "privacy-first pdf editor"],
});

const LAST_UPDATED = new Date(PAGE_UPDATED["/about"]).toLocaleDateString(
  "en-US",
  { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }
);

const TOOL_GROUPS: { name: string; tools: [ToolSlug, string][] }[] = [
  {
    name: "Edit and sign",
    tools: [
      ["edit", "Edit PDF"],
      ["sign", "Sign PDF"],
      ["watermark", "Add Watermark"],
      ["page-numbers", "Add Page Numbers"],
    ],
  },
  {
    name: "Organise",
    tools: [
      ["merge", "Merge PDF"],
      ["split", "Split PDF"],
      ["rotate", "Rotate PDF"],
      ["compress", "Compress PDF"],
    ],
  },
  {
    name: "Convert",
    tools: [
      ["word-to-pdf", "Word to PDF"],
      ["image-to-pdf", "Image to PDF"],
      ["text-to-pdf", "Text to PDF"],
      ["pdf-to-image", "PDF to Image"],
      ["extract-text", "Extract Text"],
    ],
  },
  {
    name: "Secure and view",
    tools: [
      ["protect", "Protect PDF"],
      ["unlock", "Unlock PDF"],
      ["viewer", "PDF Viewer"],
    ],
  },
];

const linkClass = "text-primary hover:underline";

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="space-y-4">
      <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-text-primary">
        {title}
      </h2>
      {children}
    </section>
  );
}

export default function AboutPage() {
  return (
    <div className="container-max section-pad py-8 sm:py-12">
      <AboutPageSchema />
      <div className="max-w-3xl mx-auto">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 text-sm text-text-secondary hover:text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to home
        </Link>

        <header className="mt-6 sm:mt-8 pb-10 border-b border-primary/10">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-balance text-text-primary leading-tight">
            About {SITE_NAME}: free PDF tools that keep your files on your
            device
          </h1>
          <p className="mt-5 text-text-secondary text-base sm:text-lg leading-relaxed">
            {SITE_NAME} is a free set of {TOOLS.length} PDF tools that run
            entirely in your web browser. Edit, merge, split, compress, convert,
            sign and password-protect PDFs without creating an account and
            without uploading your documents anywhere. Your files are processed
            on your own phone or computer and never leave it.
          </p>
        </header>

        <div className="mt-10 space-y-12 text-text-secondary text-base leading-relaxed">
          <Section title={`Who builds ${SITE_NAME}`}>
            <p>
              {SITE_NAME} is built and maintained by a small team in India.
            </p>
            <p>
              We started {SITE_NAME} with one rule: a PDF tool should never need
              to see your documents to work.
            </p>
          </Section>

          <Section title="Why we built it">
            <p>
              Every day, people across India upload sensitive documents to online
              PDF tools: Aadhaar and PAN copies, mark sheets, offer letters, bank
              statements and application forms. Most of those tools send each
              file to a remote server, where you have no idea who can access it
              or how long it is kept.
            </p>
            <p>
              We wanted something different. A browser today is powerful enough to
              edit and convert PDFs on its own, so there is no reason your
              documents should leave your device just to be merged or compressed.
            </p>
          </Section>

          <Section title="How your files stay private">
            <p>
              {SITE_NAME} uses open-source PDF libraries, mainly pdf-lib and
              Mozilla’s PDF.js, which run as code inside your browser. When you
              open a file, it is read into your device’s memory, processed there
              and handed back to you as a download. There is no server that
              receives your document, so there is nothing for us to store, scan
              or share.
            </p>
            <p>You can check this yourself in about 30 seconds:</p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                On a computer, open any {SITE_NAME} tool and press F12 to open
                your browser’s developer tools.
              </li>
              <li>Click the Network tab.</li>
              <li>Add a PDF to the tool and run it.</li>
              <li>
                Watch the list: you will see the page load, but no request
                carrying your file.
              </li>
            </ol>
            <p>
              <strong className="text-text-primary">What we do collect.</strong>{" "}
              We do not use analytics or tracking of any kind. Full details are
              in our{" "}
              <Link href="/privacy" className={linkClass}>
                Privacy Policy
              </Link>
              .
            </p>
          </Section>

          <Section title={`What you can do with ${SITE_NAME}`}>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {TOOL_GROUPS.map((group) => (
                <li key={group.name} className="card-surface rounded-2xl p-5">
                  <strong className="text-text-primary">{group.name}</strong>
                  <ul className="mt-2 space-y-1">
                    {group.tools.map(([slug, label]) => (
                      <li key={slug}>
                        <Link
                          href={`/${slug}`}
                          className={`${linkClass} inline-block py-1`}
                        >
                          {label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </li>
              ))}
            </ul>
          </Section>

          <Section title="Free, with no catch">
            <p>
              Every tool is free to use, with no account and no paywall. We never
              add our own watermark or branding to your files. The Watermark tool
              adds one only when you choose to.
            </p>
          </Section>

          <Section title="Limits worth knowing">
            <ul className="list-disc pl-5 space-y-2">
              <li>Files can be up to {MAX_FILE_LABEL} each.</li>
              <li>
                {SITE_NAME} works on phones, tablets and computers in any modern
                browser, such as Chrome, Edge, Firefox or Safari.
              </li>
              <li>
                Because everything runs on your device, very large files are
                faster on a computer than on an older phone.
              </li>
              <li>You need an internet connection to open the site.</li>
            </ul>
          </Section>

          <Section title="Contact us">
            <p>
              Found a bug, need a tool we don’t have, or have a question? Email{" "}
              <a href={`mailto:${SITE_EMAIL}`} className={linkClass}>
                {SITE_EMAIL}
              </a>
              . We read every message.
            </p>
          </Section>

          <p className="text-sm">Last updated: {LAST_UPDATED}</p>
        </div>
      </div>
    </div>
  );
}
