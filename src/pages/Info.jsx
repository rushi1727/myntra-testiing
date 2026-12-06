import { Link, useParams } from 'react-router-dom'
import { INFO_PAGES } from '../data/site'
import { ChevronRight } from '../components/Icons'

export default function Info() {
  const { slug } = useParams()
  const page = INFO_PAGES[slug]

  if (!page) {
    return (
      <div className="container">
        <div className="empty-state">
          <h3>Page not found</h3>
          <p>The page you are looking for has moved or no longer exists.</p>
          <Link className="btn btn-primary" to="/">
            Back to home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="container info-page">
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link to="/">Home</Link>
        <span>/</span>
        <span>{page.title}</span>
      </nav>

      <header className="info-head">
        <span className="kicker">{page.kicker}</span>
        <h1>{page.title}</h1>
        <p>{page.intro}</p>
      </header>

      <div className="info-body">
        <div className="info-blocks">
          {page.blocks.map((block, i) => (
            <section key={block.h || i}>
              {block.h && <h2>{block.h}</h2>}
              {block.p?.map((text) => (
                <p key={text}>{text}</p>
              ))}
              {block.list && (
                <ul>
                  {block.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
              {block.links && (
                <div className="info-links">
                  {block.links.map((link) => (
                    <Link key={link.label} to={link.to}>
                      {link.label} <ChevronRight size={13} />
                    </Link>
                  ))}
                </div>
              )}
            </section>
          ))}
        </div>

        <aside className="info-side">
          <h4>Need help?</h4>
          <p>Our customer care team is available from 9 am to 9 pm, all days.</p>
          <Link className="btn btn-outline btn-sm" to="/info/contact-us">
            Contact us
          </Link>

          <h4>Quick links</h4>
          <Link to="/orders">Track your order</Link>
          <Link to="/info/faq">FAQ</Link>
          <Link to="/info/shipping">Shipping</Link>
          <Link to="/info/cancellation">Returns &amp; cancellation</Link>
          <Link to="/info/site-map">Site map</Link>

          <p className="info-demo">
            This storefront is an independent React demo build. It is not operated by, or affiliated
            with, Myntra.
          </p>
        </aside>
      </div>
    </div>
  )
}
