import { useState } from "react"
import { ArrowLeft, Phone } from "lucide-react"
import { MenuItemCard } from "./MenuItem"

interface MenuProps {
  onBack: () => void
}

interface MenuCategory {
  name: string
  icon: string
  items: Array<{
    nameEn: string
    nameUr: string
    price: number
    image: string
  }>
}

const ORDER_NUMBER = "+923475901834"

const MENU_DATA: MenuCategory[] = [
  {
    name: "Paratha/Rolls",
    icon: "🌯",
    items: [
      {
        nameEn: "Chicken Roll Paratha",
        nameUr: "چکن رول پراٹھا",
        price: 250,
        image: "/chicken-roll-paratha-golden-brown-crispy.jpg",
      },
      {
        nameEn: "Chicken Cheese Roll Paratha",
        nameUr: "چکن چیز رول پراٹھا",
        price: 290,
        image: "/chicken-cheese-roll-paratha-with-melted-cheese.jpg",
      },
      {
        nameEn: "Zinger Roll Paratha",
        nameUr: "زنگر رول پراٹھا",
        price: 300,
        image: "/zinger-roll-paratha-spicy-fried-chicken.jpg",
      },
      {
        nameEn: "A-Special Zinger Paratha",
        nameUr: "اسپیشل زنگر پراٹھا",
        price: 390,
        image: "/special-zinger-paratha-deluxe-premium.jpg",
      },
      {
        nameEn: "Zinger Cheese Roll Paratha",
        nameUr: "زنگر چیز رول پراٹھا",
        price: 390,
        image: "/zinger-cheese-paratha-with-melted-cheese.jpg",
      },
    ],
  },
  {
    name: "Burgers",
    icon: "🍔",
    items: [
      { nameEn: "Simple Burger", nameUr: "سادہ برگر", price: 150, image: "/simple-hamburger-with-fresh-toppings.jpg" },
      { nameEn: "Shami Burger", nameUr: "شامی برگر", price: 120, image: "/shami-burger-traditional-pakistani-meat.jpg" },
      {
        nameEn: "Egg Cheese Burger",
        nameUr: "انڈا چیز برگر",
        price: 200,
        image: "/egg-cheese-burger-with-fried-egg.jpg",
      },
      {
        nameEn: "Chicken Burger",
        nameUr: "چکن برگر",
        price: 220,
        image: "/chicken-burger-crispy-fried-chicken-patty.jpg",
      },
      {
        nameEn: "A-Special Tasty Chicken Burger",
        nameUr: "اسپیشل ٹیسٹی چکن برگر",
        price: 270,
        image: "/special-tasty-chicken-burger-deluxe.jpg",
      },
    ],
  },
  {
    name: "Shawarma",
    icon: "🌮",
    items: [
      { nameEn: "Chicken Shawarma", nameUr: "چکن شوارما", price: 160, image: "/chicken-shawarma-with-tahini-sauce.jpg" },
      {
        nameEn: "Chicken Cheese Shawarma",
        nameUr: "چکن چیز شوارما",
        price: 200,
        image: "/chicken-cheese-shawarma-melted-cheese.jpg",
      },
      {
        nameEn: "A-Special Tasty Chicken Shawarma",
        nameUr: "اسپیشل ٹیسٹی چکن شوارما",
        price: 270,
        image: "/special-tasty-chicken-shawarma-deluxe.jpg",
      },
      { nameEn: "Zinger Shawarma", nameUr: "زنگر شوارما", price: 290, image: "/zinger-shawarma-crispy-spicy.jpg" },
      {
        nameEn: "Zinger Cheese Shawarma",
        nameUr: "زنگر چیز شوارما",
        price: 300,
        image: "/zinger-cheese-shawarma-with-melted-cheese.jpg",
      },
      {
        nameEn: "A-Special Zinger Shawarma",
        nameUr: "اسپیشل زنگر شوارما",
        price: 400,
        image: "/special-zinger-shawarma-premium.jpg",
      },
      { nameEn: "Platter Shawarma", nameUr: "پلیٹر شوارما", price: 400, image: "/platter-shawarma-large-serving.jpg" },
    ],
  },
  {
    name: "Fries & Extras",
    icon: "🍟",
    items: [
      { nameEn: "Simple Fries", nameUr: "سادہ فرائز", price: 100, image: "/simple-fries-crispy-golden.jpg" },
      { nameEn: "Mayo Fries", nameUr: "مایو فرائز", price: 150, image: "/mayo-fries-creamy-delicious.jpg" },
      {
        nameEn: "A-Special Mayo Fries",
        nameUr: "اسپیشل میو فرائز",
        price: 300,
        image: "/special-mayo-fries-loaded.jpg",
      },
      {
        nameEn: "Full Platter Fries",
        nameUr: "فل پلیٹر فرائز",
        price: 400,
        image: "/full-platter-fries-generous-portion.jpg",
      },
    ],
  },
]

export function Menu({ onBack }: MenuProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(MENU_DATA[0]?.name ?? null)

  const handleOrderNow = () => {
    window.location.href = `tel:${ORDER_NUMBER}`
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white pb-32">
      <div className="sticky top-0 z-40 bg-gradient-to-r from-red-500 to-red-600 text-white shadow-lg">
        <div className="mx-auto flex max-w-6xl items-center gap-4 px-4 py-6">
          <button onClick={onBack} className="rounded-lg p-2 transition-colors hover:bg-red-700" aria-label="Go back">
            <ArrowLeft className="h-6 w-6" />
          </button>
          <div>
            <h1 className="text-3xl font-bold">Our Menu</h1>
            <p className="text-sm text-red-100">Fresh, Hot &amp; Delicious - Order Now!</p>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="space-y-6">
          {MENU_DATA.map((category, idx) => (
            <div key={category.name} style={{ animationDelay: `${idx * 0.1}s` }} className="animate-fadeInUp">
              <button
                onClick={() => setExpandedCategory(expandedCategory === category.name ? null : category.name)}
                className="mb-4 flex w-full items-center gap-3 rounded-xl bg-gradient-to-r from-red-500 to-orange-500 px-6 py-4 text-lg font-bold text-white shadow-sm transition-all duration-300 hover:scale-102 hover:shadow-lg"
              >
                <span className="text-3xl">{category.icon}</span>
                <span>{category.name}</span>
                <span className="ml-auto text-2xl">{expandedCategory === category.name ? "−" : "+"}</span>
              </button>

              {expandedCategory === category.name && (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {category.items.map((item, itemIdx) => (
                    <MenuItemCard key={`${category.name}-${itemIdx}`} item={item} delayIndex={itemIdx} />
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-12 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500 p-8 text-center text-white">
          <h2 className="mb-4 text-2xl font-bold md:text-3xl">Ready to Order?</h2>
          <p className="mb-6 text-red-100">Call us now to place your order - Fresh delivery guaranteed!</p>
          <button
            onClick={handleOrderNow}
            className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 text-lg font-bold text-red-600 shadow-lg transition-all duration-300 hover:scale-105 hover:bg-gray-100"
          >
            <Phone className="h-5 w-5" />
            Order Now +92 347 5901834
          </button>
        </div>
      </div>

      <button
        onClick={handleOrderNow}
        className="animate-pulseGlow fixed bottom-24 right-6 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-r from-red-500 to-red-600 text-2xl text-white shadow-xl transition-all duration-300 hover:scale-110 hover:shadow-2xl"
        title="Order Now"
      >
        📱
      </button>
    </div>
  )
}

