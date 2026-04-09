import { NextRequest, NextResponse } from "next/server";
import { retrieveContext } from "@/lib/rag";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const companyId = searchParams.get("companyId");

  if (!companyId) {
    return NextResponse.json({ error: "companyId required" }, { status: 400 });
  }

  const content = retrieveContext(companyId);
  return NextResponse.json({ content: content ?? null });
}
