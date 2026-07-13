import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc, Section, Bullet } from "../components/LegalDoc";

export const metadata: Metadata = {
  title: "Privacy Policy — Norex Media",
  description: "How Norex Media collects, uses, and protects your personal information.",
};

export default function Privacy() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Privacy Policy"
      updated="July 13, 2026"
      intro="This policy explains what personal information Norex Media collects, why we collect it, and how it's used, across our website, campaigns, and Academy products."
    >
      <Section heading="1. Information we collect">
        <p>We collect information you provide directly, such as when you:</p>
        <ul>
          <Bullet>Fill out our contact or enquiry form</Bullet>
          <Bullet>Sign up for a Norex Academy course or newsletter</Bullet>
          <Bullet>Engage us for agency, tech, or creative services</Bullet>
          <Bullet>Communicate with us by email, phone, or social media</Bullet>
        </ul>
        <p>
          This may include your name, email address, phone number, company details, and any other
          information you choose to share. We also automatically collect limited technical data
          — such as browser type, device information, and pages visited — through standard web
          analytics.
        </p>
      </Section>

      <Section heading="2. How we use your information">
        <ul>
          <Bullet>To respond to enquiries and deliver requested services</Bullet>
          <Bullet>To process course enrolments, payments, and access to digital products</Bullet>
          <Bullet>To send updates, offers, or content you&rsquo;ve opted in to receive</Bullet>
          <Bullet>To improve our website, campaigns, and service delivery</Bullet>
          <Bullet>To meet legal, tax, and regulatory obligations</Bullet>
        </ul>
      </Section>

      <Section heading="3. Sharing your information">
        <p>
          We do not sell your personal information. We may share it with trusted third parties
          who support our operations — such as payment processors, email or CRM platforms, and
          hosting providers — solely to the extent needed to deliver our services. These parties
          are required to protect your data and use it only for the purpose we specify.
        </p>
      </Section>

      <Section heading="4. Cookies &amp; analytics">
        <p>
          Our website may use cookies and similar technologies to understand how visitors use the
          site and to improve performance. You can control cookies through your browser settings;
          disabling them may affect some site functionality.
        </p>
      </Section>

      <Section heading="5. Data retention">
        <p>
          We retain personal information for as long as necessary to fulfil the purposes outlined
          in this policy, or as required by law, after which it is securely deleted or anonymized.
        </p>
      </Section>

      <Section heading="6. Your rights">
        <p>Depending on your location, you may have the right to:</p>
        <ul>
          <Bullet>Request access to the personal data we hold about you</Bullet>
          <Bullet>Request correction or deletion of your data</Bullet>
          <Bullet>Withdraw consent to marketing communications at any time</Bullet>
          <Bullet>Object to certain uses of your data</Bullet>
        </ul>
        <p>
          To exercise any of these rights, contact us at{" "}
          <a href="mailto:hello@norexmedia.com">hello@norexmedia.com</a>.
        </p>
      </Section>

      <Section heading="7. Data security">
        <p>
          We take reasonable technical and organizational measures to protect your information
          against unauthorized access, loss, or misuse. No method of transmission or storage is
          completely secure, and we cannot guarantee absolute security.
        </p>
      </Section>

      <Section heading="8. Children's privacy">
        <p>
          Our services are not directed at children under 13, and we do not knowingly collect
          personal information from them.
        </p>
      </Section>

      <Section heading="9. Changes to this policy">
        <p>
          We may update this policy periodically. The &ldquo;Last updated&rdquo; date at the top
          of this page reflects the most recent revision.
        </p>
      </Section>

      <Section heading="10. Contact us">
        <p>
          For any privacy-related questions, reach us at{" "}
          <a href="mailto:hello@norexmedia.com">hello@norexmedia.com</a> or via our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </LegalDoc>
  );
}
