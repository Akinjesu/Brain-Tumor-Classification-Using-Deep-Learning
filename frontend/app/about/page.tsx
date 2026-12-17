import type { Metadata } from "next";
import Image from "next/image";
import { ArrowDown, Users } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import SectionHeading from "@/components/SectionHeading";
import Disclaimer from "@/components/Disclaimer";
import { card } from "@/lib/ui";
import { CLASSES, DATASET, MODEL, PIPELINE, STACK } from "@/lib/model";
import { REPO_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About the model",
  description: `How the EfficientNetB0 brain MRI classifier was trained and evaluated: dataset, architecture, ${MODEL.testAccuracy} test accuracy, confusion matrix and per-class report.`,
  alternates: { canonical: "/about" },
};

const METRICS = [
  { label: "Test accuracy", value: MODEL.testAccuracy, note: "Share of test scans classified correctly" },
  { label: "Precision", value: MODEL.precision, note: "Weighted across classes" },
  { label: "Recall", value: MODEL.recall, note: "Weighted across classes" },
  { label: "F1 score", value: MODEL.f1, note: "Balance of precision and recall" },
];

export default function AboutPage() {
  return (
    <>
      <PageHeader eyebrow="About the model" title={<>How the classifier <span className="font-serif font-normal italic">was built</span></>}>
        A transfer-learning model for brain MRI, trained with TensorFlow, served with FastAPI and wrapped in a Next.js
        interface.
      </PageHeader>

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-20 lg:grid-cols-[1fr_1.2fr]">
        <SectionHeading eyebrow="Overview" title="Deep learning meets full-stack engineering" />
        <div className="space-y-5 text-muted-foreground">
          <p>
            The model classifies brain MRI scans into four categories: glioma, meningioma, pituitary tumor and no tumor.
            It was trained with transfer learning on EfficientNetB0 and is served through a FastAPI backend.
          </p>
          <p>
            The goal is to show how a trained model can be put in front of people through a clear, accessible interface,
            as a learning and research prototype rather than a clinical tool.
          </p>
          <div className={`${card} flex gap-4 p-5`}>
            <Users className="mt-0.5 h-5 w-5 shrink-0 text-primary" aria-hidden />
            <p className="text-sm">
              <span className="font-medium text-foreground">A team project.</span> Built collaboratively, with work split
              across model training, the inference API and the web interface.{" "}
              <a href={REPO_URL} className="text-foreground underline underline-offset-4">
                View the source
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Dataset" title="MRI images across four classes">
            Scans were resized to a uniform resolution before training, with separate validation and test splits.
          </SectionHeading>
          <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-3">
            {DATASET.map((d) => (
              <div key={d.label} className="bg-surface p-6">
                <dt className="label-mono text-muted-foreground">{d.label}</dt>
                <dd className="mt-2 text-3xl font-medium tracking-tight">{d.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="Architecture" title="How a prediction is made" />
        <ol className="mt-12 grid gap-3 md:grid-cols-5">
          {PIPELINE.map((p, i) => (
            <li key={p.step} className="flex flex-col items-center gap-3 md:flex-row">
              <div className={`${card} w-full p-5`}>
                <p className="label-mono text-muted-foreground">0{i + 1}</p>
                <p className="mt-3 font-medium">{p.step}</p>
                <p className="mt-1 text-sm text-muted-foreground">{p.detail}</p>
              </div>
              {i < PIPELINE.length - 1 && <ArrowDown className="h-4 w-4 shrink-0 text-primary md:-rotate-90" aria-hidden />}
            </li>
          ))}
        </ol>
      </section>

      <section className="border-y border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Evaluation" title="Performance on the held-out test set">
            Measured on {DATASET[2].value} scans the model never saw during training. Validation accuracy was{" "}
            {MODEL.validationAccuracy}.
          </SectionHeading>
          <dl className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {METRICS.map((m) => (
              <div key={m.label} className={`${card} p-6`}>
                <dt className="label-mono text-muted-foreground">{m.label}</dt>
                <dd className="mt-3 text-4xl font-medium tracking-tight">{m.value}</dd>
                <dd className="mt-2 text-sm text-muted-foreground">{m.note}</dd>
              </div>
            ))}
          </dl>

          <div className={`${card} mt-8 overflow-x-auto`}>
            <table className="w-full min-w-[560px] text-left text-sm">
              <caption className="sr-only">Per-class classification report</caption>
              <thead className="border-b border-border">
                <tr className="label-mono text-muted-foreground">
                  <th scope="col" className="px-6 py-4 font-normal">Class</th>
                  <th scope="col" className="px-6 py-4 text-right font-normal">Precision</th>
                  <th scope="col" className="px-6 py-4 text-right font-normal">Recall</th>
                  <th scope="col" className="px-6 py-4 text-right font-normal">F1</th>
                  <th scope="col" className="px-6 py-4 text-right font-normal">Support</th>
                </tr>
              </thead>
              <tbody>
                {CLASSES.map((c) => (
                  <tr key={c.key} className="border-b border-border last:border-0">
                    <th scope="row" className="px-6 py-4 font-medium">{c.name}</th>
                    <td className="px-6 py-4 text-right font-mono">{c.precision.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-mono">{c.recall.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-mono">{c.f1.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-mono">{c.support.toLocaleString()}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-20">
        <SectionHeading eyebrow="Confusion matrix" title="Predictions against ground truth">
          Where the model is right, and which classes it confuses. Meningioma has the lowest recall.
        </SectionHeading>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {[
            { src: "/metric/confusion_matrixx.png", cap: "Counts", w: 1112 },
            { src: "/metric/confusion_matrix_normalized.png", cap: "Normalised by true class", w: 1106 },
          ].map((m) => (
            <figure key={m.src} className={`${card} overflow-hidden p-4`}>
              <div className="overflow-hidden rounded-xl bg-white">
                <Image src={m.src} alt={`Confusion matrix (${m.cap.toLowerCase()})`} width={m.w} height={882} className="h-auto w-full" />
              </div>
              <figcaption className="label-mono mt-3 text-muted-foreground">{m.cap}</figcaption>
            </figure>
          ))}
        </div>

        <div className="mt-20">
          <SectionHeading eyebrow="Training history" title="Accuracy and loss curves">
            How the model learned over training epochs, used to check convergence and overfitting.
          </SectionHeading>
          <figure className={`${card} mt-12 overflow-hidden p-4`}>
            <div className="overflow-hidden rounded-xl bg-white">
              <Image src="/metric/accuracy_loss_plott.png" alt="Training and validation accuracy and loss curves" width={1163} height={454} className="h-auto w-full" />
            </div>
          </figure>
        </div>
      </section>

      <section className="border-t border-border bg-surface/50">
        <div className="mx-auto max-w-6xl px-6 py-20">
          <SectionHeading eyebrow="Stack" title="Built with" />
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {STACK.map((s) => (
              <li key={s.name} className={`${card} p-6`}>
                <p className="font-medium">{s.name}</p>
                <p className="mt-1 text-sm text-muted-foreground">{s.detail}</p>
              </li>
            ))}
          </ul>
          <Disclaimer className="mt-10" />
        </div>
      </section>
    </>
  );
}
