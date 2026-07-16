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
      intro="These Terms of Service govern your use of the Norex Media website and the services delivered by our three divisions — Norex Agency & Media, Norex Tech & AI, and Norex Academy (together, 'Norex Media', 'we', 'us', 'our'). By accessing this site or engaging any of our services, you accept these terms. If you do not agree to them, please do not use the site or our services."
    >
      <Section heading="1. Definitions">
        <ul>
          <Bullet>
            <strong className="text-ivory/85">Client Agreement</strong> means any proposal,
            invoice, statement of work, or signed agreement setting out the scope, fees, and
            deliverables for a specific engagement.
          </Bullet>
          <Bullet>
            <strong className="text-ivory/85">Services</strong> means the strategy, content,
            advertising, funnel, PR, outdoor, software, and skilling services delivered by any
            Norex division, and access to Norex Academy courses and digital products.
          </Bullet>
          <Bullet>
            <strong className="text-ivory/85">Site</strong> means this website and any
            associated dashboards, client portals, or booking tools we operate.
          </Bullet>
          <Bullet>
            <strong className="text-ivory/85">User / You</strong> means anyone who accesses the
            Site or engages our Services.
          </Bullet>
        </ul>
      </Section>

      <Section heading="2. Who we are">
        <p>
          Norex Media is a Nigeria-built, globally-operating media group working across three
          divisions: Agency &amp; Media, Tech &amp; AI, and Academy. References to &ldquo;our
          services&rdquo; cover work delivered by any division unless a separate Client Agreement
          says otherwise. We provide our Services on a service-provider basis; engaging us does
          not create a partnership, joint venture, or employment relationship between you and
          Norex Media.
        </p>
      </Section>

      <Section heading="3. Changes to these terms">
        <p>
          We may update these terms from time to time for legal, regulatory, or operational
          reasons. Material changes will be posted on this page with an updated &ldquo;Last
          updated&rdquo; date, and where practical we&rsquo;ll notify active clients by email.
          Continuing to use the Site or our Services after a change takes effect means you accept
          the revised terms.
        </p>
      </Section>

      <Section heading="4. Eligibility &amp; accounts">
        <p>
          You must be at least 18 years old, and able to form a legally binding contract, to
          engage our Services or purchase a Norex Academy course. If you are acting on behalf of a
          company or other legal entity, you confirm that you have the authority to bind that
          entity to these terms.
        </p>
        <p>
          Where a Service requires an account or client portal login, you&rsquo;re responsible for
          keeping your login credentials confidential and for all activity under your account. Let
          us know immediately at{" "}
          <a href="mailto:support@norexmedia.com">support@norexmedia.com</a> if you suspect
          unauthorized access.
        </p>
      </Section>

      <Section heading="5. Engaging our services">
        <p>
          Where a specific project, retainer, campaign, or course is agreed with a Norex division,
          the scope, fees, timelines, and deliverables for that engagement are set out in a
          Client Agreement. If anything in that agreement conflicts with these general terms, the
          Client Agreement takes precedence.
        </p>
        <ul>
          <Bullet>We&rsquo;ll confirm the cost of a Service before work begins; proceeding with a booking, invoice, or checkout confirms your acceptance of the quoted fees.</Bullet>
          <Bullet>Work commences once the applicable deposit or fee has cleared and any information we need from you (briefs, brand assets, access to ad accounts, etc.) has been received.</Bullet>
          <Bullet>Delays caused by late or incomplete information from you may push out timelines; we&rsquo;re not responsible for delivery slippage caused by information we&rsquo;re still waiting on.</Bullet>
          <Bullet>If we&rsquo;re unable to deliver a Service you&rsquo;ve paid for, we&rsquo;ll tell you and handle it in line with our <Link href="/refund-policy">Return &amp; Refund Policy</Link>.</Bullet>
        </ul>
      </Section>

      <Section heading="6. Payments">
        <p>
          Fees for services, courses, or digital products are due as stated on the relevant
          invoice, checkout page, or Client Agreement. Late payment may result in paused work,
          restricted access to purchased products, or suspension of ongoing campaigns, at our
          discretion. Third-party pass-through costs — ad spend, licensing fees, tools purchased
          on your behalf — are billed separately and are your responsibility once incurred.
        </p>
      </Section>

      <Section heading="7. Acceptable use">
        <p>You agree not to, in connection with the Site or our Services:</p>
        <ul>
          <Bullet>Attempt to gain unauthorized access to any part of the Site, our systems, or another user&rsquo;s account</Bullet>
          <Bullet>Copy, scrape, or reproduce Site content for commercial use without our written permission</Bullet>
          <Bullet>Transmit malicious code, or otherwise disrupt the normal operation of the Site</Bullet>
          <Bullet>Use our Services for any unlawful purpose, or to promote illegal, fraudulent, or deceptive activity</Bullet>
          <Bullet>Provide us with false or misleading information in a brief, brand asset, or account access request</Bullet>
        </ul>
      </Section>

      <Section heading="8. Intellectual property">
        <p>
          Unless otherwise agreed in writing, all Site content — including the Norex name, marks,
          logos, copy, and design — is owned by Norex Media and may not be copied, republished, or
          reused without our consent. Ownership of client deliverables (creative assets, code,
          campaign materials) transfers as described in the applicable Client Agreement, typically
          upon full payment. We retain the right to display completed client work in our
          portfolio and marketing unless your Client Agreement says otherwise.
        </p>
      </Section>

      <Section heading="9. Academy courses &amp; digital products">
        <p>
          Access to Norex Academy courses, mentorship, or digital products is personal to the
          purchaser and may not be resold, shared, or redistributed. Course content, materials,
          and recordings remain the intellectual property of Norex Academy. See our{" "}
          <Link href="/refund-policy">Return &amp; Refund Policy</Link> for cancellation terms.
        </p>
      </Section>

      <Section heading="10. Disclaimers &amp; availability">
        <p>
          Our website and general content are provided &ldquo;as is&rdquo; without warranties of
          any kind. We aim to keep the Site available at all times but don&rsquo;t guarantee
          uninterrupted or fault-free access; it may occasionally be restricted for maintenance or
          updates. Results from marketing, advertising, or growth Services depend on many factors
          outside our control (platform algorithms, market conditions, your own operations, etc.),
          and we do not guarantee specific outcomes unless explicitly stated in a signed Client
          Agreement.
        </p>
      </Section>

      <Section heading="11. Third-party links &amp; tools">
        <p>
          The Site or our deliverables may link to, or integrate with, third-party platforms
          (analytics, ad platforms, payment processors, hosting, and similar tools). We don&rsquo;t
          control these third parties and aren&rsquo;t responsible for their content, availability,
          or practices. Use of any third-party platform is subject to that platform&rsquo;s own
          terms.
        </p>
      </Section>

      <Section heading="12. Limitation of liability">
        <p>
          To the fullest extent permitted by law, Norex Media will not be liable for indirect,
          incidental, or consequential damages arising from your use of this Site or our Services,
          including loss of profit, data, or business opportunity. Our total liability for any
          claim arising out of a Service will not exceed the amount you paid us for that Service in
          the twelve months prior to the claim.
        </p>
      </Section>

      <Section heading="13. Indemnity">
        <p>
          You agree to indemnify and hold Norex Media, its divisions, staff, and contractors
          harmless from any claim, loss, or expense (including reasonable legal fees) arising from
          your breach of these terms, misuse of the Site, or the information or assets you provide
          us for a Service.
        </p>
      </Section>

      <Section heading="14. Termination">
        <p>
          We may suspend or end an engagement, course access, or Site account if we reasonably
          believe these terms have been breached, if continuing would expose us to legal risk, or
          as otherwise set out in the relevant Client Agreement. Ending an engagement doesn&rsquo;t
          affect any fees, rights, or obligations that arose before termination.
        </p>
      </Section>

      <Section heading="15. Governing law">
        <p>
          These terms are governed by the laws of the Federal Republic of Nigeria, without regard
          to conflict-of-law principles. We&rsquo;ll first try to resolve any dispute directly and
          in good faith; where that fails, disputes are subject to the exclusive jurisdiction of
          the courts of Lagos State.
        </p>
      </Section>

      <Section heading="16. Miscellaneous">
        <p>
          If any provision of these terms is found unenforceable, the remaining provisions
          continue to apply. Our failure to enforce a right under these terms is not a waiver of
          that right. You may not transfer your rights under these terms without our consent; we
          may transfer ours, including to an affiliate, provided your rights aren&rsquo;t
          materially affected.
        </p>
      </Section>

      <Section heading="17. Contact">
        <p>
          Questions about these terms can be sent to{" "}
          <a href="mailto:support@norexmedia.com">support@norexmedia.com</a>, or via our{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Section>
    </LegalDoc>
  );
}
