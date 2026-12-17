import type { Metadata } from "next";
import PageHeader from "@/components/PageHeader";
import Classifier from "@/components/Classifier";
import Disclaimer from "@/components/Disclaimer";

export const metadata: Metadata = {
  title: "Classifier",
  description: "Upload a brain MRI scan and classify it as glioma, meningioma, pituitary tumor or no tumor.",
  alternates: { canonical: "/classifier" },
};

export default function ClassifierPage() {
  return (
    <>
      <PageHeader eyebrow="Classifier" title={<>Classify an <span className="font-serif font-normal italic">MRI scan</span></>}>
        Upload one brain MRI slice. The model returns its top class and a score for each of the four categories.
      </PageHeader>
      <section className="mx-auto max-w-6xl px-6 py-12">
        <Classifier />
        <Disclaimer className="mt-6" />
      </section>
    </>
  );
}
