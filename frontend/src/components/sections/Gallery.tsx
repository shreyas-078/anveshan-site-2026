import { useState } from 'react'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import Masonry from 'react-masonry-css'
import { motion } from 'framer-motion'
import { ScrollReveal } from '../ui/ScrollReveal'

// Placeholder gallery images using gradient SVGs
const galleryImages = Array.from({ length: 12 }, (_, i) => ({
  id: `gallery-${i + 1}`,
  src: `https://picsum.photos/seed/anveshan${i + 1}/800/${400 + (i % 3) * 100}`,
  alt: `Anveshan ${2025 - (i % 2)} — Event Highlights`,
  thumb: `https://picsum.photos/seed/anveshan${i + 1}/400/${200 + (i % 3) * 50}`,
  year: i % 3 === 0 ? 2024 : 2025,
}))

const slides = galleryImages.map((img) => ({
  src: img.src,
  alt: img.alt,
}))

const breakpoints = {
  default: 3,
  1024: 2,
  640: 1,
}

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openLightbox = (index: number) => {
    setLightboxIndex(index)
    setLightboxOpen(true)
  }

  return (
    <section id="gallery" className="relative py-24 lg:py-32 bg-[#0a0a0a]">
      {/* Top border accent */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-[#8A2BE2]/40 to-transparent" />

      <div className="max-w-7xl mx-auto section-padding">
        {/* Header */}
        <ScrollReveal direction="up">
          <div className="flex items-center gap-4 mb-4">
            <span className="font-mono text-xs text-[#8A2BE2] tracking-[0.3em] uppercase">
              03 / Gallery
            </span>
            <span className="h-px flex-1 max-w-[60px] bg-[#8A2BE2]/40" />
          </div>
          <h2 className="section-title text-white">
            Reliving the{' '}
            <span className="text-[#8A2BE2] text-glow-sm">Memories</span>
          </h2>
          <p className="mt-3 text-text-muted max-w-xl">
            A glimpse of the energy, passion, and talent from previous editions of Anveshan.
          </p>
        </ScrollReveal>

        {/* Masonry Grid */}
        <div className="mt-10">
          <Masonry
            breakpointCols={breakpoints}
            className="flex gap-4 -ml-0"
            columnClassName="flex flex-col gap-4"
          >
            {galleryImages.map((img, index) => (
              <motion.div
                key={img.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: (index % 6) * 0.08, duration: 0.5 }}
                onClick={() => openLightbox(index)}
                className="relative group cursor-pointer overflow-hidden rounded-sm neon-border"
              >
                <img
                  src={img.thumb}
                  alt={img.alt}
                  loading="lazy"
                  className="w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-[#8A2BE2]/0 group-hover:bg-[#8A2BE2]/10 transition-all duration-300 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 w-10 h-10 rounded-full border-2 border-white/80 flex items-center justify-center">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="w-5 h-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                      />
                    </svg>
                  </div>
                </div>
                {/* Year badge */}
                <span className="absolute top-2 left-2 font-mono text-[10px] text-[#8A2BE2] bg-black/70 px-2 py-0.5 rounded-sm tracking-widest">
                  {img.year}
                </span>
              </motion.div>
            ))}
          </Masonry>
        </div>

        <div className="mt-6 text-center">
          <p className="font-mono text-xs text-text-muted tracking-widest">
            * Placeholder images shown. Real photos from previous editions coming soon.
          </p>
        </div>
      </div>

      {/* Lightbox */}
      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
        plugins={[Zoom]}
        styles={{
          container: { backgroundColor: 'rgba(8,8,8,0.97)' },
        }}
      />
    </section>
  )
}
