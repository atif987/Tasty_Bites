import { useEffect, useState } from "react"
import { Copy, Phone, MapPin } from "lucide-react"

interface HeroProps {
  onSeeMenu: () => void
  onShowToast: (message: string) => void
}

const PAYMENT_NUMBER = "03465102425"
const ORDER_NUMBER = "+923475901834"

export function Hero({ onSeeMenu, onShowToast }: HeroProps) {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-animate]")
    elements.forEach((el) => {
      const delay = el.dataset.delay
      if (delay) {
        el.style.animationDelay = delay
      }
    })
  }, [])

  const handleCopyNumber = async () => {
    try {
      await navigator.clipboard.writeText(PAYMENT_NUMBER)
      setCopied(true)
      onShowToast("Easypaisa number copied!")
      setTimeout(() => setCopied(false), 2000)
    } catch (error) {
      console.error(error)
      onShowToast("Failed to copy number")
    }
  }

  const handleCall = () => {
    window.location.href = `tel:${ORDER_NUMBER}`
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-red-50 via-white to-yellow-50">
      <div className="pointer-events-none absolute inset-0">
        <div className="animate-float absolute top-20 right-10 h-72 w-72 rounded-full bg-red-200 opacity-10 blur-3xl" />
        <div
          className="animate-float absolute bottom-20 left-10 h-96 w-96 rounded-full bg-yellow-200 opacity-10 blur-3xl"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="relative z-10 flex min-h-screen flex-col items-center justify-center px-4 py-20">
        <div data-animate data-delay="0s" className="animate-scaleIn mb-8 text-center">
          <div className="mb-2 bg-gradient-to-r from-red-600 to-orange-500 bg-clip-text text-6xl font-bold text-transparent">
            🍔
          </div>
          <h1 className="mb-2 text-5xl font-bold text-gray-900 md:text-6xl">Tasty Live Bite</h1>
          <p className="text-xl text-gray-600">Delicious Food, Delivered Fresh!</p>
        </div>

        <div className="mt-12 mb-12 flex w-full max-w-sm flex-col gap-4">
          <button
            onClick={onSeeMenu}
            data-animate
            data-delay="0.5s"
            className="group animate-slideUpIn flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 px-8 py-4 text-lg font-bold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:from-red-600 hover:to-red-700 hover:shadow-xl"
          >
            <span className="text-2xl transition-transform group-hover:scale-110">📋</span>
            See Menu &amp; Order Now
          </button>

          <button
            onClick={handleCall}
            data-animate
            data-delay="0.7s"
            className="group animate-slideUpIn flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-yellow-400 to-orange-400 px-8 py-4 text-lg font-bold text-gray-900 shadow-lg transition-all duration-300 hover:scale-105 hover:from-yellow-500 hover:to-orange-500 hover:shadow-xl"
          >
            <span className="text-2xl transition-transform group-hover:scale-110">🛵</span>
            Order Now
          </button>

          <button
            onClick={handleCall}
            data-animate
            data-delay="0.9s"
            className="animate-slideUpIn flex items-center justify-center gap-2 rounded-full border-2 border-red-500 px-8 py-4 text-lg font-bold text-red-500 transition-all duration-300 hover:bg-red-500 hover:text-white"
          >
            <Phone className="h-5 w-5" />
            Call Now
          </button>
        </div>

        <div
          data-animate
          data-delay="1.1s"
          className="animate-fadeInUp w-full max-w-sm rounded-2xl bg-white bg-opacity-95 p-6 shadow-xl backdrop-blur-sm"
        >
          <div className="mb-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-gradient-to-br from-green-400 to-green-600 text-lg font-bold text-white">
                E
              </div>
              <div>
                <p className="text-sm text-gray-600">Payment via</p>
                <p className="font-bold text-gray-900">Easypaisa</p>
              </div>
            </div>
            <button
              onClick={handleCopyNumber}
              className="rounded-lg p-2 transition-colors hover:bg-gray-100"
              title="Copy Easypaisa number"
            >
              <Copy className={`h-5 w-5 transition-colors ${copied ? "text-green-500" : "text-gray-600"}`} />
            </button>
          </div>
          <div className="rounded-lg bg-gray-100 p-4">
            <p className="mb-2 text-center text-sm text-gray-600">Account Name:</p>
            <p className="mb-4 text-center text-lg font-bold text-gray-900">Tanveer Hussain</p>
            <p className="mb-1 text-center text-sm text-gray-600">Send to:</p>
            <p className="text-center font-mono text-2xl font-bold text-gray-900">{PAYMENT_NUMBER}</p>
          </div>
          <p className="mt-3 text-center text-xs text-gray-500">Click the copy button above to save the number</p>
        </div>

        <div className="mt-16 text-center text-sm text-gray-600">
          <p className="flex items-center justify-center gap-2">
            <MapPin className="h-4 w-4" />
            Available for quick delivery
          </p>
        </div>
      </div>
    </div>
  )
}

