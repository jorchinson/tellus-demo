import { NextRequest, NextResponse } from "next/server";
import { extractInsights, extractSections, storeContext } from "@/lib/rag";

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const file = formData.get("file") as File | null;
  const companyId = formData.get("companyId") as string | null;

  if (!file) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const supportedTypes = /\.(txt|md|pdf|docx?)$/i;
  if (!supportedTypes.test(file.name)) {
    return NextResponse.json(
      { error: "Supported formats: .txt, .md, .pdf, .doc, .docx" },
      { status: 400 }
    );
  }

  const content = await file.text();
  const wordCount = content.split(/\s+/).filter(Boolean).length;
  const sections = extractSections(content);
  const insights = extractInsights(content, file.name);

  // Store in server-side context map
  if (companyId) {
    storeContext(companyId, content);
  }

  return NextResponse.json({
    filename: file.name,
    content,
    wordCount,
    sections,
    insights,
    preview: content.slice(0, 400) + (content.length > 400 ? "..." : ""),
  });
}
