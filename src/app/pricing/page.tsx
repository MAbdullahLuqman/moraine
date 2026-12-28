import type { Metadata } from 'next'
import Link from 'next/link'
import { Check } from 'lucide-react'
import { Breadcrumbs } from '@/components/seo/breadcrumbs'
import { pageMetadata } from '@/lib/seo/metadata'
import { site, storeUrl } from '@/config/site'

export const metadata: Metadata = pageMetadata(
  'Moraine pricing | Free, Pro, Teams and Enterprise',
  'Start with Moraine for free. Explore upcoming Pro, Teams and Enterprise plans and founding Pro pricing.',
  '/pricing',
  false,
)

const plans = [
  {
    name: 'Free',
    price: '$0',
    unit: '',
    status: 'Live now',
    active: true,
    features: [
      'All 25 assistants',
      'Drag it, say it, or type it',
      'Supported files and pictures move with the chat',
      'Unlimited Brief',
      'Full transfers: unlimited today, 10 a month once paid plans open',
      'No account, no card',
    ],
    action: 'Add to Chrome',
    href: storeUrl,
  },
  {
    name: 'Pro',
    price: '$9',
    unit: 'a month',
    status: 'Opening soon',
    active: false,
    features: [
      'Unlimited full transfers',
      'For people who switch assistants every day',
      'One key works in up to 5 of your browsers',
      'Founding Pro: $49 a year for the first 1,000 subscribers, price locked while you stay',
    ],
    action: 'Join the waitlist',
    href: `mailto:${site.contactEmail}?subject=Moraine%20Pro%20waitlist`,
  },
  {
    name: 'Teams',
    price: '$15',
    unit: 'a seat a month',
    status: 'Opening soon',
    active: false,
    features: [
      'Pro for every member',
      '3 to 100 seats, bought by card with no sales call',
      'Each member gets their own key; invite and remove people yourself',
      'One invoice; change seats yourself',
      'IT can lock Moraine’s settings with Chrome Enterprise policy',
    ],
    action: 'Price your team',
    href: `mailto:${site.contactEmail}?subject=Moraine%20Teams%20pricing`,
  },
  {
    name: 'Enterprise',
    price: '$25',
    unit: 'a seat a month, billed yearly',
    status: 'Opening soon',
    active: false,
    features: [
      'Any number of seats, $10,000 a year minimum',
      'Price it yourself, then pay by card or invoice',
      'IT locks rules on every browser (Chrome Enterprise policy)',
      'Data agreement and priority support',
      '10% off from 250 seats, 20% off from 1,000',
    ],
    action: 'Build a quote',
    href: `mailto:${site.contactEmail}?subject=Moraine%20Enterprise%20quote`,
  },
]

export default function Page() {
  return (
    <>
      <section className="interior-hero pricing-hero">
        <div className="container-page">
          <Breadcrumbs items={[{ name: 'Pricing', path: '/pricing' }]} />
          <p className="eyebrow">Your context. Your choice.</p>
          <h1 className="section-title mt-5">
            Start free.
            <br />
            <em>Go further when you’re ready.</em>
          </h1>
          <p className="body-lg mt-7 max-w-2xl">
            Carry your work to the next assistant. Free access is live now; paid
            plans are opening soon.
          </p>
        </div>
      </section>
      <section
        className="pricing-section container-page"
        aria-label="Moraine plans"
      >
        <div className="pricing-plan-grid">
          {plans.map((plan) => (
            <article
              className={`pricing-plan ${plan.name === 'Pro' ? 'pricing-plan-featured' : ''}`}
              key={plan.name}
            >
              <span
                className={`pricing-availability ${plan.active ? 'is-live' : ''}`}
              >
                {plan.status}
              </span>
              <h2>{plan.name}</h2>
              <div className="pricing-amount">
                <strong>{plan.price}</strong>
                {plan.unit && <span>{plan.unit}</span>}
              </div>
              <ul>
                {plan.features.map((feature) => (
                  <li key={feature}>
                    <Check size={21} aria-hidden="true" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              <Link
                className={`button ${plan.name === 'Free' || plan.name === 'Pro' ? 'button-primary' : 'button-outline'}`}
                href={plan.href}
              >
                {plan.action}
              </Link>
            </article>
          ))}
        </div>
        <p className="pricing-note">
          Prices in US dollars; tax is added at checkout where it applies.
          Schools and nonprofits get 30% off Teams and Enterprise.
        </p>
        <p className="pricing-note">
          Paid plans are opening soon. Waitlist and quote buttons open an email
          to Moraine; this website does not take payment. Attachment and
          formatting support varies by assistant.
        </p>
        <div className="pricing-next">
          <div>
            <p className="eyebrow">Before your next handoff</p>
            <h2>
              Choose the context.
              <br />
              <em>Review the draft.</em>
            </h2>
          </div>
          <p>
            Check the draft and any files in the destination assistant before
            you press Send. Some files may need manual reattachment.
            <Link href="/help">Visit the help centre →</Link>
          </p>
        </div>
      </section>
    </>
  )
}
