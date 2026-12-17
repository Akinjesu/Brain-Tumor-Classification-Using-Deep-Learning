"use client";

import { useCallback, useEffect, useState } from "react";
import { useDropzone, type FileRejection } from "react-dropzone";
import { ImageUp, Loader2, RotateCcw, ScanSearch } from "lucide-react";
import clsx from "clsx";
import { btnPrimary, btnSecondary, card } from "@/lib/ui";
import { MAX_UPLOAD_MB, prepareImage } from "@/lib/image";
import { CLASSES, className } from "@/lib/model";

type Prediction = {
  prediction: string;
  confidence: number;
  probabilities: Record<string, number>;
};

const pct = (v: number) => `${(v * 100).toFixed(1)}%`;

export default function Classifier() {
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<Prediction | null>(null);

  useEffect(() => () => {
    if (preview) URL.revokeObjectURL(preview);
  }, [preview]);

  const onDrop = useCallback((accepted: File[], rejected: FileRejection[]) => {
    setResult(null);
    if (accepted[0]) {
      setError(null);
      setFile(accepted[0]);
      setPreview(URL.createObjectURL(accepted[0]));
    } else if (rejected[0]) {
      setError(
        rejected[0].errors[0]?.code === "file-too-large"
          ? `That file is over ${MAX_UPLOAD_MB * 2} MB. Please choose a smaller image.`
          : "Please choose a JPG, PNG or WebP image.",
      );
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { "image/jpeg": [".jpg", ".jpeg"], "image/png": [".png"], "image/webp": [".webp"] },
    maxFiles: 1,
    maxSize: MAX_UPLOAD_MB * 2 * 1024 * 1024,
    disabled: loading,
  });

  async function analyze() {
    if (!file) return;
    setLoading(true);
    setError(null);
    try {
      const body = new FormData();
      body.append("file", await prepareImage(file));
      const res = await fetch("/api/predict", { method: "POST", body });
      const data = await res.json().catch(() => null);
      if (!res.ok || !data?.prediction) {
        throw new Error(data?.error ?? "The model could not analyse this image.");
      }
      setResult(data as Prediction);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  function reset() {
    setFile(null);
    setPreview(null);
    setResult(null);
    setError(null);
  }

  const ranked = result
    ? Object.entries(result.probabilities).sort(([, a], [, b]) => b - a)
    : [];

  return (
    <div className="grid gap-6 lg:grid-cols-2">
      <div className={`${card} p-5 sm:p-6`}>
        <p className="label-mono text-muted-foreground">01 · Upload</p>
        {preview ? (
          <div className="mt-4">
            {/* eslint-disable-next-line @next/next/no-img-element -- local blob preview */}
            <img
              src={preview}
              alt="Selected MRI scan"
              className="mx-auto aspect-square w-full max-w-md rounded-xl border border-border bg-black object-contain"
            />
            <div className="mt-5 flex flex-wrap gap-3">
              <button type="button" onClick={analyze} disabled={loading} className={btnPrimary}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" aria-hidden /> : <ScanSearch className="h-4 w-4" aria-hidden />}
                {loading ? "Analysing…" : "Analyse scan"}
              </button>
              <button type="button" onClick={reset} disabled={loading} className={btnSecondary}>
                <RotateCcw className="h-4 w-4" aria-hidden />
                Choose another
              </button>
            </div>
          </div>
        ) : (
          <div
            {...getRootProps({ "aria-label": "Upload a brain MRI image" })}
            className={clsx(
              "mt-4 flex min-h-80 cursor-pointer flex-col items-center justify-center gap-3 rounded-2xl border-2 border-dashed p-10 text-center transition-colors",
              isDragActive ? "border-primary bg-primary/5" : "border-border hover:border-foreground/30",
            )}
          >
            <input {...getInputProps()} />
            <span className="grid h-14 w-14 place-items-center rounded-full bg-muted">
              <ImageUp className="h-6 w-6 text-primary" aria-hidden />
            </span>
            <p className="font-medium">{isDragActive ? "Drop the scan here" : "Drop an MRI scan here, or click to choose"}</p>
            <p className="text-sm text-muted-foreground">JPG, PNG or WebP · a single axial, coronal or sagittal slice</p>
          </div>
        )}
        {error && (
          <p role="alert" className="mt-4 text-sm text-danger">
            {error}
          </p>
        )}
      </div>

      <div className={`${card} p-5 sm:p-6`} aria-live="polite">
        <p className="label-mono text-muted-foreground">02 · Result</p>
        {result ? (
          <div className="mt-4">
            <p className="text-sm text-muted-foreground">Predicted class</p>
            <p className="mt-1 text-4xl font-medium tracking-tight">{className(result.prediction)}</p>
            <p className="mt-2 text-muted-foreground">
              <span className="font-mono text-foreground">{pct(result.confidence)}</span> model confidence
            </p>
            <ul className="mt-8 space-y-4">
              {ranked.map(([key, value]) => (
                <li key={key}>
                  <div className="mb-1.5 flex justify-between text-sm">
                    <span className={key === result.prediction ? "font-medium" : "text-muted-foreground"}>{className(key)}</span>
                    <span className="font-mono">{pct(value)}</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-muted">
                    <div
                      className={clsx("h-full rounded-full", key === result.prediction ? "bg-primary" : "bg-foreground/25")}
                      style={{ width: `${Math.max(value * 100, 0.5)}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs text-muted-foreground">
              Confidence is the model&apos;s softmax score, not a probability of disease. Results are not a diagnosis.
            </p>
          </div>
        ) : (
          <div className="mt-4 flex min-h-80 flex-col justify-center gap-4">
            <p className="text-muted-foreground">
              {loading
                ? "Running the scan through EfficientNetB0. The first request can take a little longer while the server wakes up."
                : "Upload a scan and press Analyse. You'll see the predicted class and a score for each of the four classes:"}
            </p>
            {!loading && (
              <ul className="flex flex-wrap gap-2">
                {CLASSES.map((c) => (
                  <li key={c.key} className="rounded-full border border-border px-3 py-1 text-sm">
                    {c.name}
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
