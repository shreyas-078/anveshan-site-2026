import { useState, useRef } from 'react'
import { useInView } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import Masonry from 'react-masonry-css'

const imageModules = import.meta.glob<{ default: string }>(
  '../assets/images/gallery/*',
  { eager: true }
)
const rawImages = Object.entries(imageModules)
  .filter(([path]) => !path.includes('hm.JPG'))
  .map(([, m]) => m.default)

// Shuffle once at module load time
function shuffle<T>(arr: T[]): T[] {
  const a = [...arr]
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

const galleryImages = shuffle(rawImages).map((src, i) => ({
  id: `g${i}`,
  src,
  alt: `Anveshan — Event Highlights`,
}))

const slides = galleryImages.map((img) => ({ src: img.src, alt: img.alt }))

const ease = 'cubic-bezier(0.22,1,0.36,1)'

function GalleryItem({
  img,
  index,
  onOpen,
}: {
  img: (typeof galleryImages)[0]
  index: number
  onOpen: (i: number) => void
}) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-30px' })
  const delay = (index % 4) * 0.08

  return (
    <div
      ref={ref}
      onClick={() => onOpen(index)}
      className="group relative cursor-pointer overflow-hidden"
      style={{
        clipPath: inView ? 'inset(0 0% 0 0)' : 'inset(0 100% 0 0)',
        transition: `clip-path 0.75s ${ease} ${delay}s`,
      }}
    >
      <img
        src={img.src}
        alt={img.alt}
        loading="lazy"
        className="w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/35 transition-colors duration-500" />
    </div>
  )
}

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(0)

  const openAt = (i: number) => {
    setLightboxIndex(i)
    setLightboxOpen(true)
  }

  return (
    <main className="relative min-h-screen bg-bg pt-24 pb-16">
      <div className="max-w-7xl mx-auto section-padding">

        {/* Header */}
        <p className="font-mono text-[0.6rem] text-text-muted tracking-[0.4em] uppercase">
          Visual Archive
        </p>
        <h1 className="mt-4 font-display text-4xl sm:text-5xl font-black text-white">
          Memories from the Fest
        </h1>
        <p className="mt-3 font-body text-sm text-text-muted max-w-md">
          Captured moments from previous editions of Anveshan.
        </p>

        {/* Masonry grid */}
        <div className="mt-8">
          <Masonry
            breakpointCols={{ default: 3, 1024: 2, 640: 1 }}
            className="flex gap-3"
            columnClassName="flex flex-col gap-3"
          >
            {galleryImages.map((img, i) => (
              <GalleryItem key={img.id} img={img} index={i} onOpen={openAt} />
            ))}
          </Masonry>
        </div>
      </div>

      <Lightbox
        open={lightboxOpen}
        close={() => setLightboxOpen(false)}
        slides={slides}
        index={lightboxIndex}
        plugins={[Zoom]}
        styles={{ container: { backgroundColor: 'rgba(8,8,8,0.97)' } }}
      />
    </main>
  )
}
