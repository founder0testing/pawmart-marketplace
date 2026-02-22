import Link from 'next/link'
import { MapPin, Star } from 'lucide-react'
import type { Pet } from '@/lib/pets'

export default function PetCard({ pet }: { pet: Pet }) {
  return (
    <Link href={`/pets/${pet.id}`}>
      <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow cursor-pointer">
        <div className="relative h-64">
          <img
            src={pet.image}
            alt={pet.name}
            className="w-full h-full object-cover"
          />
          {pet.seller.verified && (
            <div className="absolute top-3 right-3 bg-green-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
              ✓ Verified
            </div>
          )}
        </div>

        <div className="p-4">
          <div className="flex items-start justify-between mb-2">
            <div>
              <h3 className="text-xl font-bold text-gray-900">{pet.name}</h3>
              <p className="text-gray-600 text-sm">{pet.breed}</p>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-pink-500">${pet.price}</p>
            </div>
          </div>

          <div className="flex items-center text-gray-600 text-sm mb-3">
            <MapPin className="h-4 w-4 mr-1" />
            {pet.location}
          </div>

          <div className="flex items-center justify-between pt-3 border-t">
            <div className="flex items-center text-sm text-gray-600">
              <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
              {pet.seller.rating} · {pet.seller.name}
            </div>
            <span className="text-sm text-gray-500">{pet.age}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
