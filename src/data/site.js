/**
 * Storefront chrome copy: top navigation, footer columns, legal block and the
 * policy / help pages every footer link points at.
 */

export const NAV_ITEMS = [
  { label: 'Men', category: 'Men', to: '/products?category=Men', accent: '#ee5f73' },
  { label: 'Women', category: 'Women', to: '/products?category=Women', accent: '#fb56c1' },
  { label: 'Kids', category: 'Kids', to: '/products?category=Kids', accent: '#f26a10' },
  {
    label: 'Home',
    category: 'Home & Living',
    to: '/products?category=Home%20%26%20Living',
    accent: '#f2c210',
  },
  { label: 'Beauty', category: 'Beauty', to: '/products?category=Beauty', accent: '#0db7af' },
  { label: 'Genz', category: null, to: '/products?sort=discount', accent: '#ff905a' },
  { label: 'Studio', category: null, to: '/products?sort=new', accent: '#ff3f6c', isNew: true },
]

export const PROMO_STRIP = {
  headline: 'Flat ₹300 Off',
  code: 'MYNTRA300',
  note: 'On orders above ₹1499',
  to: '/products?sort=discount',
}

export const SOCIAL_LINKS = [
  { label: 'Facebook', href: 'https://www.facebook.com/myntra', icon: 'facebook' },
  { label: 'X (Twitter)', href: 'https://x.com/myntra', icon: 'x' },
  { label: 'Instagram', href: 'https://www.instagram.com/myntra', icon: 'instagram' },
  { label: 'YouTube', href: 'https://www.youtube.com/user/myntra', icon: 'youtube' },
]

export const APP_LINKS = [
  {
    label: 'Google Play',
    kicker: 'GET IT ON',
    href: 'https://play.google.com/store/apps/details?id=com.myntra.android',
  },
  {
    label: 'App Store',
    kicker: 'Download on the',
    href: 'https://apps.apple.com/in/app/myntra-fashion-shopping-app/id907394059',
  },
]

export const LEGAL = {
  copyright: '© 2026 www.myntra.com. All rights reserved.',
  company: 'A Flipkart company',
  companyHref: 'https://www.flipkart.com/',
  registeredOffice: [
    'Buildings Alyssa,',
    'Begonia and Clover situated in Embassy Tech Village,',
    'Outer Ring Road,',
    'Devarabeesanahalli Village,',
    'Varthur Hobli,',
    'Bengaluru – 560103, India',
  ],
  cin: 'CIN: U72300KA2007PTC041799',
  phone: '080-40011450',
  phoneHref: 'tel:+918040011450',
}

export const FOOTER_COLUMNS = [
  {
    title: 'Online Shopping',
    links: [
      { label: 'Men', to: '/products?category=Men' },
      { label: 'Women', to: '/products?category=Women' },
      { label: 'Kids', to: '/products?category=Kids' },
      { label: 'Home', to: '/products?category=Home%20%26%20Living' },
      { label: 'Beauty', to: '/products?category=Beauty' },
      { label: 'Genz', to: '/products?sort=discount' },
      { label: 'Gift Cards', to: '/info/gift-cards' },
      { label: 'Myntra Insider', to: '/info/myntra-insider' },
    ],
  },
  {
    title: 'Useful Links',
    links: [
      { label: 'Blog', to: '/info/blog' },
      { label: 'Careers', to: '/info/careers' },
      { label: 'Site Map', to: '/info/site-map' },
      { label: 'Corporate Information', to: '/info/corporate-information' },
      { label: 'Whitehat', to: '/info/whitehat' },
      { label: 'Cleartrip', to: 'https://www.cleartrip.com/', external: true },
      { label: 'Myntra Global', to: '/info/myntra-global' },
    ],
  },
  {
    title: 'Customer Policies',
    links: [
      { label: 'Contact Us', to: '/info/contact-us' },
      { label: 'FAQ', to: '/info/faq' },
      { label: 'T&C', to: '/info/terms-and-conditions' },
      { label: 'Terms Of Use', to: '/info/terms-of-use' },
      { label: 'Track Orders', to: '/orders' },
      { label: 'Shipping', to: '/info/shipping' },
      { label: 'Cancellation', to: '/info/cancellation' },
      { label: 'Privacy policy', to: '/info/privacy-policy' },
      { label: 'Grievance Redressal', to: '/info/grievance-redressal' },
      { label: 'FSSAI Food Safety Connect app', to: '/info/fssai-food-safety' },
      { label: 'Dark Pattern Self Audit Certification', to: '/info/dark-pattern-audit' },
    ],
  },
]

