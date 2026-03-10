import Image from 'next/image'
import Link from 'next/link'
import { Star, MapPin } from 'lucide-react'

interface FoodSpot {
  id: string
  name: string
  image: string
  cuisine: string
  rating: number
  address: string
}

export default function FoodSpotCard({ foodSpot }: { foodSpot: FoodSpot }) {
  return (
    <Link href={`/food-spot/${foodSpot.id}`} className="block">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <div className="relative h-48">
          <Image
            src={foodSpot.image}
            alt={foodSpot.name}
            layout="fill"
            objectFit="cover"
          />
        </div>
        <div className="p-4">
          <h2 className="text-xl font-semibold mb-2">{foodSpot.name}</h2>
          <p className="text-gray-600 mb-2">{foodSpot.cuisine}</p>
          <div className="flex items-center mb-2">
            <Star className="text-yellow-400 mr-1" size={16} />
            <span>{foodSpot.rating.toFixed(1)}</span>
          </div>
          <div className="flex items-center text-gray-600">
            <MapPin size={16} className="mr-1" />
            <span className="text-sm">{foodSpot.address}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}

