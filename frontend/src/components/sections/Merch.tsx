import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal, StaggerContainer, staggerItem } from '../ui/ScrollReveal'
import { NeonButton } from '../ui/NeonButton'
import { useCartStore } from '../../store/cartStore'
import { merchProducts } from '../../data/merch'
import type { MerchProduct } from '../../types'
import toast from 'react-hot-toast'

function ImageCarousel({ images, badge }: { images: string[]; badge?: string }) {
  const [current, setCurrent] = useState(0)

  const prev = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrent((c) => (c - 1 + images.length) % images.length)
  }
  const next = (e: React.MouseEvent) => {
    e.preventDefault()
    setCurrent((c) => (c + 1) % images.length)
  }

  if (images.length === 0) {
    return (
      <div className="relative aspect-square bg-[#0f0f0f] flex flex-col items-center justify-center gap-2 overflow-hidden">
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{ background: 'radial-gradient(circle at 40% 40%, rgba(138,43,226,0.5), transparent 60%)' }}
        />
        {badge && (
          <span className="absolute top-3 right-3 z-10 font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 bg-[#8A2BE2] text-white">
            {badge}
          </span>
        )}
        <span className="relative z-10 font-mono text-[0.5rem] text-text-muted/60 tracking-[0.3em] uppercase">
          Photo coming soon
        </span>
      </div>
    )
  }

  return (
    <div className="relative aspect-square bg-[#0f0f0f] overflow-hidden group/carousel">
      <div
        className="absolute inset-0 opacity-20 pointer-events-none z-10"
        style={{ background: 'radial-gradient(circle at 40% 40%, rgba(138,43,226,0.5), transparent 60%)' }}
      />

      {/* Slides */}
      <AnimatePresence mode="wait">
        <motion.img
          key={current}
          src={images[current]}
          alt={`Product view ${current + 1}`}
          className="absolute inset-0 w-full h-full object-contain p-4"
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -30 }}
          transition={{ duration: 0.25, ease: 'easeInOut' }}
        />
      </AnimatePresence>

      {/* Nav arrows — only shown when multiple images */}
      {images.length > 1 && (
        <>
          <button
            onClick={prev}
            className="absolute left-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 flex items-center justify-center bg-black/60 border border-[#2a2a2a] text-white opacity-0 group-hover/carousel:opacity-100 hover:border-[#8A2BE2] hover:text-[#8A2BE2] transition-all duration-200 cursor-pointer"
            aria-label="Previous image"
          >
            &#8592;
          </button>
          <button
            onClick={next}
            className="absolute right-2 top-1/2 -translate-y-1/2 z-20 w-7 h-7 flex items-center justify-center bg-black/60 border border-[#2a2a2a] text-white opacity-0 group-hover/carousel:opacity-100 hover:border-[#8A2BE2] hover:text-[#8A2BE2] transition-all duration-200 cursor-pointer"
            aria-label="Next image"
          >
            &#8594;
          </button>

          {/* Dot indicators */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {images.map((_, i) => (
              <button
                key={i}
                onClick={(e) => { e.preventDefault(); setCurrent(i) }}
                className={`w-1.5 h-1.5 rounded-full transition-all duration-200 cursor-pointer ${
                  i === current ? 'bg-[#8A2BE2] w-3' : 'bg-white/30 hover:bg-white/60'
                }`}
                aria-label={`View image ${i + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {badge && (
        <span className="absolute top-3 right-3 z-20 font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 bg-[#8A2BE2] text-white">
          {badge}
        </span>
      )}
    </div>
  )
}

function MerchCard({ product }: { product: MerchProduct }) {
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    product.sizes ? product.sizes[2] : undefined
  )
  const addItem = useCartStore((s) => s.addItem)

  const handleAdd = () => {
    addItem(product, 1, selectedSize)
    toast.success(`${product.name} added to cart!`, {
      style: {
        background: '#111111',
        color: '#f0f0f0',
        border: '1px solid rgba(138,43,226,0.4)',
      },
      iconTheme: { primary: '#8A2BE2', secondary: '#f0f0f0' },
    })
  }

  const images = product.images ?? []

  return (
    <motion.div
      variants={staggerItem}
      className="neon-border rounded-sm bg-surface flex flex-col group hover:bg-surface-2 transition-colors duration-300 overflow-hidden"
    >
      {/* Product image carousel */}
      <ImageCarousel images={images} badge={product.badge} />

      {/* Info */}
      <div className="p-4 flex flex-col gap-3 flex-1">
        <div>
          <h3 className="font-display text-sm font-bold text-white tracking-wide leading-tight">
            {product.name}
          </h3>
          <p className="mt-1 text-xs text-text-muted leading-relaxed line-clamp-2">
            {product.description}
          </p>
        </div>

        {/* Size selector */}
        {product.sizes && (
          <div>
            <p className="font-mono text-[10px] text-text-muted tracking-widest uppercase mb-1.5">
              Size
            </p>
            <div className="flex flex-wrap gap-1.5">
              {product.sizes.map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`font-mono text-[10px] px-2 py-1 rounded-sm border transition-all cursor-pointer ${
                    selectedSize === size
                      ? 'border-[#8A2BE2] bg-[#8A2BE2]/20 text-[#8A2BE2]'
                      : 'border-[#2a2a2a] text-text-muted hover:border-[#8A2BE2]/50'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Price + add to cart */}
        <div className="mt-auto flex items-center justify-between gap-3">
          <span className="font-mono text-lg font-semibold text-[#8A2BE2]">
            ₹{product.price}
          </span>
          <NeonButton size="sm" variant="primary" onClick={handleAdd}>
            Add to Cart
          </NeonButton>
        </div>
      </div>
    </motion.div>
  )
}

interface MerchProps {
  onCheckout: () => void
}

export function Merch({ onCheckout }: MerchProps) {
  const itemCount = useCartStore((s) => s.itemCount())
  const total = useCartStore((s) => s.total())

  return (
    <section id="merch" className="relative py-24 lg:py-32 bg-[#0a0a0a]">
      {/* Top border accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8A2BE2]/40 to-transparent" />

      <div className="max-w-7xl mx-auto section-padding">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <ScrollReveal direction="up">
            <div className="flex items-center gap-4 mb-4">
              <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
                05 / Merch
              </span>
              <span className="h-px flex-1 max-w-[60px] bg-[#8A2BE2]/40" />
            </div>
            <h2 className="section-title text-white">
              Rep the{' '}
              <span className="text-[#8A2BE2] text-glow-sm">Fest</span>
            </h2>
            <p className="mt-3 text-text-muted max-w-xl">
              Official Anveshan 2026 merchandise. Limited quantities — grab yours before they
              sell out.
            </p>
          </ScrollReveal>

          {/* Cart summary CTA */}
          <AnimatePresence>
            {itemCount > 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="shrink-0"
              >
                <NeonButton variant="primary" size="md" onClick={onCheckout}>
                  View Cart ({itemCount}) · ₹{total}
                </NeonButton>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Product grid */}
        <StaggerContainer
          className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          staggerDelay={0.08}
        >
          {merchProducts.map((product) => (
            <MerchCard key={product.id} product={product} />
          ))}
        </StaggerContainer>
      </div>
    </section>
  )
}
