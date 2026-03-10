import Image from 'next/image'
import { Star, MapPin, Phone, Globe } from 'lucide-react'
import { dummyFoodSpots, dummyReviews } from '../../data/dummyData'

export default function FoodSpotDetail({ params }: { params: { id: string } }) {
  const foodSpot = dummyFoodSpots.find(spot => spot.id === params.id)
  const reviews = dummyReviews.filter(review => review.foodSpotId === params.id)

  if (!foodSpot) {
    return <div>Food spot not found</div>
  }

  return (
    <div className="space-y-6">
      <div className="relative h-64 md:h-96">
        <Image
          src={foodSpot.image}
          alt={foodSpot.name}
          layout="fill"
          objectFit="cover"
          className="rounded-lg"
        />
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h1 className="text-3xl font-bold mb-4">{foodSpot.name}</h1>
        <div className="flex items-center mb-4">
          <Star className="text-yellow-400 mr-1" size={20} />
          <span className="text-xl font-semibold">{foodSpot.rating.toFixed(1)}</span>
        </div>
        <p className="text-gray-600 mb-4">{foodSpot.cuisine}</p>
        <div className="flex items-center text-gray-600 mb-2">
          <MapPin size={20} className="mr-2" />
          <span>{foodSpot.address}</span>
        </div>
        <div className="flex items-center text-gray-600 mb-2">
          <Phone size={20} className="mr-2" />
          <span>+1 (555) 123-4567</span>
        </div>
        <div className="flex items-center text-gray-600">
          <Globe size={20} className="mr-2" />
          <a href="#" className="text-blue-500 hover:underline">www.example.com</a>
        </div>
      </div>
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-bold mb-4">Reviews</h2>
        {reviews.map((review) => (
          <div key={review.id} className="border-b border-gray-200 py-4 last:border-b-0">
            <div className="flex items-center mb-2">
              <Star className="text-yellow-400 mr-1" size={16} />
              <span className="font-semibold">{review.rating.toFixed(1)}</span>
            </div>
            <p className="text-gray-800 mb-2">{review.comment}</p>
            <div className="text-sm text-gray-600">
              <span className="font-semibold">{review.user}</span> - {review.date}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

