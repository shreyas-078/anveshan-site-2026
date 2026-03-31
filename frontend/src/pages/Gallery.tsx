import { useState, useRef } from 'react'
import { useInView } from 'framer-motion'
import Lightbox from 'yet-another-react-lightbox'
import Zoom from 'yet-another-react-lightbox/plugins/zoom'
import 'yet-another-react-lightbox/styles.css'
import Masonry from 'react-masonry-css'

import g1  from '../assets/images/gallery/DSC_0049.JPG'
import g2  from '../assets/images/gallery/DSC_0133.JPG'
import g3  from '../assets/images/gallery/DSC_0146.JPG'
import g4  from '../assets/images/gallery/DSC_0284.JPG'
import g5  from '../assets/images/gallery/DSC_0287.JPG'
import g6  from '../assets/images/gallery/DSC_0395.JPG'
import g7  from '../assets/images/gallery/DSC_0435.JPG'
import g8  from '../assets/images/gallery/DSC_0456.JPG'
import g9  from '../assets/images/gallery/DSC_0479.JPG'
import g10 from '../assets/images/gallery/DSC_0558.JPG'
import g11 from '../assets/images/gallery/DSC_0570.JPG'
import g12 from '../assets/images/gallery/DSC_0673.JPG'
import g13 from '../assets/images/gallery/DSC_0688.JPG'
import g14 from '../assets/images/gallery/DSC_0803.JPG'
import g15 from '../assets/images/gallery/DSC_0883.JPG'
import g16 from '../assets/images/gallery/hm.JPG'
import g17 from '../assets/images/gallery/IMG_7233.JPG'
import g18 from '../assets/images/gallery/IMG_7238.JPG'
import g19 from '../assets/images/gallery/team2.jpg'
import g20 from '../assets/images/gallery/team3.jpg'
import g21 from '../assets/images/gallery/team4.jpg'
import g22 from '../assets/images/gallery/team.jpeg'

const rawImages = [g1,g2,g3,g4,g5,g6,g7,g8,g9,g10,g11,g12,g13,g14,g15,g16,g17,g18,g19,g20,g21,g22]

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
