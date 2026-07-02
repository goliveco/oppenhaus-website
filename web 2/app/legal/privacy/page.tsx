import LegalPage from "@/components/LegalPage";
import { PRIVACY_BODY } from "@/lib/data";

export default function PrivacyPage() {
  return <LegalPage kicker="LEGAL" title="Privacy Policy" updated="Last updated 1 July 2026" body={PRIVACY_BODY} />;
}
