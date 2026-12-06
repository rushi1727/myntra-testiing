import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { useStore, money, discountOf } from '../store/StoreContext'
import ProductCard from '../components/ProductCard'

import { PROMO_STRIP } from '../data/site'
import {
  ArrowRight,
  CheckIcon,
  ChevronLeft,
  ChevronRight,
  RefreshIcon,
  ShieldIcon,
  TruckIcon,
} from '../components/Icons'

function useCountdown() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 1000)
    return () => clearInterval(t)
  }, [])
  const end = new Date(now)
  end.setHours(24, 0, 0, 0)
  const diff = Math.max(0, end - now)
  const h = Math.floor(diff / 3600000)
  const m = Math.floor((diff % 3600000) / 60000)
  const s = Math.floor((diff % 60000) / 1000)
  return [h, m, s].map((v) => String(v).padStart(2, '0'))
}

export default function Home() {
  const { products, heroSlides, categoryTiles } = useStore()
  const [slide, setSlide] = useState(0)
  const [h, m, s] = useCountdown()

  const slides = heroSlides
  const activeIndex = slides.length ? slide % slides.length : 0

  useEffect(() => {
    if (slides.length < 2) return
    const t = setInterval(() => setSlide((i) => (i + 1) % slides.length), 6000)
    return () => clearInterval(t)
  }, [slides.length])

  const deals = [...products]
    .sort((a, b) => discountOf(b.mrp, b.price) - discountOf(a.mrp, a.price))
    .slice(0, 5)
  const women = products.filter((p) => p.category === 'Women').slice(0, 5)
  const men = products.filter((p) => p.category === 'Men').slice(0, 5)
  const fresh = products.slice(0, 10)
  const brands = [
    ...products.reduce((map, p) => map.set(p.brand, (map.get(p.brand) || 0) + 1), new Map()),
  ]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 12)
    .map(([brand]) => brand)

  return (
    <>
      <Link to={PROMO_STRIP.to} className="offer-strip" aria-label={PROMO_STRIP.headline}>
        <div className="container os-inner">
          <span className="os-head">
            Flat <b>₹300</b> Off
          </span>
          <span className="os-code">
            <em>Use code:</em>
            <strong>{PROMO_STRIP.code}</strong>
          </span>
          <span className="os-note">{PROMO_STRIP.note}</span>
          <span className="os-pct" aria-hidden="true">
            %
          </span>
        </div>
      </Link>

      {slides.length > 0 && (
        <>
          <section className="hero" aria-label="Featured offers">
            {slides.map((item, i) => (
              <div
                key={item.id}
                className={`hero-slide ${i === activeIndex ? 'on' : ''}`}
                aria-hidden={i !== activeIndex}
              >
                <Link to={item.to} className="hero-media" tabIndex={i === activeIndex ? 0 : -1}>
                  <img src={item.image} alt="" />
                </Link>
                <div className="hero-panel">
                  <span className="hp-eyebrow">{item.eyebrow}</span>
                  <span className="hp-brand">{item.brand}</span>
                  <span className="hp-offer">{item.title}</span>
                  <span className="hp-rule" />
                  <p className="hp-sub">{item.sub}</p>
                  <Link className="hp-cta" to={item.to}>
                    {item.cta} <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            ))}
            <button
              className="hero-arrow prev"
              aria-label="Previous offer"
              onClick={() => setSlide((i) => (i - 1 + slides.length) % slides.length)}
            >
              <ChevronLeft />
            </button>
            <button
              className="hero-arrow next"
              aria-label="Next offer"
              onClick={() => setSlide((i) => (i + 1) % slides.length)}
            >
              <ChevronRight />
            </button>
          </section>
          <div className="hero-dots">
            {slides.map((item, i) => (
              <button
                key={item.id}
                className={i === activeIndex ? 'on' : ''}
                onClick={() => setSlide(i)}
                aria-label={`Go to offer ${i + 1}`}
                aria-current={i === activeIndex}
              />
            ))}
          </div>
        </>
      )}

      <div className="container">
        <div className="cats-head">
          <h2>Shop by category</h2>
          <Link className="view-all" to="/products">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        <section className="cats" aria-label="Shop by category">
          {categoryTiles.map((c) => (
            <Link
              key={c.name}
              to={`/products?category=${encodeURIComponent(c.name)}`}
              className="cat-circle"
            >
              <span className="cc-img">
                {c.image && <img src={c.image} alt="" loading="lazy" />}
              </span>
              <span>{c.name}</span>
              <em>{c.count} styles</em>
            </Link>
          ))}
        </section>

        <section className="deal-panel" style={{ marginTop: 26 }}>
          <div className="deal-head">
            <div>
              <h2>Deal of the day</h2>
              <div className="sub">Biggest markdowns, picked for you — today only</div>
            </div>
            <div className="deal-timer">
              <span>Ends in</span>
              <span className="t-box">{h}</span>
              <span>:</span>
              <span className="t-box">{m}</span>
              <span>:</span>
              <span className="t-box">{s}</span>
            </div>
          </div>
          <div className="grid-products">
            {deals.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>

        <div className="section-head">
          <div>
            <h2>Trending in women</h2>
            <div className="sub">Dresses, ethnic sets and everyday denim</div>
          </div>
          <Link className="view-all" to="/products?category=Women">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid-products">
          {women.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="section-head" style={{ marginBottom: 12 }}>
          <h2 style={{ fontSize: 20 }}>Top brands</h2>
          <Link className="view-all" to="/products">
            Shop all <ChevronRight size={14} />
          </Link>
        </div>
        <div className="brand-strip">
          {brands.map((b) => (
            <Link key={b} className="brand-pill" to={`/products?brand=${encodeURIComponent(b)}`}>
              {b}
            </Link>
          ))}
        </div>

        <section className="promo-band">
          <Link to="/products?category=Men" className="promo-card">
            <img src="/images/h-02.jpg" alt="" loading="lazy" />
            <div className="pc-copy">
              <h3>Men’s casual edit</h3>
              <p>Everyday shirts, denims and sneakers starting at ₹599</p>
              <span className="btn btn-outline btn-sm">Shop men</span>
            </div>
          </Link>
          <Link to="/products?category=Beauty" className="promo-card">
            <img src="/images/h-03.jpg" alt="" loading="lazy" />
            <div className="pc-copy">
              <h3>Beauty bonanza</h3>
              <p>Lips, fragrance and skincare up to 60% off</p>
              <span className="btn btn-outline btn-sm">Shop beauty</span>
            </div>
          </Link>
        </section>

        <div className="section-head">
          <div>
            <h2>Trending in men</h2>
            <div className="sub">Polos, jeans and running gear</div>
          </div>
          <Link className="view-all" to="/products?category=Men">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid-products">
          {men.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <div className="section-head">
          <div>
            <h2>Just for you</h2>
            <div className="sub">Handpicked from the newest arrivals</div>
          </div>
          <Link className="view-all" to="/products?sort=new">
            View all <ChevronRight size={14} />
          </Link>
        </div>
        <div className="grid-products">
          {fresh.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>

        <section className="perks">
          <div className="perk">
            <span className="pi">
              <ShieldIcon size={19} />
            </span>
            <div>
              <strong>100% Original</strong>
              <span>Guarantee for all products</span>
            </div>
          </div>
          <div className="perk">
            <span className="pi">
              <RefreshIcon size={19} />
            </span>
            <div>
              <strong>Easy 14-day returns</strong>
              <span>No questions asked</span>
            </div>
          </div>
          <div className="perk">
            <span className="pi">
              <TruckIcon size={19} />
            </span>
            <div>
              <strong>Free delivery</strong>
              <span>On orders above ₹999</span>
            </div>
          </div>
          <div className="perk">
            <span className="pi">
              <CheckIcon size={19} />
            </span>
            <div>
              <strong>Secure payments</strong>
              <span>UPI, cards, COD &amp; more</span>
            </div>
          </div>
        </section>
      </div>

      <div className="container" style={{ paddingBottom: 10 }}>
        <p className="muted" style={{ fontSize: 12 }}>
          Prices shown are inclusive of all taxes. Products in this demo catalogue are managed from
          the admin panel.
        </p>
      </div>
    </>
  )
}
