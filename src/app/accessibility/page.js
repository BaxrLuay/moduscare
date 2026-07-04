import Link from 'next/link'
import LegalPage from '@/components/LegalPage'

export const metadata = {
  title: 'Accessibility – Modus Care',
  description: 'Our accessibility commitment: WCAG standards, inclusive features of this website, alternative formats, and how to tell us when something is not working for you.',
}

export default function AccessibilityPage() {
  return (
    <LegalPage
      title="Accessibility"
      intro="Accessibility is our whole reason for existing, so this page is a commitment, not a disclaimer. If any part of this website or our services does not work for you, we want to know, and we will fix it or find you another way in."
      updated="4 July 2026"
    >
      <h2>1. Our commitment</h2>
      <p>
        Modus Care is committed to providing a website and services that are accessible to the widest
        possible audience, regardless of disability, technology, or ability. This commitment reflects
        our obligations and values under:
      </p>
      <ul>
        <li>the <strong>Disability Discrimination Act 1992 (Cth)</strong>;</li>
        <li>the <strong>Equal Opportunity Act 2010 (Vic)</strong>;</li>
        <li>the <strong>NDIS Practice Standards</strong> and <strong>NDIS Code of Conduct</strong>;</li>
        <li>the <strong>Web Content Accessibility Guidelines (WCAG) 2.1</strong>.</li>
      </ul>

      <h2>2. The standard we build to</h2>
      <p>
        This website is built to meet <strong>WCAG 2.1 Level AA</strong>, and exceeds it where we can:
        all text colour combinations on this site are designed to meet the stricter{' '}
        <strong>Level AAA</strong> contrast ratios (7:1 for body text).
      </p>

      <h2>3. Accessibility features of this site</h2>
      <ul>
        <li><strong>Keyboard access</strong>: every menu, tab, accordion, form, and button can be reached and operated with a keyboard alone, with a clearly visible focus indicator.</li>
        <li><strong>Screen reader support</strong>: semantic headings and landmarks, labelled form fields, ARIA roles on interactive components, and text alternatives for meaningful images.</li>
        <li><strong>High contrast</strong>: AAA-level colour contrast throughout; information is never conveyed by colour alone.</li>
        <li><strong>Reduced motion</strong>: all animation is disabled automatically when your device's "reduce motion" setting is on.</li>
        <li><strong>Readable by design</strong>: plain language, generous text sizing that scales with your browser settings, and comfortable line lengths.</li>
        <li><strong>No time pressure</strong>: nothing on this site times out, auto-advances, or requires quick reactions.</li>
      </ul>

      <h2>4. Known limitations</h2>
      <p>
        We are honest about gaps while we work on them. Currently: an interactive map of our office is
        not yet available (the address is provided as text, and we will give you directions personally
        when you book a visit). If you find anything else, please tell us.
      </p>

      <h2>5. Alternative formats and ways to reach us</h2>
      <p>Everything on this website can be provided another way:</p>
      <ul>
        <li><strong>Phone</strong>: <a href="tel:0450995102">0450 995 102</a>, Monday to Friday, 9am to 5pm.</li>
        <li><strong>Email</strong>: <a href="mailto:info@moduscare.com.au">info@moduscare.com.au</a>.</li>
        <li><strong>National Relay Service</strong>: if you are d/Deaf or have a hearing or speech impairment, contact us through the NRS on 1300 555 727 (ask for 0450 995 102) or via relayservice.gov.au.</li>
        <li><strong>Interpreters</strong>: we can arrange interpreting through TIS National (131 450) at no cost to you, and we welcome Auslan users.</li>
        <li><strong>Documents</strong>: service agreements and key information can be provided in large print, Easy Read, or read aloud with you.</li>
      </ul>

      <h2>6. Tell us when something is not working</h2>
      <p>
        If you experience any barrier on this website or in our services, contact us using any method
        above, or through our <Link href="/contact#feedback">feedback form</Link>. We acknowledge
        accessibility feedback within 2 business days and treat barriers as defects to be fixed, not
        suggestions to be filed.
      </p>

      <h2>7. If we do not resolve it</h2>
      <p>
        You are entitled to escalate at any time:
      </p>
      <ul>
        <li><strong>Australian Human Rights Commission</strong> (disability discrimination complaints): 1300 656 419, humanrights.gov.au</li>
        <li><strong>Victorian Equal Opportunity and Human Rights Commission</strong>: 1300 292 153, humanrights.vic.gov.au</li>
        <li><strong>NDIS Quality and Safeguards Commission</strong>: 1800 035 544, ndiscommission.gov.au</li>
      </ul>

      <h2>8. Review</h2>
      <p>
        We review this statement, and re-test the website against WCAG 2.1, at least annually and after
        any significant redesign. This statement was last reviewed on 4 July 2026.
      </p>
    </LegalPage>
  )
}
