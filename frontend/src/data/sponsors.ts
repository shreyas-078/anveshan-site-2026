import type { Sponsor } from '../types'
import biggiesLogo from '../assets/sponsors/Biggies Burger-LOGO.jpg.jpeg'
import ssLogo from '../assets/sponsors/SS Logo.png'
import vegaLogo from '../assets/sponsors/vega 2.jpg.jpeg'

export const sponsors: Sponsor[] = [
  {
    id: 'vega-physio',
    name: 'Vega Physiotherapy Clinic',
    type: 'title',
    description: 'We are proud to have Vega Physiotherapy Clinic as our Title Sponsor. The clinic is known for its expert care in injury recovery, pain management, and rehabilitation, with a strong focus on personalized treatment and overall wellness. Their support reflects a commitment to promoting health and active living within our community.',
    logo: vegaLogo,
  },
  {
    id: 'biggies-rr-nagar',
    name: 'Biggies RR Nagar',
    type: 'co',
    description: 'Biggies Burger RR Nagar is our proud Co-Sponsor, bringing flavor and energy to Anveshan 2026.',
    logo: biggiesLogo,
  },
  {
    id: 'signature-strokes',
    name: 'Signature Strokes Cricket Store',
    type: 'event',
    description: 'A destination for players who are passionate about the game. From beginners picking up their first bat to seasoned professionals fine-tuning their gear, the store offers a complete cricketing experience under one roof. The store houses a handpicked collection of world-class brands such as SG, SS, GM, Kookaburra, Gray-Nicolls, MRF, and CEAT. This is where passion for the sport is met with a professional approach.\n\nBuilt for Brilliance.',
    logo: ssLogo,
  }
]
