// src/components/registration/MerchPurchase.tsx

interface Props {
  category: string
  name: string
}

const merchFormLinks: Record<string, string> = {
  apparel: "https://tinyurl.com/mpd8vmr2",
  accessories: "https://tinyurl.com/mpd8vmr2",
  // optional future:
  digital: "https://tinyurl.com/mpd8vmr2",
}

export function MerchPurchase({ category, name }: Props) {
  const handleBuy = () => {
    const baseLink = merchFormLinks[category]

    if (!baseLink) {
      alert("Purchase link not available")
      return
    }

    // OPTIONAL: prefill product name
    const finalLink = `${baseLink}?product=${encodeURIComponent(name)}`

    window.open(finalLink, "_blank")
  }

  return (
    <button onClick={handleBuy} className="btn btn-fill">
      Buy Now ↗
    </button>
  )
}