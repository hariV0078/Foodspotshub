'use client'

import { useState, useEffect } from 'react'
import { GoogleMap, LoadScript, Marker, InfoWindow } from '@react-google-maps/api'
import { dummyFoodSpots } from '../data/dummyData'
import { Select } from '../../components/ui/select'

const mapContainerStyle = {
  width: '100%',
  height: '400px'
}

const center = {
  lat: 40.7128,
  lng: -74.0060
}

const cuisines = ['All', 'American', 'Japanese', 'Italian']
const ratings = ['All', '4+', '4.5+']

export default function MapPage() {
  const [selectedSpot, setSelectedSpot] = useState(null)
  const [filteredSpots, setFilteredSpots] = useState(dummyFoodSpots)
  const [cuisineFilter, setCuisineFilter] = useState('All')
  const [ratingFilter, setRatingFilter] = useState('All')

  useEffect(() => {
    let filtered = dummyFoodSpots

    if (cuisineFilter !== 'All') {
      filtered = filtered.filter(spot => spot.cuisine === cuisineFilter)
    }

    if (ratingFilter !== 'All') {
      const minRating = parseFloat(ratingFilter)
      filtered = filtered.filter(spot => spot.rating >= minRating)
    }

    setFilteredSpots(filtered)
  }, [cuisineFilter, ratingFilter])

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Food Spots Map</h1>
      <div className="flex space-x-4 mb-4">
        <Select
          value={cuisineFilter}
          onValueChange={setCuisineFilter}
          options={cuisines.map(cuisine => ({ value: cuisine, label: cuisine }))}
          placeholder="Filter by cuisine"
        />
        <Select
          value={ratingFilter}
          onValueChange={setRatingFilter}
          options={ratings.map(rating => ({ value: rating, label: rating }))}
          placeholder="Filter by rating"
        />
      </div>
      <LoadScript googleMapsApiKey={process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY}>
        <GoogleMap
          mapContainerStyle={mapContainerStyle}
          center={center}
          zoom={13}
        >
          {filteredSpots.map((spot) => (
            <Marker
              key={spot.id}
              position={{ lat: spot.lat, lng: spot.lng }}
              onClick={() => setSelectedSpot(spot)}
            />
          ))}

          {selectedSpot && (
            <InfoWindow
              position={{ lat: selectedSpot.lat, lng: selectedSpot.lng }}
              onCloseClick={() => setSelectedSpot(null)}
            >
              <div>
                <h2 className="font-semibold">{selectedSpot.name}</h2>
                <p>{selectedSpot.cuisine}</p>
                <p>Rating: {selectedSpot.rating}</p>
              </div>
            </InfoWindow>
          )}
        </GoogleMap>
      </LoadScript>
    </div>
  )
}

