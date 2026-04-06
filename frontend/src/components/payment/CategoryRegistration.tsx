// src/components/registration/CategoryRegistration.tsx
import type { Event } from '../../types'

interface Props {
  event: Event
}


const categoryFormLinks: Record<string, string> = {
  technical: "https://tinyurl.com/2vacvdwy",
  general: "https://tinyurl.com/zvjd44tw",
  gaming: "https://tinyurl.com/49yjyf87",
  sports: "https://tinyurl.com/48aty24y",
  apparel: "https://tinyurl.com/mpd8vmr2",
  accessories:"https://tinyurl.com/mpd8vmr2",
  hackathon: "https://tinyurl.com/ye23esux",
}

const eventFormLinks: Record<string, string> = {
  housie: "https://tinyurl.com/yeypdpef",
}

export function CategoryRegistration({ event }: Props) {
  const handleRegister = () => {
    const baseLink = eventFormLinks[event.id] ?? categoryFormLinks[event.category]

    if (!baseLink) {
      alert("Registration link not available")
      return
    }

    // OPTIONAL: prefill event name
    const finalLink = `${baseLink}?event=${encodeURIComponent(event.name)}`

    window.open(finalLink, "_blank")
  }

  return (
    <button onClick={handleRegister} className="btn btn-fill">
      Register Now ↗
    </button>
  )
}