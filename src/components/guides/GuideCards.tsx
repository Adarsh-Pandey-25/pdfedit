import Link from "next/link";
import type { GuideMeta } from "@/lib/guides";
import { guideFocus } from "@/components/guides/GuideProse";
import { cn } from "@/lib/utils";

/** Linked guide cards for the homepage and tool pages. */
export function GuideCards({
  guides,
  linkText = "title",
  className,
}: {
  guides: GuideMeta[];
  /** Which GUIDES field to show as the link text. */
  linkText?: "title" | "toolLinkText";
  className?: string;
}) {
  return (
    <ul className={cn("grid gap-3", className)}>
      {guides.map((guide) => (
        <li key={guide.slug}>
          <Link
            href={`/guides/${guide.slug}`}
            prefetch={false}
            className={cn(
              "card-surface block h-full rounded-2xl p-4 hover:border-primary/40 transition-colors",
              guideFocus
            )}
          >
            <span className="block font-semibold text-text-primary">{guide[linkText]}</span>
            <span className="mt-1 block text-sm text-text-secondary">{guide.summary}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
