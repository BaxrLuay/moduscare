import PageHero from '@/components/PageHero'
import Icon from '@/components/Icon'
import ReferralForm from './ReferralForm'
import { MC, TEL_HREF, REFERRAL_MAIL_HREF } from '@/data/contact'

export const metadata = {
  title: 'Make a Referral – Modus Care',
  description: 'Refer yourself, a family member or a client to Modus Care for NDIS support in Victoria. Four short steps, and we reply within 2 business days.',
}

const NEXT = [
  { title: 'We read it',   body: 'A real person reviews every referral.' },
  { title: 'We call',      body: 'You hear from us within 2 business days.' },
  { title: 'We meet',      body: 'A free chat about goals, supports and the plan.' },
]

export default function ReferralPage() {
  return (
    <>
      <PageHero
        crumb="Make a referral"
        title="Make a referral"
        lede="For yourself, someone in your family, or someone you work with. Four short steps, and you can go back and change anything before you send it."
        tone="teal"
        image={{
          src: '/photos/service-behaviour.jpg',
          alt: 'A young man on a sofa talking with a man in glasses',
          width: 2400, height: 1600, position: '90% center',
        }}
      />

      <section id="form" className="band">
        <div className="wrap ref-layout">
          <ReferralForm />

          <aside className="ref-side" aria-labelledby="ref-next">
            <h2 id="ref-next">What happens next</h2>
            <ol className="plain-list">
              {NEXT.map((n, i) => (
                <li key={n.title}>
                  <span className="ref-side-num" aria-hidden="true">{i + 1}</span>
                  <span><strong>{n.title}</strong>{n.body}</span>
                </li>
              ))}
            </ol>
            <div className="ref-side-talk">
              <p>Rather talk it through?</p>
              <a href={TEL_HREF} className="text-link"><Icon name="phone" size={18} /> {MC.phone}</a>
              <a href={REFERRAL_MAIL_HREF} className="text-link"><Icon name="mail" size={18} /> {MC.referralEmail}</a>
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
