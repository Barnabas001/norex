import type { Metadata } from "next";
import Link from "next/link";
import { LegalDoc, Section, Bullet } from "../components/LegalDoc";

export const metadata: Metadata = {
  title: "Return & Refund Policy — Norex Media",
  description: "Our policy on refunds and cancellations for Norex Academy products and Norex services.",
};

export default function RefundPolicy() {
  return (
    <LegalDoc
      eyebrow="Legal"
      title="Return & Refund Policy"
      updated="July 13, 2026"
      intro="This policy covers refunds and cancellations for Norex Academy courses and digital products, and for retainer or project-based services delivered by Norex Agency & Media and Norex Tech & AI."
    >
      <Section heading="1. Norex Academy — courses & digital products">
        <p>
          Because course access and digital downloads are delivered instantly, all sales are
          generally final. We do, however, offer refunds in the following cases:
        </p>
        <ul>
          <Bullet>You request a refund within 48 hours of purchase and have accessed less than 20% of the course content</Bullet>
          <Bullet>A course or digital product is materially different from how it was described at checkout</Bullet>
          <Bullet>A technical fault on our end prevents you from accessing content you paid for, and we're unable to resolve it within a reasonable time</Bullet>
        </ul>
        <p>
          Refund requests outside these cases are reviewed individually and are granted at our
          discretion. Mentorship spots and cohort-based programs may carry different cancellation
          windows, which will be stated at the point of purchase.
        </p>
      </Section>

      <Section heading="2. Agency, Tech & AI services">
        <p>
          Retainers, campaigns, and project-based work are governed primarily by the proposal or
          agreement signed for that engagement. As a general rule:
        </p>
        <ul>
          <Bullet>Deposits and upfront fees cover strategy, planning, and resource allocation already committed on our end, and are non-refundable once work has begun</Bullet>
          <Bullet>Ad spend, third-party licensing fees, and other pass-through costs already incurred on your behalf are non-refundable</Bullet>
          <Bullet>Monthly retainers may be cancelled with the notice period stated in your agreement; you'll be billed for work completed up to the cancellation date</Bullet>
        </ul>
      </Section>

      <Section heading="3. How to request a refund">
        <p>
          Email <a href="mailto:hello@norexmedia.com">hello@norexmedia.com</a> with your order or
          invoice reference, the product or service purchased, and the reason for your request.
          We aim to respond within 3 business days.
        </p>
      </Section>

      <Section heading="4. Approved refunds">
        <p>
          Approved refunds are returned to your original payment method within 7&ndash;14 business
          days, depending on your bank or payment provider&rsquo;s processing times. Where a full
          refund isn&rsquo;t applicable, we may offer a partial refund, credit toward another
          Norex product, or an extended access window instead.
        </p>
      </Section>

      <Section heading="5. Chargebacks">
        <p>
          We ask that you contact us directly before initiating a chargeback with your bank or
          card provider, so we have a fair opportunity to resolve the issue.
        </p>
      </Section>

      <Section heading="6. Questions">
        <p>
          For anything not covered here, reach out via{" "}
          <a href="mailto:hello@norexmedia.com">hello@norexmedia.com</a> or our{" "}
          <Link href="/contact">contact page</Link>, and we&rsquo;ll work it out with you directly.
        </p>
      </Section>
    </LegalDoc>
  );
}
