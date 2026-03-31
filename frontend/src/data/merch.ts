import type { MerchProduct } from '../types'

export const merchProducts: MerchProduct[] = [
  {
    id: 'merch-tshirt',
    name: 'Anveshan 2026 Tee',
    description:
      'Premium 100% cotton tee with the Anveshan 2026 print. Front chest logo and full back graphic. Pre-shrunk, structured fit.',
    price: 299,
    image: '/merch/tshirt.svg',
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    category: 'apparel',
    badge: 'Bestseller',
  },
  {
    id: 'merch-cap',
    name: 'Anveshan Cap',
    description:
      'Structured 6-panel cap with embroidered logo. Adjustable strap, one-size-fits-all. Black on black with violet embroidery.',
    price: 99,
    image: '/merch/cap.svg',
    category: 'accessories',
  },
]
