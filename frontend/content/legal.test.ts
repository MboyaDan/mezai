import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { legalDocs } from "./legal";

// The API stores the version a contributor accepted and refuses any other
// (backend/internal/legal). The two lists must agree, or sign-up breaks.
const goSource = readFileSync(join(__dirname, "../../backend/internal/legal/legal.go"), "utf8");
const goKeys: Record<string, string> = {
  PrivacyNotice: "privacy",
  TermsOfUse: "terms",
  ContributorTerms: "contributor-terms",
  CodeOfConduct: "code-of-conduct",
  ContributorNDA: "contributor-nda",
};

describe("legal versions", () => {
  it("match the versions the API accepts", () => {
    const current = [...goSource.matchAll(/^\s+(\w+):\s+"([^"]+)",$/gm)];
    expect(current.length).toBe(Object.keys(goKeys).length);
    for (const [, key, version] of current) {
      const slug = goKeys[key];
      expect(slug, `unknown Go key ${key}`).toBeDefined();
      expect(legalDocs.find((d) => d.slug === slug)?.version, slug).toBe(version);
    }
  });
});

describe("documents a contributor accepts (D-173)", () => {
  it("are the same list, in the same order, as the API requires", async () => {
    const { requiredConsents } = await import("@/lib/onboarding");
    const m = /ContributorRequired = \[\]string\{([^}]*)\}/.exec(goSource);
    expect(m).not.toBeNull();
    const goOrder = m![1].split(",").map((k) => goKeys[k.trim()]);
    expect(requiredConsents.map((c) => c.slug)).toEqual(goOrder);
  });
});

describe("legal index (Stage 18a)", () => {
  it("lists every document once, with the same metadata as the full text", async () => {
    const { legalIndex } = await import("./legal-index");
    const { legalDocs } = await import("./legal");
    expect(legalIndex.map((m) => m.slug)).toEqual(legalDocs.map((d) => d.slug));
    for (const d of legalDocs) {
      const m = legalIndex.find((x) => x.slug === d.slug)!;
      expect({ ...m }).toEqual({
        slug: d.slug,
        title: d.title,
        short: d.short,
        version: d.version,
        updated: d.updated,
        approved: d.approved,
      });
    }
  });
});
