import Link from 'next/link'

export default function NotFound() {
  return (
    <section className="interior-hero min-h-[70vh]">
      <div className="container-page">
        <p className="eyebrow">404 / Page not found</p>
        <h1 className="section-title mt-5">This route goes nowhere.</h1>
        <p className="body-lg mt-6">
          The page may have moved or may not be published yet.
        </p>
        <Link className="button button-primary mt-8" href="/">
          Back to Moraine
        </Link>
      </div>
    </section>
  )
}
