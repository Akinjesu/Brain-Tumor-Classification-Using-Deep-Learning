import Link from "next/link";
import { ArrowRight, Brain, CheckCircle2, ScanSearch, Upload } from "lucide-react";
import { btnPrimary, btnSecondary, card } from "@/lib/ui";
import { CLASSES, DATASET, MODEL } from "@/lib/model";
import SectionHeading from "@/components/SectionHeading";
import Disclaimer from "@/components/Disclaimer";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

const STATS = [
  { value: MODEL.testAccuracy, label: "Test accuracy" },
  { value: MODEL.validationAccuracy, label: "Validation accuracy" },
  { value: "4", label: "Classes" },
  { value: DATASET[0].value, label: "Training images" },
];

const STEPS = [
  { icon: Upload, title: "Upload a scan", body: "Drop in a single brain MRI slice as a JPG, PNG or WebP." },
  { icon: ScanSearch, title: "Preprocess", body: "The image is converted to RGB and resized to the 224 × 224 input the network expects." },
  { icon: Brain, title: "Classify", body: "EfficientNetB0, fine-tuned on MRI data, scores all four classes." },
  { icon: CheckCircle2, title: "Read the result", body: "See the top class, its confidence and the full probability breakdown." },
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: SITE_NAME,
  url: SITE_URL,
  description: SITE_DESCRIPTION,
  applicationCategory: "HealthApplication",
  operatingSystem: "Any",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <section className="relative overflow-hidden border-b border-border">
        <div className="bg-grid absolute inset-0" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-6 pb-20 pt-20 sm:pt-28">
          <p className="label-mono text-primary">Deep learning · Medical imaging</p>
          <h1 className="mt-5 max-w-4xl text-5xl font-medium leading-[1.05] tracking-tight sm:text-7xl">
            Brain MRI classification, <span className="font-serif font-normal italic">in seconds.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-muted-foreground">
            Upload an MRI scan and a fine-tuned EfficientNetB0 model classifies it as glioma, meningioma, pituitary
            tumor or no tumor, with a confidence score for every class.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link href="/classifier" className={btnPrimary}>
              Try the classifier
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
            <Link href="/about" className={btnSecondary}>
              How the model works
            </Link>
          </div>

          <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-surface p-6">
                <dt className="label-mono text-muted-foreground">{s.label}</dt>
                <dd className="mt-2 text-3xl font-medium tracking-tight">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <SectionHeading eyebrow="How it works" title="From upload to prediction">
          A Next.js interface sends your scan to a FastAPI service that runs the trained TensorFlow model.
        </SectionHeading>
        <ol className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((s, i) => (
            <li key={s.title} className={`${card} p-6`}>
              <div className="flex items-center justify-between">
                <s.icon className="h-5 w-5 text-primary" aria-hidden />
                <span className="label-mono text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-6 font-medium">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionHeading eyebrow="Classes" title="Four categories, measured on held-out scans">
            Per-class F1 scores on the {DATASET[2].value}-image test set.
          </SectionHeading>
          <div className="mt-12 grid gap-4 sm:grid-cols-2">
            {CLASSES.map((c) => (
              <article key={c.key} className={`${card} p-6`}>
                <div className="flex items-baseline justify-between gap-4">
                  <h3 className="text-xl font-medium">{c.name}</h3>
                  <p className="font-mono text-sm text-primary">F1 {c.f1.toFixed(2)}</p>
                </div>
                <p className="mt-3 text-sm text-muted-foreground">{c.blurb}</p>
                <div className="mt-5 h-1.5 overflow-hidden rounded-full bg-muted">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${c.f1 * 100}%` }} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className={`${card} relative overflow-hidden p-10 sm:p-14`}>
          <div className="bg-grid absolute inset-0" aria-hidden />
          <div className="relative">
            <h2 className="max-w-2xl text-3xl font-medium tracking-tight sm:text-4xl">
              Have a scan to test? <span className="font-serif font-normal italic">Try it now.</span>
            </h2>
            <p className="mt-4 max-w-xl text-muted-foreground">
              Images are sent to the model for a single prediction and are not stored.
            </p>
            <Link href="/classifier" className={`${btnPrimary} mt-8`}>
              Open the classifier
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" aria-hidden />
            </Link>
          </div>
        </div>
        <Disclaimer className="mt-6" />
      </section>
    </>
  );
}