export const POPULAR_SEARCHES = [
  'Makeup',
  'Dresses For Girls',
  'T-Shirts',
  'Sandals',
  'Headphones',
  'Babydolls',
  'Blazers For Men',
  'Handbags',
  'Ladies Watches',
  'Bags',
  'Sport Shoes',
  'Reebok Shoes',
  'Puma Shoes',
  'Boxers',
  'Wallets',
  'Tops',
  'Earrings',
  'Fastrack Watches',
  'Kurtis',
  'Nike',
  'Smart Watches',
  'Titan Watches',
  'Designer Blouse',
  'Gowns',
  'Rings',
  'Cricket Shoes',
  'Forever 21',
  'Eye Makeup',
  'Photo Frames',
  'Punjabi Suits',
  'Bikini',
  'Lipstick',
  'Saree',
  'Watches',
  'Dresses',
  'Lehenga',
  'Nike Shoes',
  'Goggles',
  'Bras',
  'Suit',
  'Chinos',
  'Shoes',
  'Adidas Shoes',
  'Woodland Shoes',
  'Jewellery',
  'Designers Sarees',
]

const siteMapLinks = [
  {
    h: 'Shop by category',
    links: [
      { label: 'Women', to: '/products?category=Women' },
      { label: 'Men', to: '/products?category=Men' },
      { label: 'Kids', to: '/products?category=Kids' },
      { label: 'Home & Living', to: '/products?category=Home%20%26%20Living' },
      { label: 'Beauty', to: '/products?category=Beauty' },
      { label: 'New arrivals', to: '/products?sort=new' },
      { label: 'Biggest discounts', to: '/products?sort=discount' },
    ],
  },
  {
    h: 'Your account',
    links: [
      { label: 'Bag', to: '/bag' },
      { label: 'Wishlist', to: '/wishlist' },
      { label: 'Orders & tracking', to: '/orders' },
      { label: 'Admin panel', to: '/admin' },
    ],
  },
  {
    h: 'Help & policies',
    links: [
      { label: 'Contact Us', to: '/info/contact-us' },
      { label: 'FAQ', to: '/info/faq' },
      { label: 'Shipping', to: '/info/shipping' },
      { label: 'Cancellation & returns', to: '/info/cancellation' },
      { label: 'Terms & Conditions', to: '/info/terms-and-conditions' },
      { label: 'Privacy policy', to: '/info/privacy-policy' },
      { label: 'Grievance Redressal', to: '/info/grievance-redressal' },
    ],
  },
]

