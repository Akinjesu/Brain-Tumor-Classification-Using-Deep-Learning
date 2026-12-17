import Link from "next/link";
import { CASE_STUDY_URL, NAV, REPO_URL } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-12 sm:grid-cols-[1fr_auto]">
        <div className="max-w-md">
          <p className="font-medium">
            Brain Tumor <span className="font-serif italic text-muted-foreground">Classifier</span>
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            A collaborative research and education project. Not a medical device, and not a substitute for a
            radiologist.
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
          {NAV.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="hover:text-foreground">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t border-border px-6 py-6 text-xs text-muted-foreground">
        <p>Built as a team project.</p>
        <div className="flex gap-5">
          <a href={REPO_URL} className="label-mono hover:text-foreground">
            Source ↗
          </a>
          <a href={CASE_STUDY_URL} className="label-mono hover:text-foreground">
            Case study ↗
          </a>
        </div>
      </div>
    </footer>
  );
}
