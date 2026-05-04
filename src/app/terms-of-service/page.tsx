import type { Metadata } from "next";
import { LegalShell } from "@/components/legal-shell";

export const metadata: Metadata = {
  title: "Terms of Service — Whenevr®",
  description: "Terms of service for Whenevr.",
};

export default function TermsPage() {
  return (
    <LegalShell title="Terms of Service">
      <p>
        This is a demonstration page for a portfolio build. It is not legal advice and should be
        replaced with terms appropriate to your jurisdiction and business before launch.
      </p>
      <p>
        By using this demo site you acknowledge that it is a static recreation for evaluation
        purposes and that no services are sold or obligations created through this deployment.
      </p>
      <p>
        Contact:{" "}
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
