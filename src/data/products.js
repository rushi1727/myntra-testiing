/**
 * Seed catalogue. The admin panel edits this data at runtime;
 * it is persisted in localStorage (see StoreContext).
 */

export const CATEGORY_TREE = {
  Women: ['Dresses', 'Ethnic Wear', 'Tops', 'Jeans', 'Bags', 'Footwear'],
  Men: ['T-Shirts', 'Shirts', 'Jeans', 'Footwear', 'Jackets', 'Watches'],
  Kids: ['T-Shirts', 'Dresses'],
  Beauty: ['Lips', 'Fragrance'],
  'Home & Living': ['Bedding', 'Dining'],
}

export const COLOR_SWATCHES = {
  Yellow: '#f4c430',
  Pink: '#ff3f6c',
  White: '#f2f2f2',
  Blue: '#2a5d9f',
  Black: '#1b1b1b',
  Navy: '#1f2a44',
  Olive: '#5b6236',
  Red: '#d63b3b',
  Gold: '#c6a664',
  Multicolor: 'linear-gradient(135deg,#ff3f6c,#f4c430,#2a5d9f)',
}

export const CLOTHING_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
export const SHOE_SIZES = ['6', '7', '8', '9', '10']
export const FREE_SIZE = ['Free Size']

const reviews = [
  { user: 'Aarav S.', rating: 5, title: 'Perfect fit, great quality', body: 'Fabric feels premium and the fit is exactly as shown. Worth the price.', date: '12 Nov 2026' },
  { user: 'Priya M.', rating: 4, title: 'Loved the colour', body: 'Colour is slightly deeper than the photo but I like this better. Stitching is neat.', date: '03 Nov 2026' },
  { user: 'Rahul K.', rating: 5, title: 'Value for money', body: 'Second order from this brand, never disappoints. Delivery was quick.', date: '28 Oct 2026' },
  { user: 'Sneha T.', rating: 3, title: 'Good, but runs large', body: 'Order one size down if you prefer a fitted look. Material is nice.', date: '19 Oct 2026' },
]

const p = (
  id,
  name,
  brand,
  category,
  subCategory,
  price,
  mrp,
  rating,
  ratingCount,
  color,
  sizes,
  image,
  extra = {}
) => ({
  id,
  name,
  brand,
  category,
  subCategory,
  price,
  mrp,
  rating,
  ratingCount,
  color,
  sizes,
  image,
  stock: 25,
  reviews,
  createdAt: Date.now(),
  ...extra,
})

