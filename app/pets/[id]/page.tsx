import Link from 'next/link'
import { MapPin, Star, Heart, Shield, MessageCircle, ArrowLeft } from 'lucide-react'
import { getPetById } from '@/lib/pets'
import { notFound } from 'next/navigation'

export default function PetDetailPage({ params }: { params: { id: string } }) {
  const pet = getPetById(params.id)

  if (!pet) {
    notFound()
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-pink-500 fill-pink-500" />
              <span className="text-2xl font-bold">PawMart</span>
            </Link>
            <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
              Sign In
            </button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Link href="/" className="flex items-center text-gray-600 hover:text-gray-900 mb-6">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to all pets
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Image Gallery */}
          <div>
            <div className="bg-white rounded-lg overflow-hidden shadow-lg">
              <img
                src={pet.image}
                alt={pet.name}
                className="w-full h-[500px] object-cover"
              />
            </div>
          </div>

          {/* Pet Details */}
          <div>
            <div className="bg-white rounded-lg shadow-lg p-6 mb-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h1 className="text-4xl font-bold text-gray-900 mb-2">{pet.name}</h1>
                  <p className="text-xl text-gray-600">{pet.breed}</p>
                </div>
                <button className="p-3 rounded-full border-2 border-gray-200 hover:border-pink-500 hover:text-pink-500">
                  <Heart className="h-6 w-6" />
                </button>
              </div>

              <div className="flex items-center text-gray-600 mb-6">
                <MapPin className="h-5 w-5 mr-2" />
                {pet.location}
              </div>

              <div className="border-t border-b py-4 mb-6">
                <div className="flex items-center justify-between text-lg">
                  <span className="text-gray-600">Price</span>
                  <span className="text-4xl font-bold text-pink-500">${pet.price}</span>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600">Age</span>
                  <span className="font-semibold">{pet.age}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Type</span>
                  <span className="font-semibold capitalize">{pet.type.replace('-', ' ')}</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {pet.characteristics.map((char) => (
                  <span
                    key={char}
                    className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium"
                  >
                    ✓ {char}
                  </span>
                ))}
              </div>

              <div className="space-y-3">
                <button className="w-full bg-pink-500 text-white py-4 rounded-lg font-semibold text-lg hover:bg-pink-600 flex items-center justify-center">
                  <MessageCircle className="h-5 w-5 mr-2" />
                  Contact Seller
                </button>
                <button className="w-full border-2 border-pink-500 text-pink-500 py-4 rounded-lg font-semibold text-lg hover:bg-pink-50">
                  Schedule Visit
                </button>
              </div>
            </div>

            {/* Seller Info */}
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-xl font-bold mb-4">Seller Information</h3>
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="font-semibold text-lg">{pet.seller.name}</p>
                  <div className="flex items-center text-sm text-gray-600">
                    <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                    {pet.seller.rating} rating
                  </div>
                </div>
                {pet.seller.verified && (
                  <div className="flex items-center text-green-600">
                    <Shield className="h-5 w-5 mr-1" />
                    <span className="font-semibold">Verified</span>
                  </div>
                )}
              </div>
              <p className="text-sm text-gray-600">
                This seller has been verified by PawMart and has an excellent track record.
              </p>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mt-8 bg-white rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold mb-4">About {pet.name}</h2>
          <p className="text-gray-700 leading-relaxed">{pet.description}</p>
        </div>

        {/* Safety Tips */}
        <div className="mt-8 bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h3 className="text-xl font-bold text-blue-900 mb-3">Safety Tips</h3>
          <ul className="space-y-2 text-blue-800">
            <li>✓ Always meet the seller in person before purchasing</li>
            <li>✓ Ask for health records and vaccination certificates</li>
            <li>✓ Never send money without seeing the pet first</li>
            <li>✓ Report any suspicious activity to PawMart</li>
          </ul>
        </div>
      </div>
    </main>
  )
}
