import { NextRequest, NextResponse } from "next/server";

const MAX_BYTES = 10 * 1024 * 1024;
const ALLOWED = new Set(["image/jpeg", "image/png", "image/webp"]);

export async function POST(request: NextRequest) {
  const backendUrl = process.env.FASTAPI_URL;
  if (!backendUrl) {
    console.error("FASTAPI_URL is not set");
    return NextResponse.json({ error: "The model server is not configured." }, { status: 500 });
  }

  let file: FormDataEntryValue | null;
  try {
    file = (await request.formData()).get("file");
  } catch {
    return NextResponse.json({ error: "Invalid upload." }, { status: 400 });
  }
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Please attach an image." }, { status: 400 });
  }
  if (!ALLOWED.has(file.type)) {
    return NextResponse.json({ error: "Please upload a JPG, PNG or WebP image." }, { status: 415 });
  }
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "That image is too large (10 MB max)." }, { status: 413 });
  }

  const body = new FormData();
  body.append("file", file, file.name);

  try {
    const response = await fetch(`${backendUrl.replace(/\/$/, "")}/predict`, {
      method: "POST",
      body,
      cache: "no-store",
      signal: AbortSignal.timeout(60_000),
    });
    if (!response.ok) {
      console.error("Model server error", response.status, await response.text().catch(() => ""));
      return NextResponse.json({ error: "The model could not analyse this image." }, { status: 502 });
    }
    return NextResponse.json(await response.json());
  } catch (err) {
    console.error(err);
    return NextResponse.json(
      { error: "Could not reach the model server. It may be waking up, so please try again in a moment." },
      { status: 503 },
    );
  }
}