export const INFO_PAGES = {
  'contact-us': {
    title: 'Contact Us',
    kicker: 'We are here to help',
    intro:
      'Questions about an order, a return or a product? Reach the Myntra customer care team any day between 9:00 am and 9:00 pm.',
    blocks: [
      {
        h: 'Call us',
        p: ['Customer care: 080-40011450 (9:00 am – 9:00 pm, all days).'],
      },
      {
        h: 'Write to us',
        p: [
          'Email support@myntra.com with your order number in the subject line and we will respond within 24 working hours.',
          'For order-specific help you can also open Orders, select the order and use the help options on the order card.',
        ],
        links: [{ label: 'Go to my orders', to: '/orders' }],
      },
      {
        h: 'Registered office',
        p: [
          'Buildings Alyssa, Begonia and Clover situated in Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Varthur Hobli, Bengaluru – 560103, India.',
          'CIN: U72300KA2007PTC041799',
        ],
      },
    ],
  },
  faq: {
    title: 'Frequently Asked Questions',
    kicker: 'Quick answers',
    intro: 'Everything shoppers ask us most often, in one place.',
    blocks: [
      {
        h: 'How long does delivery take?',
        p: [
          'Orders are packed within 24 hours and delivered in 3–7 working days depending on your pincode. You can check the expected date on the product page before adding an item to the bag.',
        ],
      },
      {
        h: 'Is delivery free?',
        p: ['Delivery is free on all orders above ₹999. Below that a flat ₹79 delivery fee applies.'],
      },
      {
        h: 'Can I return or exchange an item?',
        p: [
          'Yes. Most items can be returned within 14 days of delivery. Beauty products, innerwear and gift cards are not returnable for hygiene and safety reasons.',
        ],
        links: [{ label: 'Read the return policy', to: '/info/cancellation' }],
      },
      {
        h: 'How do I use a coupon?',
        p: [
          'Add items to your bag, open the bag page and enter the coupon code in the coupon field. The discount is applied instantly if your order meets the minimum value.',
          'Try MYNTRA300 for ₹300 off orders above ₹1499.',
        ],
        links: [{ label: 'Go to bag', to: '/bag' }],
      },
      {
        h: 'How do I track my order?',
        p: ['Open Orders to see live status, from Placed through to Delivered.'],
        links: [{ label: 'Track my order', to: '/orders' }],
      },
    ],
  },
  'terms-and-conditions': {
    title: 'Terms & Conditions',
    kicker: 'The legal bit, in plain language',
    intro:
      'By browsing or shopping on this storefront you agree to the terms below. Please read them before placing an order.',
    blocks: [
      {
        h: 'Using the platform',
        p: [
          'You may browse the catalogue without an account. You agree not to misuse the site, attempt to disrupt it, or scrape content for commercial use.',
        ],
      },
      {
        h: 'Products and pricing',
        p: [
          'Prices are shown in Indian Rupees and are inclusive of applicable taxes. We try to keep product details accurate, but colours may vary slightly between screens.',
          'If an item is listed at an incorrect price we may cancel the order and refund any amount paid.',
        ],
      },
      {
        h: 'Orders',
        p: [
          'An order is confirmed once it appears in your Orders page. We may cancel an order if the item is out of stock, the address is not serviceable, or we suspect fraud.',
        ],
        links: [{ label: 'See your orders', to: '/orders' }],
      },
      {
        h: 'Intellectual property',
        p: [
          'All brand names, logos and product imagery belong to their respective owners. This storefront is an independent demonstration build and is not operated by Myntra.',
        ],
      },
    ],
  },
  'terms-of-use': {
    title: 'Terms Of Use',
    kicker: 'Website usage',
    intro:
      'These terms govern your access to and use of this website, its content and its services.',
    blocks: [
      {
        h: 'Your account',
        p: [
          'You are responsible for keeping your account details accurate and for any activity that happens under your login. The admin area is restricted to authorised store managers.',
        ],
      },
      {
        h: 'Acceptable use',
        p: [
          'Do not upload unlawful content, attempt to gain unauthorised access, or use automated tools to place orders or extract catalogue data.',
        ],
      },
      {
        h: 'Limitation of liability',
        p: [
          'The site is provided on an “as is” basis. To the extent permitted by law we are not liable for indirect or consequential losses arising from use of the site.',
        ],
      },
      {
        h: 'Changes',
        p: [
          'We may update these terms as the service evolves. Continued use of the site after an update means you accept the revised terms.',
        ],
      },
    ],
  },
  shipping: {
    title: 'Shipping',
    kicker: 'Delivery information',
    intro: 'How, when and where we deliver your Myntra orders.',
    blocks: [
      {
        h: 'Dispatch and delivery',
        p: [
          'In-stock items are dispatched within 24 hours. Standard delivery takes 3–7 working days; remote pincodes can take up to 10 working days.',
          'You will receive an order confirmation immediately and can follow every status change from the Orders page.',
        ],
      },
      {
        h: 'Shipping charges',
        p: ['Free delivery on orders above ₹999. A flat ₹79 fee applies to smaller orders.'],
      },
      {
        h: 'Serviceability',
        p: [
          'Use the “Check delivery” box on any product page to confirm serviceability and the expected delivery date for your pincode.',
        ],
      },
      {
        h: 'International orders',
        p: [
          'This storefront currently ships within India only. Myntra Global handles international shipping in select countries.',
        ],
        links: [{ label: 'About Myntra Global', to: '/info/myntra-global' }],
      },
    ],
  },
  cancellation: {
    title: 'Cancellation & Returns',
    kicker: 'Easy 14-day returns',
    intro:
      'Changed your mind? You can cancel an order before it ships, or return most items within 14 days of delivery.',
    blocks: [
      {
        h: 'Cancelling an order',
        p: [
          'Open Orders and choose the order you want to cancel. Cancellation is free and instant while the order is still in the Placed or Packed stage.',
        ],
        links: [{ label: 'Cancel an order', to: '/orders' }],
      },
      {
        h: 'Returning an item',
        p: [
          'Raise a return within 14 days of delivery with the item unworn, unwashed and with all tags attached. Refunds reach the original payment method in 5–7 working days.',
        ],
      },
      {
        h: 'Exchanges',
        p: [
          'Size exchanges are free for apparel and footwear, subject to stock availability. Place a fresh order for the new size and return the original item.',
        ],
      },
      {
        h: 'Non-returnable items',
        p: [
          'Beauty and personal care products, innerwear, and gift cards cannot be returned once opened or used.',
        ],
      },
    ],
  },
  'privacy-policy': {
    title: 'Privacy Policy',
    kicker: 'Your data, your choice',
    intro:
      'This policy explains what we collect when you shop, why we collect it and the control you have over it.',
    blocks: [
      {
        h: 'What we collect',
        p: [
          'Contact and delivery details you provide at checkout, order history, wishlist and bag contents, and basic device information used to keep the site secure.',
        ],
      },
      {
        h: 'How we use it',
        p: [
          'To process orders, provide customer support, personalise recommendations and prevent fraud. We do not sell your personal data.',
        ],
      },
      {
        h: 'Cookies and local storage',
        p: [
          'This demo storefront keeps your bag, wishlist and catalogue changes in your browser’s local storage so your session survives a page refresh. You can clear it at any time from your browser settings.',
        ],
      },
      {
        h: 'Your rights',
        p: [
          'You can request access to, correction of, or deletion of your personal data by writing to support@myntra.com.',
        ],
        links: [{ label: 'Contact us', to: '/info/contact-us' }],
      },
    ],
  },
  'grievance-redressal': {
    title: 'Grievance Redressal',
    kicker: 'Escalation',
    intro:
      'If a concern is not resolved by customer care, our grievance officer will review it and respond within the timelines below.',
    blocks: [
      {
        h: 'Grievance Officer',
        p: [
          'Grievance Officer — Myntra, Buildings Alyssa, Begonia and Clover, Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Varthur Hobli, Bengaluru – 560103, India.',
          'Email: grievance@myntra.com · Phone: 080-40011450',
        ],
      },
      {
        h: 'Response timelines',
        p: [
          'We acknowledge every complaint within 48 hours and aim to resolve it within 30 days of receipt.',
        ],
      },
      {
        h: 'What to include',
        p: [
          'Share your order number, a description of the issue and any photos that help us understand it. Never share your password or card details.',
        ],
      },
    ],
  },
  'fssai-food-safety': {
    title: 'FSSAI Food Safety Connect',
    kicker: 'Food safety',
    intro:
      'Myntra works with the FSSAI Food Safety Connect app so customers can verify food and personal care listings and report concerns.',
    blocks: [
      {
        h: 'Checking a product',
        p: [
          'Use the FSSAI Food Safety Connect app to scan or search a packaged food product and confirm its licence details before you buy.',
        ],
      },
      {
        h: 'Reporting a concern',
        p: [
          'If a delivered item looks tampered with or past its date, do not use it. Contact customer care with photographs and we will arrange a replacement or refund.',
        ],
        links: [{ label: 'Contact customer care', to: '/info/contact-us' }],
      },
    ],
  },
  'dark-pattern-audit': {
    title: 'Dark Pattern Self Audit Certification',
    kicker: 'Fair design',
    intro:
      'We design every journey to be clear and honest: no fake urgency, no hidden charges and no pre-selected add-ons.',
    blocks: [
      {
        h: 'Our commitments',
        list: [
          'Prices, delivery fees and discounts are shown before checkout.',
          'Coupons state their minimum order value up front.',
          'Removing an item from the bag never requires a maze of confirmations.',
          'Unsubscribing from updates takes a single step.',
        ],
      },
      {
        h: 'Audit summary',
        p: [
          'The storefront UI has been reviewed against the dark pattern guidelines published by the Department of Consumer Affairs. No deceptive design patterns were identified in the shopping, cart or checkout flows.',
        ],
      },
    ],
  },
  blog: {
    title: 'Myntra Blog',
    kicker: 'Fashion, decoded',
    intro:
      'Styling notes, trend reports and shopping guides from the Myntra editorial desk.',
    blocks: [
      {
        h: 'Trending now',
        list: [
          'Festive ethnic edits: how to mix heirloom jewellery with modern silhouettes.',
          'The five sneakers every wardrobe needs this season.',
          'Desk-to-dinner: building a capsule workwear wardrobe.',
          'Skincare layering, simplified by our beauty editors.',
        ],
      },
      {
        h: 'Shop the stories',
        p: [
          'Every story links straight to shoppable pieces so you can recreate the look in a few clicks.',
        ],
        links: [{ label: 'Browse new arrivals', to: '/products?sort=new' }],
      },
    ],
  },
  careers: {
    title: 'Careers at Myntra',
    kicker: 'Build with us',
    intro:
      'We are a team of designers, engineers, stylists and operators building India’s fashion destination.',
    blocks: [
      {
        h: 'Open areas',
        list: [
          'Frontend engineering — React, design systems, performance.',
          'Category management — apparel, beauty and home.',
          'Customer experience — support quality and operations.',
          'Photography and styling — studio production.',
        ],
      },
      {
        h: 'How to apply',
        p: [
          'Send your portfolio or résumé to careers@myntra.com with the role you are interested in. We review every application and reply within two weeks.',
        ],
      },
    ],
  },
  'site-map': {
    title: 'Site Map',
    kicker: 'Everything in one place',
    intro: 'A single index of the storefront, your account and our policies.',
    blocks: siteMapLinks,
  },
  'corporate-information': {
    title: 'Corporate Information',
    kicker: 'About the company',
    intro:
      'Myntra is India’s leading fashion and lifestyle e-commerce platform, part of the Flipkart group.',
    blocks: [
      {
        h: 'Registered office',
        p: [
          'Buildings Alyssa, Begonia and Clover situated in Embassy Tech Village, Outer Ring Road, Devarabeesanahalli Village, Varthur Hobli, Bengaluru – 560103, India.',
        ],
      },
      {
        h: 'Company details',
        p: ['CIN: U72300KA2007PTC041799', 'Telephone: 080-40011450'],
      },
      {
        h: 'Leadership',
        p: [
          'Myntra is led by a team across fashion, technology, supply chain and marketing, supported by the wider Flipkart group.',
        ],
      },
    ],
  },
  whitehat: {
    title: 'Whitehat',
    kicker: 'Responsible disclosure',
    intro:
      'Security researchers help keep our customers safe. If you believe you have found a vulnerability, tell us responsibly.',
    blocks: [
      {
        h: 'Reporting a vulnerability',
        p: [
          'Email security@myntra.com with a clear description, reproduction steps and any proof-of-concept. Please do not test against real customer accounts or data.',
        ],
      },
      {
        h: 'What happens next',
        p: [
          'We acknowledge reports within 3 working days, investigate and keep you updated. We publicly credit researchers who follow this policy.',
        ],
      },
      {
        h: 'Out of scope',
        p: [
          'Denial-of-service testing, social engineering, and automated scanning that degrades the service are not permitted.',
        ],
      },
    ],
  },
  'myntra-global': {
    title: 'Myntra Global',
    kicker: 'Shipping worldwide',
    intro:
      'Shop select Myntra styles from over 100 countries with international delivery and transparent duties.',
    blocks: [
      {
        h: 'How it works',
        p: [
          'Switch to the Global store, shop as usual and pay in your local currency at checkout. Duties and taxes are calculated up front, so there are no surprises on delivery.',
        ],
      },
      {
        h: 'Delivery and returns',
        p: [
          'International orders arrive in 7–15 working days. Returns are accepted within 14 days of delivery, with return shipping charged at actuals.',
        ],
      },
      {
        h: 'This storefront',
        p: ['This demo build ships within India only.'],
        links: [{ label: 'See shipping policy', to: '/info/shipping' }],
      },
    ],
  },
  'gift-cards': {
    title: 'Gift Cards',
    kicker: 'The gift that always fits',
    intro:
      'Let them choose exactly what they love with a Myntra gift card, delivered instantly by email.',
    blocks: [
      {
        h: 'Choose an amount',
        p: ['Gift cards are available from ₹500 to ₹10,000 and never expire.'],
      },
      {
        h: 'How to redeem',
        p: [
          'Enter the gift card code in the coupon field on the bag page. The balance is applied to your order total, and any remainder stays on the card for next time.',
        ],
        links: [{ label: 'Go to bag', to: '/bag' }],
      },
      {
        h: 'Good to know',
        p: [
          'Gift cards cannot be exchanged for cash, and cannot be used to buy another gift card.',
        ],
      },
    ],
  },
  'myntra-insider': {
    title: 'Myntra Insider',
    kicker: 'Loyalty programme',
    intro:
      'Earn Insider Points every time you shop and unlock early access, bonus coupons and styling perks.',
    blocks: [
      {
        h: 'How it works',
        p: [
          'Every eligible order earns Insider Points. Points accumulate across the year and move you through four tiers — Insider, Select, Elite and Icon.',
        ],
      },
      {
        h: 'Tier benefits',
        list: [
          'Insider — birthday coupons and members-only price drops.',
          'Select — free delivery on every order, no minimum.',
          'Elite — early access to sales and limited-edition launches.',
          'Icon — personal styling sessions and invite-only events.',
        ],
      },
      {
        h: 'Start earning',
        p: ['Your points balance appears on the Orders page after your first delivery.'],
        links: [{ label: 'View my orders', to: '/orders' }],
      },
    ],
  },
}

export const INFO_SLUGS = Object.keys(INFO_PAGES)
