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
      intro="This Privacy Policy explains how Norex Media ('we', 'us', 'our') collects, uses, and shares information in connection with our website and the services delivered by Norex Agency & Media, Norex Tech & AI, and Norex Academy. By using any part of our Services, you agree to the collection and use of information as described here. If you do not agree, please do not use our Services."
    >
      <Section heading="Our principles">
        <ul>
          <Bullet>This policy should be clear, human-readable, and easy to find.</Bullet>
          <Bullet>We collect and process only what we need to run our Services well.</Bullet>
          <Bullet>Our practices should match what you&rsquo;d reasonably expect from a media and marketing partner.</Bullet>
        </ul>
      </Section>

      <Section heading="1. Information we collect">
        <p>We collect information you provide directly, such as when you:</p>
        <ul>
          <Bullet>Fill out our contact or enquiry form</Bullet>
          <Bullet>Sign up for a Norex Academy course, mentorship, or newsletter</Bullet>
          <Bullet>Engage us for agency, tech, or creative services, including onboarding briefs and brand assets</Bullet>
          <Bullet>Make a purchase or payment through the Site</Bullet>
          <Bullet>Communicate with us by email, phone, or social media</Bullet>
        </ul>
        <p>
          This may include your name, email address, phone number, company details, payment
          information, and any brand or campaign materials you share with us.
        </p>
      </Section>

      <Section heading="2. Information collected automatically">
        <p>
          When you use the Site, we may automatically collect device and usage information — such
          as IP address, approximate location (country/city), browser type and language, operating
          system, referring and exit pages, the pages you view, and how long you spend on them.
        </p>
        <p>
          We also use cookies and similar tracking technologies (such as tracking pixels) to
          recognize your browser, remember preferences, understand how the Site is used, and
          measure the performance of our own marketing. You can control cookies through your
          browser settings; blocking them may affect some Site functionality.
        </p>
      </Section>

      <Section heading="3. Information from third parties">
        <p>
          Where permitted by law, we may supplement the information above with data from public
          sources, social media platforms, or analytics and ad partners — for example, to
          understand how you found us or to verify the details of a business we&rsquo;re engaging
          with.
        </p>
      </Section>

      <Section heading="4. How we use your information">
        <ul>
          <Bullet>To respond to enquiries and deliver the Services you&rsquo;ve requested</Bullet>
          <Bullet>To process course enrolments, payments, and access to digital products</Bullet>
          <Bullet>To plan, run, and report on campaigns, ads, and growth work on your behalf</Bullet>
          <Bullet>To send updates, offers, or content you&rsquo;ve opted in to receive</Bullet>
          <Bullet>To improve our website, campaigns, and service delivery</Bullet>
          <Bullet>To meet legal, tax, and regulatory obligations, and to enforce our <Link href="/terms">Terms of Service</Link></Bullet>
        </ul>
        <p>
          We may combine information we collect directly with information from analytics or
          advertising partners, and use aggregated or de-identified data for research, reporting,
          or marketing purposes.
        </p>
      </Section>

      <Section heading="5. When we disclose your information">
        <p>We may share your information in the following circumstances:</p>
        <ul>
          <Bullet><strong className="text-ivory/85">Service providers</strong> — third parties who support our operations, such as payment processors, email/CRM platforms, ad platforms, and hosting providers, solely to help us deliver our Services.</Bullet>
          <Bullet><strong className="text-ivory/85">Legal compliance</strong> — where required by law, to enforce our Terms of Service, or to protect the rights, property, or safety of Norex Media, our clients, or the public.</Bullet>
          <Bullet><strong className="text-ivory/85">Business transfers</strong> — if Norex Media is involved in a merger, acquisition, or sale of assets, client information may be transferred as part of that transaction.</Bullet>
          <Bullet><strong className="text-ivory/85">Affiliated divisions</strong> — we may share information between Norex Agency &amp; Media, Norex Tech &amp; AI, and Norex Academy to coordinate a client engagement across divisions.</Bullet>
          <Bullet><strong className="text-ivory/85">With your consent</strong> — for any other purpose you specifically agree to.</Bullet>
        </ul>
        <p>We do not sell your personal information.</p>
      </Section>

      <Section heading="6. Legal basis for processing">
        <p>Where required by applicable law, our grounds for processing your information are:</p>
        <ul>
          <Bullet><strong className="text-ivory/85">Contract</strong> — to meet our obligations under a Client Agreement or course purchase.</Bullet>
          <Bullet><strong className="text-ivory/85">Legitimate interests</strong> — including customer support, marketing, protecting our clients and business, and improving our Services, balanced against your rights.</Bullet>
          <Bullet><strong className="text-ivory/85">Legal obligation</strong> — where we need to comply with tax, accounting, or other regulatory requirements.</Bullet>
          <Bullet><strong className="text-ivory/85">Consent</strong> — for marketing communications and certain cookies, which you can withdraw at any time.</Bullet>
        </ul>
      </Section>

      <Section heading="7. Your choices &amp; rights">
        <ul>
          <Bullet>You can unsubscribe from marketing emails at any time using the link in each email, or by emailing <a href="mailto:support@norexmedia.com">support@norexmedia.com</a>.</Bullet>
          <Bullet>If you have a Norex Academy or client portal account, you can update your details by logging in and editing your account settings.</Bullet>
          <Bullet>Depending on your location, you may have the right to request access, correction, or deletion of your personal information, object to certain processing, or withdraw consent.</Bullet>
        </ul>
        <p>
          To exercise any of these rights, contact us at{" "}
          <a href="mailto:support@norexmedia.com">support@norexmedia.com</a>. You also have the right
          to lodge a complaint with your local data protection authority.
        </p>
      </Section>

      <Section heading="8. International transfers">
        <p>
          We operate from Lagos and serve clients globally, so your information may be processed
          in countries other than your own, including where our hosting, analytics, or payment
          partners are based. Where we transfer information internationally, we take reasonable
          steps to ensure it&rsquo;s protected in line with this policy.
        </p>
      </Section>

      <Section heading="9. Data security">
        <p>
          We use reasonable technical and organizational measures to protect your information
          against unauthorized access, loss, or misuse. No method of transmission or storage is
          completely secure, and we can&rsquo;t guarantee absolute security.
        </p>
      </Section>

      <Section heading="10. Data retention">
        <p>
          We retain personal information for as long as necessary to fulfil the purposes set out
          in this policy, or as required by law, after which it is securely deleted or anonymized.
          Backups may retain information for a limited additional period.
        </p>
      </Section>

      <Section heading="11. Children&rsquo;s privacy">
        <p>
          Our Services are intended for users 18 and older and are not directed at children. If we
          learn that we&rsquo;ve collected personal information from a child under 13 (or under 16
          where EU/UK law applies), we&rsquo;ll take reasonable steps to delete it promptly.
        </p>
      </Section>

      <Section heading="12. Third-party links">
        <p>
          Our Site and materials may link to third-party websites or platforms (social media,
          payment providers, ad platforms). We&rsquo;re not responsible for the content or privacy
          practices of those third parties, and this policy doesn&rsquo;t cover them. We encourage
          you to review their own privacy policies.
        </p>
      </Section>

      <Section heading="13. Changes to this policy">
        <p>
          We may update this policy as our Services evolve. Material changes will be posted here
          with a revised &ldquo;Last updated&rdquo; date, and we&rsquo;ll notify active clients by
          email where required by law.
        </p>
      </Section>

      <Section heading="14. Contact us">
        <p>
          For any privacy-related questions, reach us at{" "}
          <a href="mailto:support@norexmedia.com">support@norexmedia.com</a> or via our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </LegalDoc>
  );
}
