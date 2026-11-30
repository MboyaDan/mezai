import { LegalDocument, legalMetadata } from "@/components/legal/legal-document";

export const metadata = legalMetadata("code-of-conduct");

export default function Page() {
  return <LegalDocument slug="code-of-conduct" />;
}