export const SEED_PRODUCTS = [
  p('p-01', 'Floral Print Maxi Dress', 'Roadster', 'Women', 'Dresses', 1199, 2999, 4.2, 1243, 'Yellow', CLOTHING_SIZES, '/images/p-01.jpg', {
    description: 'Yellow floral print maxi dress with a square neck and flared hem. Lightweight rayon that drapes beautifully for brunch or a beach evening.',
    fabric: '100% Rayon',
  }),
  p('p-02', 'Embroidered Kurta with Palazzos', 'Libas', 'Women', 'Ethnic Wear', 1799, 4499, 4.4, 3821, 'Pink', CLOTHING_SIZES, '/images/p-02.jpg', {
    description: 'Pink thread-embroidered straight kurta paired with matching palazzos. A festive-ready set with a mandarin collar and side slits.',
    fabric: 'Cotton Blend',
  }),
  p('p-03', 'Cotton Regular Fit Top', 'H&M', 'Women', 'Tops', 899, 1499, 4.1, 876, 'White', CLOTHING_SIZES, '/images/p-03.jpg', {
    description: 'White cotton top with a relaxed regular fit, round neck and short sleeves. An everyday basic that layers easily.',
    fabric: '100% Cotton',
  }),
  p('p-04', '721 High Rise Slim Jeans', "Levi's", 'Women', 'Jeans', 2399, 3999, 4.3, 2109, 'Blue', CLOTHING_SIZES, '/images/p-04.jpg', {
    description: 'High-rise slim jeans in a medium indigo wash with stretch comfort and a clean, ankle-length finish.',
    fabric: '98% Cotton, 2% Elastane',
  }),
  p('p-05', 'Structured Sling Handbag', 'MANGO', 'Women', 'Bags', 2999, 4999, 4.5, 412, 'Black', FREE_SIZE, '/images/p-05.jpg', {
    description: 'Black structured sling bag with gold-tone hardware, a magnetic flap and an adjustable shoulder strap.',
    fabric: 'PU',
  }),
  p('p-06', 'Revolution 6 Running Shoes', 'Nike', 'Women', 'Footwear', 2299, 3299, 4.2, 1587, 'White', SHOE_SIZES, '/images/p-06.jpg', {
    description: 'Lightweight running shoes with a breathable mesh upper and a soft foam midsole for all-day cushioning.',
    fabric: 'Mesh',
  }),
  p('p-07', 'Men Navy Polo T-shirt', 'HRX by Hrithik Roshan', 'Men', 'T-Shirts', 599, 1199, 4.0, 2741, 'Navy', CLOTHING_SIZES, '/images/p-07.jpg', {
    description: 'Navy polo t-shirt in breathable pique cotton with a ribbed collar and a two-button placket.',
    fabric: '100% Cotton',
  }),
  p('p-08', 'Men White Casual Shirt', 'Peter England', 'Men', 'Shirts', 899, 1799, 4.1, 1683, 'White', CLOTHING_SIZES, '/images/p-08.jpg', {
    description: 'White casual shirt with a slim fit, spread collar and full sleeves. Wrinkle-resistant finish for easy wear.',
    fabric: 'Cotton Blend',
  }),
  p('p-09', 'Men Blue Slim Fit Jeans', 'WROGN', 'Men', 'Jeans', 1499, 2999, 4.0, 934, 'Blue', CLOTHING_SIZES, '/images/p-09.jpg', {
    description: 'Slim fit jeans in a dark indigo wash with a mid-rise waist and five-pocket styling.',
    fabric: '98% Cotton, 2% Spandex',
  }),
  p('p-10', 'Men Black Running Shoes', 'Puma', 'Men', 'Footwear', 2499, 4999, 4.4, 3211, 'Black', SHOE_SIZES, '/images/p-10.jpg', {
    description: 'Black running shoes with a knit upper, padded collar and a durable rubber outsole for road runs.',
    fabric: 'Knit Mesh',
  }),
  p('p-11', 'Men Olive Bomber Jacket', 'Roadster', 'Men', 'Jackets', 1299, 3499, 4.2, 741, 'Olive', CLOTHING_SIZES, '/images/p-11.jpg', {
    description: 'Olive bomber jacket with ribbed cuffs, a zip front and side pockets. Lightly padded for transitional weather.',
    fabric: 'Polyester',
  }),
  p('p-12', 'Men Analog Watch', 'Fastrack', 'Men', 'Watches', 1795, 2995, 4.1, 1120, 'Black', FREE_SIZE, '/images/p-12.jpg', {
    description: 'Black dial analog watch with a stainless steel case, mineral glass and a textured leather strap.',
    fabric: 'Leather Strap',
  }),
  p('p-13', 'Kids Red Graphic T-shirt', 'H&M', 'Kids', 'T-Shirts', 499, 799, 4.3, 523, 'Red', ['2-3Y', '4-5Y', '6-7Y', '8-9Y'], '/images/p-13.jpg', {
    description: 'Red cotton t-shirt with a playful front graphic print. Soft, breathable and machine washable.',
    fabric: '100% Cotton',
  }),
  p('p-14', 'Kids Denim Dungaree', 'United Colors of Benetton', 'Kids', 'Dresses', 1299, 2199, 4.2, 318, 'Blue', ['2-3Y', '4-5Y', '6-7Y', '8-9Y'], '/images/p-14.jpg', {
    description: 'Denim dungaree with adjustable straps and a front pocket, layered over a soft cotton tee.',
    fabric: 'Cotton Denim',
  }),
  p('p-15', 'Matte Lipstick Set of 3', 'Lakmé', 'Beauty', 'Lips', 749, 1199, 4.4, 2043, 'Red', FREE_SIZE, '/images/p-15.jpg', {
    description: 'Three transfer-proof matte lipsticks in everyday nudes and a classic red. Comfortable, non-drying formula.',
    fabric: 'Matte Finish',
  }),
  p('p-16', 'Celeste Eau de Parfum', 'Skinn by Titan', 'Beauty', 'Fragrance', 1899, 2995, 4.5, 890, 'Gold', FREE_SIZE, '/images/p-16.jpg', {
    description: 'A floral-woody eau de parfum with notes of jasmine, amber and vanilla. 50 ml spray bottle.',
    fabric: '50 ml',
  }),
  p('p-17', 'Cotton Double Bedsheet Set', 'Spaces', 'Home & Living', 'Bedding', 1099, 2499, 4.2, 655, 'Blue', FREE_SIZE, '/images/p-17.jpg', {
    description: 'Double bedsheet in 100% cotton with two matching pillow covers. 274 cm x 274 cm.',
    fabric: '100% Cotton',
  }),
  p('p-18', 'Ceramic Mug Set of 4', 'Fabindia', 'Home & Living', 'Dining', 899, 1499, 4.3, 287, 'Multicolor', FREE_SIZE, '/images/p-18.jpg', {
    description: 'Set of four glazed ceramic mugs, microwave and dishwasher safe. 300 ml each.',
    fabric: 'Ceramic',
  }),
]

