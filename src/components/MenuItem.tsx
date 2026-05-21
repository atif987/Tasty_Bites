interface MenuItemCardProps {
  item: {
    nameEn: string
    nameUr: string
    price: number
    image: string
  }
  delayIndex: number
}

export function MenuItemCard({ item, delayIndex }: MenuItemCardProps) {
  return (
    <div
      style={{ animationDelay: `${delayIndex * 0.05}s` }}
      className="group animate-fadeInUp flex cursor-pointer flex-col items-center overflow-hidden rounded-xl bg-white p-4 text-center shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
    >
      <div className="relative mb-4 h-40 w-full overflow-hidden rounded-lg bg-gradient-to-br from-yellow-100 to-orange-100">
        <img
          src={item.image || "/placeholder.svg"}
          alt={item.nameEn}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
      </div>

      <div className="w-full flex-grow">
        <h3 className="mb-1 text-base font-bold text-gray-900">{item.nameEn}</h3>
        <p className="text-sm text-gray-600">{item.nameUr}</p>
      </div>

      <div className="mt-4 w-full border-t border-gray-200 pt-4">
        <p className="bg-gradient-to-r from-red-500 to-orange-500 bg-clip-text text-3xl font-bold text-transparent">
          Rs {item.price}
        </p>
      </div>
    </div>
  )
}

