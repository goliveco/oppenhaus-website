import LegalPage from "@/components/LegalPage";
import { TERMS_BODY } from "@/lib/data";

export default function TermsPage() {
  return <LegalPage kicker="LEGAL" title="Terms of Use" updated="Last updated 1 July 2026" body={TERMS_BODY} />;
}
