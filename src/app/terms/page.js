import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export const metadata = {
  title: 'Terms of Service – Modus Care',
  description: 'The terms that govern your use of the Modus Care website and how they relate to our NDIS service agreements, under Victorian and Australian law.',
}

export default function TermsPage() {
  return (
    <LegalPage
      title="Terms of Service"
      intro="These terms govern your use of this website. They are written to be read, not buried: if anything is unclear, call us and we will explain it in plain language."
      updated="27 December 2026"
    >
      <h2>1. Who these terms cover</h2>
      <p>
        This website is operated by Modus Care (ABN 15 696 570 733) of 16 Mombassa Drive, Wollert VIC
        3750. By using the site you agree to these terms. If you do not agree, please do not use the
        site; you can always contact us by phone instead on <a href="tel:0450955102">0450 955 102</a>.
      </p>

      <h2>2. These terms are not your service agreement</h2>
      <p>
        The disability supports we deliver are governed by an individual <strong>service agreement</strong>{' '}
        made between you (or your nominee) and Modus Care before supports begin, consistent with the
        National Disability Insurance Scheme Act 2013 (Cth) and the NDIS Code of Conduct. If there is
        any inconsistency between these website terms and your service agreement, the service agreement
        prevails for your supports.
      </p>

      <h2>3. Information, not advice</h2>
      <p>
        Content on this site, including NDIS explanations, pricing tables, and the budget calculator, is
        general information only. It is not financial, legal, medical, or NDIS planning advice, and
        estimates from the calculator are indicative only. Your actual funding and entitlements depend
        on your NDIS plan and the current NDIS Pricing Arrangements and Price Limits. Always confirm
        details with us, your planner, or the NDIA before making decisions.
      </p>

      <h2>4. Acceptable use</h2>
      <p>When using this site you must not:</p>
      <ul>
        <li>submit false, misleading, or unlawful information through our forms;</li>
        <li>submit another person's personal information without their authority;</li>
        <li>attempt to interfere with the site's security or operation, or access data not intended for you;</li>
        <li>use the site to harass, defame, or harm any person.</li>
      </ul>

      <h2>5. Intellectual property</h2>
      <p>
        The content of this site, including text, design, graphics, and the Modus Care name and logo,
        is owned by or licensed to Modus Care and protected under the Copyright Act 1968 (Cth) and
        trade mark law. You may view, download, and print content for personal, non-commercial use.
        Any other use requires our written permission.
      </p>

      <h2>6. Your consumer rights are protected</h2>
      <p>
        Our services come with guarantees that cannot be excluded under the{' '}
        <strong>Australian Consumer Law</strong> (Schedule 2 of the Competition and Consumer Act 2010
        (Cth)), including that services are provided with due care and skill, are fit for purpose, and
        are supplied within a reasonable time. Nothing in these terms excludes, restricts, or modifies
        any consumer guarantee, right, or remedy that cannot lawfully be excluded.
      </p>

      <h2>7. Liability</h2>
      <p>
        To the extent permitted by law, and subject to section 6 above, we are not liable for loss
        arising from your use of, or inability to use, this website, including loss caused by events
        beyond our reasonable control (such as outages or third-party interference). Where liability
        cannot be excluded but can be limited, our liability is limited to resupplying the relevant
        services or paying the cost of resupply.
      </p>

      <h2>8. Third-party links</h2>
      <p>
        The site may link to external websites such as ndis.gov.au or ndiscommission.gov.au. These are
        provided for convenience; we do not control and are not responsible for their content or
        privacy practices.
      </p>

      <h2>9. Privacy</h2>
      <p>
        Personal information submitted through this site is handled in accordance with our{' '}
        <Link href="/privacy">Privacy Policy</Link>, which forms part of these terms.
      </p>

      <h2>10. Feedback and complaints</h2>
      <p>
        You can give feedback or make a complaint at any time through our{' '}
        <Link href="/contact#feedback">feedback and complaints forms</Link>, by phone, or directly to
        the NDIS Quality and Safeguards Commission on 1800 035 544. Making a complaint will never
        affect the quality of support you receive from us.
      </p>

      <h2>11. Changes to these terms</h2>
      <p>
        We may update these terms from time to time. Changes take effect when published on this page,
        with the "last updated" date revised. Material changes that affect existing service agreements
        will be communicated directly and handled under the notice provisions of those agreements.
      </p>

      <h2>12. Governing law</h2>
      <p>
        These terms are governed by the laws of <strong>Victoria, Australia</strong>. You and we submit
        to the non-exclusive jurisdiction of the courts of Victoria, including the courts sitting in
        Melbourne, and courts entitled to hear appeals from them.
      </p>

      <h2>13. Contact</h2>
      <p>
        Modus Care, 16 Mombassa Drive, Wollert VIC 3750 · <a href="tel:0450955102">0450 955 102</a> ·{' '}
        <a href="mailto:info@moduscare.com.au">info@moduscare.com.au</a>
      </p>
    </LegalPage>
  )
}
