import Link from "next/link";
import { btnPrimary } from "@/lib/ui";

export default function NotFound() {
  return (
    <section className="mx-auto flex max-w-xl flex-col items-center px-6 py-32 text-center">
      <p className="label-mono text-primary">404</p>
      <h1 className="mt-4 text-4xl font-medium tracking-tight">
        Nothing to <span className="font-serif font-normal italic">classify</span> here.
      </h1>
      <p className="mt-4 text-muted-foreground">That page doesn&apos;t exist.</p>
      <Link href="/" className={`${btnPrimary} mt-8`}>
        Back home
      </Link>
    </section>
  );
}
