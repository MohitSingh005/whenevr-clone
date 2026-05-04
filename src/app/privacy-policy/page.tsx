import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Privacy Policy — Whenevr®",
  description: "Privacy policy for Whenevr.",
};

export default function PrivacyPolicyPage() {
  return (
    <LegalShell title="Privacy Policy">
      <p>
        This is a demonstration page built for a design exercise. It does not constitute a legal
        document. For a production site, replace this with counsel-reviewed privacy terms.
      </p>
      <p>
        We respect your privacy. Any personal information you share with us is used only to provide
        the services you request and to improve your experience.
      </p>
      <p>
        Questions?{" "}
        <a
          href="mailto:hello@whenevr.com"
          className="font-medium text-text underline-offset-2 hover:text-accent hover:underline"
        >
          hello@whenevr.com
        </a>
      </p>
    </LegalShell>
  );
}
