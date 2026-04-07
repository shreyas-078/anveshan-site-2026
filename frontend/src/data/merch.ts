import type { MerchProduct } from '../types'
import merch1 from '../assets/merch/merch1.png'
import merch2 from '../assets/merch/merch2.png'
import shirtsize from '../assets/merch/shirtsize.png'
import cap_image from '../assets/merch/cap_image.png'

export const merchProducts: MerchProduct[] = [
  {
    id: 'merch-tshirt',
    name: 'Anveshan 2026 Tee',
    description:
      'Premium 100% cotton tee with the Anveshan 2026 print. Front chest logo and full back graphic. Pre-shrunk, structured fit.',
    price: 299,
    image: merch1,
    images: [merch1, merch2, shirtsize],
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
    image: cap_image,
    images: [cap_image],
    category: 'accessories',
  },
]
