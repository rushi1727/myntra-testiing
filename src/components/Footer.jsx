import { Link } from 'react-router-dom'
import { AppleIcon, BrandLogo, PlayStoreIcon, SocialIcon } from './Icons'
import {
  APP_LINKS,
  FOOTER_COLUMNS,
  LEGAL,
  POPULAR_SEARCHES,
  SOCIAL_LINKS,
} from '../data/site'

function FooterLink({ link }) {
  if (link.external) {
    return (
      <a href={link.to} target="_blank" rel="noopener noreferrer">
        {link.label}
      </a>
    )
  }
  return <Link to={link.to}>{link.label}</Link>
}

export default function Footer() {
  return (
    <footer className="ftr" id="footer">
      <div className="container">
        <div className="ftr-grid">
          {FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="ftr-col">
              <h4>{col.title}</h4>
              {col.links.map((link) => (
                <FooterLink key={link.label} link={link} />
              ))}
            </div>
          ))}

          <div className="ftr-col">
            <h4>Experience Myntra App on Mobile</h4>
            <div className="store-badges">
              {APP_LINKS.map((app) => (
                <a
                  key={app.label}
                  className="store-badge"
                  href={app.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="sb-ic">
                    {app.label === 'Google Play' ? <PlayStoreIcon size={22} /> : <AppleIcon size={22} />}
                  </span>
                  <span className="sb-txt">
                    <span>{app.kicker}</span>
                    <strong>{app.label}</strong>
                  </span>
                </a>
              ))}
            </div>

            <h4>Keep in touch</h4>
            <div className="ftr-socials">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  title={social.label}
                >
                  <SocialIcon name={social.icon} size={15} />
                </a>
              ))}
            </div>

            <p className="ftr-note">
              <strong>100% ORIGINAL</strong> guarantee for all products at myntra.com
            </p>
            <p className="ftr-note">
              <strong>Return within 14 days</strong> of receiving your order
            </p>
          </div>
        </div>

        <div className="ftr-popular">
          <h4>Popular searches</h4>
          <p>
            {POPULAR_SEARCHES.map((item, i) => (
              <span key={item}>
                <Link to={`/products?q=${encodeURIComponent(item)}`}>{item}</Link>
                {i < POPULAR_SEARCHES.length - 1 && <span className="pipe">|</span>}
              </span>
            ))}
          </p>
        </div>

        <div className="ftr-legal">
          <p>
            In case of any concern,{' '}
            <Link to="/info/contact-us">Contact Us</Link>
          </p>
          <p>
            {LEGAL.copyright} ·{' '}
            <a href={LEGAL.companyHref} target="_blank" rel="noopener noreferrer">
              {LEGAL.company}
            </a>
          </p>
          <div className="reg">
            <strong>Registered Office Address</strong>
            {LEGAL.registeredOffice.map((line) => (
              <span key={line}>{line}</span>
            ))}
            <span>{LEGAL.cin}</span>
            <span>
              Telephone: <a href={LEGAL.phoneHref}>{LEGAL.phone}</a>
            </span>
          </div>
        </div>

        <div className="ftr-seo">
          <div className="row gap-8" style={{ gap: 8, marginBottom: 10 }}>
            <BrandLogo className="ftr-logo" style={{ width: 30, height: 22 }} />
            <strong style={{ fontSize: 13 }}>Myntra</strong>
          </div>
          <h4>Online shopping made easy at Myntra</h4>
          <p>
            If you would like to experience the best of online shopping for men, women and kids in
            India, you are at the right place. Myntra is the ultimate destination for fashion and
            lifestyle, being host to a wide array of merchandise including clothing, footwear,
            accessories, jewellery, personal care products and more. It is time to redefine your
            style statement with our treasure-trove of trendy items.
          </p>
        </div>
      </div>
    </footer>
  )
}
