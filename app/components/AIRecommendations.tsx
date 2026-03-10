'use client'

import { useState, useEffect } from 'react'
import FoodSpotCard from './FoodSpotCard'

export default function AIRecommendations() {
  const [recommendations, setRecommendations] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchRecommendations = async (lat: number, lng: number) => {
      try {
        const response = await fetch(`/api/ai-recommendations?lat=${lat}&lng=${lng}`)
        if (!response.ok) throw new Error('Network response was not ok')
        const data = await response.json()
        setRecommendations(data.recommendations || [])
      } catch (err) {
        setError('Failed to load recommendations')
        console.error(err)
      } finally {
        setLoading(false)
      }
    }

    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          fetchRecommendations(position.coords.latitude, position.coords.longitude)
        },
        (err) => {
          console.error("Error getting location:", err)
          // Fallback location just in case the user denies location or it fails
          fetchRecommendations(11.0168, 76.9558)
        }
      )
    } else {
      console.log("Geolocation is not supported by this browser.")
      fetchRecommendations(11.0168, 76.9558)
    }
  }, [])

  if (loading) return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
      <p className="text-gray-600 animate-pulse">Finding the best spots near you...</p>
    </div>
  )

  if (error) return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
      <p className="text-red-500">{error}</p>
    </div>
  )

  if (recommendations.length === 0) return null

  return (
    <div className="mb-8">
      <h2 className="text-xl font-semibold mb-4">Recommended for You</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {recommendations.map((spot) => (
          <FoodSpotCard key={spot.id} foodSpot={spot} />
        ))}
      </div>
    </div>
  )
}
