import { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import Masonry from 'react-masonry-css'

// Import both general gallery and event-specific photos using absolute project paths
const galleryModules = import.meta.glob<string>(
  '/src/assets/images/gallery/*.{jpg,jpeg,png,JPG,JPEG}',
  { eager: true, query: '?url', import: 'default' }
)
const eventModules = import.meta.glob<string>(
  '/src/assets/events/*.{jpg,jpeg,png,JPG,JPEG}',
  { eager: true, query: '?url', import: 'default' }
)

type Category = 'all' | 'memories' | 'sports' | 'gaming'

interface GalleryImage {
  id: string
  src: string
  alt: string
  category: Category
}

const rawImages: GalleryImage[] = [
  ...Object.entries(galleryModules).map(([path, url], i) => ({
    id: `m-${i}-${path}`,
    src: url,
    alt: 'Anveshan — Memory',
    category: 'memories' as Category,
  })),
  ...Object.entries(eventModules).map(([path, url], i) => {
    const isGaming = path.includes('23.34') 
    return {
      id: `e-${i}-${path}`,
      src: url,
      alt: isGaming ? 'Anveshan — Gaming Highlight' : 'Anveshan — Sports Highlight',
      category: isGaming ? 'gaming' : 'sports' as Category,
    }
  })
]

const allImages = rawImages // Remove shuffle for now to ensure consistency during debugging

const ease = [0.22, 1, 0.36, 1] as const

function GalleryItem({
  img,
  index,
  onOpen,
}: {
  img: GalleryImage
  index: number
  onOpen: (i: number) => void
}) {
  const delay = (index % 4) * 0.05

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.6, ease, delay }}
      onClick={() => onOpen(index)}
      className="group relative cursor-pointer overflow-hidden rounded-sm bg-surface/50 min-h-[200px]"
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-500" />
      
      {/* Category Tag */}
      <div className="absolute bottom-2 left-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        <span className="font-mono text-[8px] tracking-[0.2em] uppercase bg-black/60 text-white px-2 py-0.5 rounded-sm">
          {img.category}
        </span>
      </div>
    </motion.div>
  )
}

export function Gallery() {
  const [activeCategory, setActiveCategory] = useState<Category>('all')
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const filteredImages = useMemo(() => {
    return activeCategory === 'all' 
      ? allImages 
      : allImages.filter(img => img.category === activeCategory)
  }, [activeCategory])

  const slides = useMemo(() => 
    filteredImages.map((img) => ({ src: img.src, alt: img.alt })), 
  [filteredImages])

  const openAt = (i: number) => {
    setLightboxIndex(i)
    setLightboxOpen(true)
  }

  const categories: { id: Category; label: string }[] = [
    { id: 'all', label: 'All Photos' },
    { id: 'memories', label: 'Reliving Memories' },
    { id: 'sports', label: 'Sports' },
    { id: 'gaming', label: 'E-Sports' },
  ]

  return (
    <main className="relative min-h-screen bg-bg pt-24 pb-20">
      <div className="max-w-7xl mx-auto section-padding">

        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <p className="font-mono text-[0.6rem] text-[#8A2BE2] tracking-[0.4em] uppercase">
              Visual Archive
            </p>
            <h1 className="mt-4 font-display text-4xl sm:text-5xl font-black text-white">
              Fest <span className="text-[#8A2BE2]">Memories</span>
            </h1>
            <p className="mt-3 font-body text-sm text-text-muted max-w-sm">
              A glimpse into the energy, passion, and competitive spirit of Anveshan.
            </p>
          </div>

          {/* Filter Bar */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`font-mono text-[10px] tracking-widest uppercase px-4 py-1.5 rounded-sm border transition-all duration-300 ${
                  activeCategory === cat.id
                    ? 'bg-[#8A2BE2] border-[#8A2BE2] text-white shadow-glow-sm'
                    : 'bg-transparent border-[#1a1a1a] text-text-muted hover:border-[#8A2BE2]/40 hover:text-white'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Masonry grid */}
        <div className="mt-12">
          <AnimatePresence mode="popLayout">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.4, ease }}
            >
              <Masonry
                breakpointCols={{ default: 3, 1024: 2, 640: 1 }}
                className="flex gap-4"
                columnClassName="flex flex-col gap-4"
              >
                {filteredImages.map((img, i) => (
                  <GalleryItem key={img.id} img={img} index={i} onOpen={openAt} />
                ))}
              </Masonry>
            </motion.div>
          </AnimatePresence>
        </div>

        {filteredImages.length === 0 && (
          <div className="mt-20 text-center py-20 border border-dashed border-[#1a1a1a] rounded-sm">
            <p className="font-mono text-xs text-text-muted tracking-widest">
              More photos being uploaded soon.
            </p>
          </div>
        )}
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
        plugins={[Zoom]}
        styles={{ container: { backgroundColor: 'rgba(8,8,8,0.98)' } }}
      />
    </main>
  )
}
