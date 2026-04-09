import { ContextInsight } from "./types";

// In-memory context store (keyed by company ID)
// For production: replace with Pinecone vector store
const contextStore = new Map<string, string>();

export function storeContext(companyId: string, content: string): void {
  contextStore.set(companyId, content);
}

export function retrieveContext(companyId: string): string | null {
  return contextStore.get(companyId) ?? null;
}

export function clearContext(companyId: string): void {
  contextStore.delete(companyId);
}

/**
 * Extract structured insights from a brand guidelines / context document.
 * Parses common markdown sections into categorized insight pills.
 */
export function extractInsights(content: string, filename: string): ContextInsight[] {
  const insights: ContextInsight[] = [];
  const lines = content.split("\n");

  let currentSection = "";

  for (const line of lines) {
    const trimmed = line.trim();

    // Track section headers
    if (trimmed.startsWith("#")) {
      currentSection = trimmed.replace(/^#+\s*/, "").toLowerCase();
      continue;
    }

    // Extract voice/tone
    if (
      (currentSection.includes("voice") || currentSection.includes("tone")) &&
      trimmed.startsWith("-") &&
      insights.filter((i) => i.category === "Voice").length === 0
    ) {
      const value = trimmed.replace(/^-\s*/, "").replace(/^\*+|\*+$/g, "").trim();
      if (value.length > 3 && value.length < 80) {
        insights.push({ category: "Voice", value });
      }
    }

    // Extract messaging pillars
    if (
      (currentSection.includes("messaging") || currentSection.includes("pillar")) &&
      /^\d+\./.test(trimmed) &&
      insights.filter((i) => i.category === "Messaging").length < 2
    ) {
      const value = trimmed.replace(/^\d+\.\s*/, "").replace(/^\*+|\*+$/g, "").trim();
      if (value.length > 3 && value.length < 80) {
        insights.push({ category: "Messaging", value });
      }
    }

    // Extract winning patterns
    if (
      currentSection.includes("winning") &&
      trimmed.startsWith("-") &&
      insights.filter((i) => i.category === "Pattern").length < 2
    ) {
      const value = trimmed.replace(/^-\s*/, "").replace(/\*\*[^*]+\*\*:\s*/, "").trim();
      if (value.length > 3 && value.length < 80) {
        insights.push({ category: "Pattern", value });
      }
    }

    // Extract communication style
    if (
      (currentSection.includes("communication") || currentSection.includes("client")) &&
      trimmed.startsWith("-") &&
      insights.filter((i) => i.category === "Style").length < 2
    ) {
      const value = trimmed.replace(/^-\s*/, "").replace(/^\*+|\*+$/g, "").trim();
      if (value.length > 3 && value.length < 80) {
        insights.push({ category: "Style", value });
      }
    }
  }

  // Fallback: extract from inline bold definitions
  if (insights.length < 2) {
    const boldMatches = content.matchAll(/\*\*([^*]{4,40})\*\*[:\s-]+([^*\n]{4,60})/g);
    for (const match of boldMatches) {
      if (insights.length >= 5) break;
      insights.push({ category: match[1].trim(), value: match[2].trim() });
    }
  }

  return insights.slice(0, 5);
}

/**
 * Detect and return section headings from a markdown document.
 */
export function extractSections(content: string): string[] {
  return content
    .split("\n")
    .filter((l) => l.match(/^#{1,3}\s+/))
    .map((l) => l.replace(/^#+\s*/, ""))
    .filter((l) => l.length > 0);
}