export const HERO_SLIDES = [
  {
    id: 'b-01',
    image: '/images/banner-01.jpg',
    brand: 'Big Fashion Festival',
    eyebrow: 'Festive edit 2026',
    title: 'Flat 50–80% Off',
    sub: 'Festive kurta sets, dresses and handpicked ethnic wear from brands you love.',
    cta: 'Shop women',
    to: '/products?category=Women',
  },
  {
    id: 'b-02',
    image: '/images/banner-02.jpg',
    brand: 'Men’s New Arrivals',
    eyebrow: 'Everyday essentials',
    title: 'Fresh drops from ₹599',
    sub: 'Casual shirts, denims and sneakers built for workdays and weekends.',
    cta: 'Shop men',
    to: '/products?category=Men',
  },
  {
    id: 'b-03',
    image: '/images/banner-03.jpg',
    brand: 'Beauty & Fragrance',
    eyebrow: 'Beauty bonanza',
    title: 'Up to 60% Off',
    sub: 'Lips, skin and scents from the brands you already love — now at their best prices.',
    cta: 'Shop beauty',
    to: '/products?category=Beauty',
  },
]

export const BRAND_STRIP = ['Roadster', 'H&M', "Levi's", 'Nike', 'Puma', 'Libas', 'MANGO', 'HRX', 'WROGN', 'Fabindia']

export const CATEGORY_CIRCLES = [
  { label: 'Dresses', category: 'Women', subCategory: 'Dresses', image: '/images/p-01.jpg' },
  { label: 'Ethnic Wear', category: 'Women', subCategory: 'Ethnic Wear', image: '/images/p-02.jpg' },
  { label: 'Jeans', category: 'Women', subCategory: 'Jeans', image: '/images/p-04.jpg' },
  { label: 'Footwear', category: 'Men', subCategory: 'Footwear', image: '/images/p-10.jpg' },
  { label: 'T-Shirts', category: 'Men', subCategory: 'T-Shirts', image: '/images/p-07.jpg' },
  { label: 'Bags', category: 'Women', subCategory: 'Bags', image: '/images/p-05.jpg' },
  { label: 'Beauty', category: 'Beauty', subCategory: '', image: '/images/p-15.jpg' },
  { label: 'Home', category: 'Home & Living', subCategory: '', image: '/images/p-17.jpg' },
]

export const COUPONS = {
  MYNTRA300: { code: 'MYNTRA300', type: 'flat', value: 300, min: 1499, label: '₹300 off on orders above ₹1499' },
  MYNTRA200: { code: 'MYNTRA200', type: 'flat', value: 200, min: 1499, label: '₹200 off on orders above ₹1499' },
  FESTIVE10: { code: 'FESTIVE10', type: 'percent', value: 10, min: 999, label: '10% off on orders above ₹999' },
  NEW50: { code: 'NEW50', type: 'percent', value: 5, min: 0, label: '5% off for new customers' },
}

export const ORDER_STATUSES = ['Placed', 'Packed', 'Shipped', 'Out for Delivery', 'Delivered', 'Cancelled']
