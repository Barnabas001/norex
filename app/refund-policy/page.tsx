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
      intro="At Norex Media, we're committed to delivering work our clients can prove — across Norex Agency & Media, Norex Tech & AI, and Norex Academy. We want you satisfied with what you receive. If something falls short, contact us at support@norexmedia.com and our team will work to resolve it."
    >
      <Section heading="Our commitment">
        <p>
          If we&rsquo;re unable to deliver a Service you&rsquo;ve paid for, or you cancel an
          unstarted engagement within the window below, we&rsquo;ll refund the Norex fees you
          paid. Third-party pass-through costs already incurred on your behalf — ad spend,
          licensing fees, tools purchased for your campaign — are not refundable, since they&rsquo;ve
          already been paid out to those third parties.
        </p>
      </Section>

      <Section heading="1. Norex Academy — courses &amp; digital products">
        <p>
          Because course access and digital downloads are delivered instantly, all sales are
          generally final. We do, however, offer refunds in the following cases:
        </p>
        <ul>
          <Bullet>You request a refund within 5 days of purchase and have accessed less than 20% of the course content</Bullet>
          <Bullet>A course or digital product is materially different from how it was described at checkout</Bullet>
          <Bullet>A technical fault on our end prevents you from accessing content you paid for, and we're unable to resolve it within a reasonable time</Bullet>
        </ul>
        <p>
          Refund requests outside these cases are reviewed individually and granted at our
          discretion. Mentorship spots and cohort-based programs may carry different cancellation
          windows, which will be stated at the point of purchase.
        </p>
      </Section>

      <Section heading="2. Agency, Tech &amp; AI services">
        <p>
          Retainers, campaigns, and project-based work are governed primarily by the Client
          Agreement signed for that engagement. As a general rule:
        </p>
        <ul>
          <Bullet>Request made before any work has begun: you&rsquo;re eligible for a full refund of Norex fees paid.</Bullet>
          <Bullet>Request made after strategy or planning work has started, but before campaign launch or first deliverable: you may be eligible for a partial refund of 50% of the Norex fees paid, reflecting work already committed.</Bullet>
          <Bullet>Where we&rsquo;re not able to deliver your chosen Service at all, you&rsquo;re eligible for a complete (100%) refund of Norex fees.</Bullet>
          <Bullet>Ad spend, third-party licensing fees, and other pass-through costs already incurred on your behalf are non-refundable.</Bullet>
          <Bullet>Monthly retainers may be cancelled with the notice period stated in your Client Agreement; you'll be billed for work completed up to the cancellation date.</Bullet>
        </ul>
        <p>
          For refunds relating to delays caused by incomplete information you owe us (briefs,
          brand assets, approvals), see clause 5 of our{" "}
          <Link href="/terms">Terms of Service</Link> for additional conditions.
        </p>
      </Section>

      <Section heading="3. How to request a refund">
        <p>
          Email <a href="mailto:support@norexmedia.com">support@norexmedia.com</a> with your order or
          invoice reference, the product or service purchased, and the reason for your request. We
          aim to respond within 3 business days.
        </p>
      </Section>

      <Section heading="4. Refund processing timeline">
        <p>
          Approved refunds are returned to your original payment method within 7&ndash;14 business
          days, depending on your bank or payment provider&rsquo;s processing times. Where a full
          refund isn&rsquo;t applicable, we may offer a partial refund, credit toward another Norex
          product, or an extended access window instead.
        </p>
      </Section>

      <Section heading="5. Non-refundable services">
        <p>
          Once ad spend has been committed, licensing has been purchased on your behalf, or a
          course/digital product has been fully delivered and consumed beyond the window in clause
          1, those fees are non-refundable. This policy is subject to the terms and conditions of
          our <Link href="/terms">Terms of Service</Link>.
        </p>
      </Section>

      <Section heading="6. Chargebacks">
        <p>
          We ask that you contact us directly before initiating a chargeback with your bank or card
          provider, so we have a fair opportunity to resolve the issue.
        </p>
      </Section>

      <Section heading="7. Questions">
        <p>
          For anything not covered here, reach out via{" "}
          <a href="mailto:support@norexmedia.com">support@norexmedia.com</a> or our{" "}
          <Link href="/contact">contact page</Link>, and we&rsquo;ll work it out with you directly.
        </p>
      </Section>
    </LegalDoc>
  );
}
