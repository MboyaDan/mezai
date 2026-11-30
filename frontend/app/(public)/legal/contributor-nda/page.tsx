import { LegalDocument, legalMetadata } from "@/components/legal/legal-document";

export const metadata = legalMetadata("contributor-nda");

export default function Page() {
  return <LegalDocument slug="contributor-nda" />;
}
