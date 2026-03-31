import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ScrollReveal, StaggerContainer, staggerItem } from '../ui/ScrollReveal'
import { NeonButton } from '../ui/NeonButton'
import { useCartStore } from '../../store/cartStore'
import { merchProducts } from '../../data/merch'
import type { MerchProduct } from '../../types'
import toast from 'react-hot-toast'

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

  return (
    <motion.div
      variants={staggerItem}
      className="neon-border rounded-sm bg-surface flex flex-col group hover:bg-surface-2 transition-colors duration-300 overflow-hidden"
    >
      {/* Product image placeholder */}
      <div className="relative aspect-square bg-[#0f0f0f] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(circle at 40% 40%, rgba(138,43,226,0.5), transparent 60%)`,
          }}
        />
        <span className="relative z-10 text-6xl select-none">
          {product.id === 'merch-01'
            ? '👕'
            : product.id === 'merch-02'
            ? '🧥'
            : product.id === 'merch-03'
            ? '🧢'
            : product.id === 'merch-04'
            ? '🎨'
            : product.id === 'merch-05'
            ? '👜'
            : '☕'}
        </span>

        {product.badge && (
          <span className="absolute top-3 right-3 font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 rounded-sm bg-[#8A2BE2] text-white">
            {product.badge}
          </span>
        )}
      </div>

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
