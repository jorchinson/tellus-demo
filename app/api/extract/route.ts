import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const text = await file.text();

  // Basic metadata extraction
  const lines = text.split("\n");
  const wordCount = text.split(/\s+/).filter(Boolean).length;
  const sections = lines.filter((l) => l.startsWith("#")).map((l) => l.replace(/^#+\s*/, ""));

  return NextResponse.json({
    filename: file.name,
    content: text,
    wordCount,
    sections,
    preview: text.slice(0, 300) + (text.length > 300 ? "..." : ""),
  });
}
