import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc, Section, Bullet } from "../components/LegalDoc";

export const metadata: Metadata = {
  title: "Terms of Service — Norex Media",
  description: "The terms that govern your use of Norex Media's website and services.",
};

export default function Terms() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Terms of Service"
      updated="July 13, 2026"
      intro="These terms govern your use of the Norex Media website and any services provided by Norex Agency & Media, Norex Tech & AI, and Norex Academy (together, 'Norex Media', 'we', 'us'). By using our site or engaging our services, you agree to these terms."
    >
      <Section heading="1. Who we are">
        <p>
          Norex Media is a Nigeria-built, globally-operating media group operating under three
          divisions: Agency &amp; Media, Tech &amp; AI, and Academy. References to &ldquo;our
          services&rdquo; cover work delivered by any division unless a separate signed agreement
          says otherwise.
        </p>
      </Section>

      <Section heading="2. Using our website">
        <p>You agree to use this site only for lawful purposes. You will not:</p>
        <ul>
          <Bullet>Attempt to gain unauthorized access to any part of the site or our systems</Bullet>
          <Bullet>Copy, scrape, or reproduce site content for commercial use without permission</Bullet>
          <Bullet>Use the site to transmit malicious code or disrupt its normal operation</Bullet>
        </ul>
      </Section>

      <Section heading="3. Client engagements">
        <p>
          Where a specific project, retainer, campaign, or course is agreed with a Norex division,
          the scope, fees, timelines, and deliverables for that engagement are set out in a
          separate proposal, invoice, or signed agreement. If anything in that agreement conflicts
          with these general terms, the signed agreement takes precedence.
        </p>
      </Section>

      <Section heading="4. Payments">
        <p>
          Fees for services, courses, or digital products are due as stated on the relevant
          invoice, checkout page, or agreement. Late payment may result in paused work or
          restricted access to purchased products, at our discretion.
        </p>
      </Section>

      <Section heading="5. Intellectual property">
        <p>
          Unless otherwise agreed in writing, all site content — including the Norex name, marks,
          logos, copy, and design — is owned by Norex Media and may not be used without our
          consent. Ownership of client deliverables transfers as described in the applicable
          project agreement, typically upon full payment.
        </p>
      </Section>

      <Section heading="6. Academy courses &amp; digital products">
        <p>
          Access to Norex Academy courses, mentorship, or digital products is personal to the
          purchaser and may not be resold, shared, or redistributed. Course content remains the
          intellectual property of Norex Academy. See our{" "}
          <Link href="/refund-policy">Return &amp; Refund Policy</Link> for cancellation terms.
        </p>
      </Section>

      <Section heading="7. Disclaimers">
        <p>
          Our website and general content are provided &ldquo;as is&rdquo; without warranties of
          any kind. Results from marketing, advertising, or growth services depend on many factors
          outside our control, and we do not guarantee specific outcomes unless explicitly stated
          in a signed agreement.
        </p>
      </Section>

      <Section heading="8. Limitation of liability">
        <p>
          To the fullest extent permitted by law, Norex Media will not be liable for indirect,
          incidental, or consequential damages arising from your use of this site or our services.
          Our total liability for any claim will not exceed the amount you paid us for the
          relevant service in the twelve months prior to the claim.
        </p>
      </Section>

      <Section heading="9. Changes to these terms">
        <p>
          We may update these terms from time to time. Continued use of the site after changes
          are posted means you accept the revised terms.
        </p>
      </Section>

      <Section heading="10. Governing law">
        <p>
          These terms are governed by the laws of the Federal Republic of Nigeria, without regard
          to conflict-of-law principles.
        </p>
      </Section>

      <Section heading="11. Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:hello@norexmedia.com">hello@norexmedia.com</a>, or via our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </LegalDoc>
  );
}
