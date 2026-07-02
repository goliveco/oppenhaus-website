import LegalPage from "@/components/LegalPage";
import { EXPERT_TERMS_BODY } from "@/lib/data";

export default function ExpertTermsPage() {
  return <LegalPage kicker="LEGAL" title="Expert Participation Terms" updated="Last updated 1 July 2026" body={EXPERT_TERMS_BODY} />;
}
