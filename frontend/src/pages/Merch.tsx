import { useRef, useState } from 'react'
import { useInView, motion, AnimatePresence } from 'framer-motion'
import { merchProducts } from '../data/merch'
import type { MerchProduct } from '../types'
import { MerchPurchase } from '../components/payment/MerchPurchase'

const productMeta: Record<string, { headline: string; description: string; visual: string }> = {
  'merch-tshirt': {
    headline: 'The Tee',
    description:
      'Heavyweight 100% cotton. Anveshan 2026 wordmark front-printed. Unisex fit, runs true to size. Pre-shrunk.',
    visual: 'TEE',
  },
  'merch-cap': {
    headline: 'The Cap',
    description:
      'Structured six-panel cap with embroidered Anveshan logo on front. Adjustable strap. One size fits most.',
    visual: 'CAP',
  },
}

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function ProductVisual({
  product,
  meta,
  inView,
  ease,
}: {
  product: MerchProduct
  meta: { headline: string; description: string; visual: string }
  inView: boolean
  ease: string
}) {
  const images = product.images ?? []
  const [current, setCurrent] = useState(0)

  const prev = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrent((c) => (c - 1 + images.length) % images.length)
  }
  const next = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrent((c) => (c + 1) % images.length)
  }

  return (
    <div className="w-full lg:w-1/2 aspect-square relative overflow-hidden bg-[#0a0a0a] border border-[#1a1a1a] group/vis">
      <div
        className="absolute inset-0"
        style={{ background: 'radial-gradient(ellipse at 40% 40%, rgba(138,43,226,0.12), transparent 60%)' }}
      />
      <div className="absolute inset-0 grid-bg opacity-20" />

      {images.length > 0 ? (
        <>
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={images[current]}
              alt={`${meta.headline} view ${current + 1}`}
              className="absolute inset-0 w-full h-full object-contain p-6"
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: inView ? 1 : 0, x: 0 }}
              exit={{ opacity: 0, x: -24 }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            />
          </AnimatePresence>

          {images.length > 1 && (
            <>
              <button
                onClick={prev}
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-black/70 border border-[#2a2a2a] text-white opacity-0 group-hover/vis:opacity-100 hover:border-[#8A2BE2] hover:text-[#8A2BE2] transition-all duration-200 cursor-pointer"
                aria-label="Previous image"
              >
                &#8592;
              </button>
              <button
                onClick={next}
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-9 h-9 flex items-center justify-center bg-black/70 border border-[#2a2a2a] text-white opacity-0 group-hover/vis:opacity-100 hover:border-[#8A2BE2] hover:text-[#8A2BE2] transition-all duration-200 cursor-pointer"
                aria-label="Next image"
              >
                &#8594;
              </button>

              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-2">
                {images.map((_, i) => (
                  <button
                    key={i}
                    onClick={(e) => { e.preventDefault(); setCurrent(i) }}
                    className={`h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                      i === current ? 'bg-[#8A2BE2] w-5' : 'bg-white/30 w-1.5 hover:bg-white/60'
                    }`}
                    aria-label={`View image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </>
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-3">
          <span className="font-azurite text-[clamp(4rem,12vw,8rem)] text-white/08 select-none leading-none">
            {meta.visual}
          </span>
          <span className="font-mono text-[0.55rem] text-text-muted/60 tracking-[0.4em] uppercase">
            Photo coming soon
          </span>
        </div>
      )}

      {product.badge && (
        <span className="absolute top-4 left-4 z-20 font-mono text-[0.55rem] tracking-widest uppercase px-2 py-1 bg-[#8A2BE2] text-white">
          {product.badge}
        </span>
      )}
    </div>
  )
}

function ProductSection({
  product,
  flip,
}: {
  product: MerchProduct
  flip: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const meta = productMeta[product.id] ?? { headline: product.name, description: '', visual: '?' }

  return (
    <div
      ref={ref}
      className={`flex flex-col ${flip ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-start`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? 'none' : 'translateY(32px)',
        transition: `opacity 0.7s ${ease}, transform 0.7s ${ease}`,
      }}
    >
      {/* Product visual */}
      <ProductVisual product={product} meta={meta} inView={inView} ease={ease} />

      {/* Info */}
      <div className="w-full lg:w-1/2 flex flex-col justify-center">
        <p className="font-mono text-[0.55rem] text-[#8A2BE2] tracking-[0.4em] uppercase">
          {product.category}
        </p>
        <h2 className="mt-3 font-display text-3xl sm:text-4xl font-black text-white leading-tight">
          {meta.headline}
          <br />
          <span className="text-text-muted text-xl font-semibold">{product.name}</span>
        </h2>
        <p className="mt-4 font-body text-sm text-text-muted leading-relaxed max-w-sm">
          {meta.description}
        </p>
        <p className="mt-6 font-mono text-3xl font-bold text-white">
          &#x20B9;{product.price}
        </p>

        {product.sizes && (
          <div className="mt-5">
            <p className="font-mono text-[0.55rem] text-text-muted tracking-[0.3em] uppercase mb-2">
              Size
            </p>
            <div className="flex flex-wrap gap-2">
              {product.sizes.map((size) => (
                <span
                  key={size}
                  className="font-mono text-[0.6rem] w-10 h-10 border border-[#2a2a2a] text-text-muted flex items-center justify-center"
                >
                  {size}
                </span>
              ))}
            </div>
          </div>
        )}
        <div className="mt-8">
          <MerchPurchase
            category={product.category}
            name={product.name}
          />
        </div>
      </div>
    </div>
  )
}

export function Merch() {
  return (
    <main className="relative min-h-screen bg-bg pt-24 pb-16">
      <div className="max-w-6xl mx-auto section-padding">

        {/* Header */}
        <div>
          <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase">
            Official Merch
          </p>
          <h1 className="mt-3 font-display text-4xl sm:text-5xl font-black text-white leading-tight">
            Rep the Fest.
            <br />
            <span className="text-[#8A2BE2]">2026 Edition.</span>
          </h1>
          <p className="mt-3 font-mono text-[0.6rem] text-text-muted tracking-widest">
            Orders open soon — payments being set up.
          </p>
        </div>

        <div className="rule mt-10" />

        {/* Products */}
        <div className="mt-16 space-y-24">
          {merchProducts.map((product, i) => (
            <ProductSection
              key={product.id}
              product={product}
              flip={i % 2 !== 0}
            />
          ))}
        </div>
      </div>
    </main>
  )
}
