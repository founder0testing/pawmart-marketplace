import Link from 'next/link'
import { Search, Heart, Shield, Users } from 'lucide-react'
import PetCard from '@/components/PetCard'
import { getAllPets } from '@/lib/pets'

export default function Home() {
  const featuredPets = getAllPets().slice(0, 6)

  return (
    <main className="min-h-screen">
      {/* Header */}
      <header className="border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Heart className="h-8 w-8 text-pink-500 fill-pink-500" />
              <span className="text-2xl font-bold">PawMart</span>
            </div>
            <nav className="hidden md:flex space-x-8">
              <Link href="/" className="text-gray-700 hover:text-gray-900">Browse Pets</Link>
              <Link href="#" className="text-gray-700 hover:text-gray-900">List a Pet</Link>
              <Link href="#" className="text-gray-700 hover:text-gray-900">About</Link>
            </nav>
            <button className="bg-pink-500 text-white px-6 py-2 rounded-lg hover:bg-pink-600">
              Sign In
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-b from-pink-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
            Find Your Perfect Pet
          </h1>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Connect with verified breeders and shelters. Thousands of pets looking for loving homes.
          </p>

          {/* Search Bar */}
          <div className="max-w-2xl mx-auto">
            <div className="flex items-center bg-white rounded-full shadow-lg p-2">
              <Search className="h-5 w-5 text-gray-400 ml-4" />
              <input
                type="text"
                placeholder="Search by breed, location, or type..."
                className="flex-1 px-4 py-3 outline-none"
              />
              <button className="bg-pink-500 text-white px-8 py-3 rounded-full hover:bg-pink-600">
                Search
              </button>
            </div>
          </div>

          {/* Quick Filters */}
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <button className="px-6 py-2 bg-white rounded-full shadow hover:shadow-md">🐕 Dogs</button>
            <button className="px-6 py-2 bg-white rounded-full shadow hover:shadow-md">🐈 Cats</button>
            <button className="px-6 py-2 bg-white rounded-full shadow hover:shadow-md">🐦 Birds</button>
            <button className="px-6 py-2 bg-white rounded-full shadow hover:shadow-md">🐰 Small Animals</button>
          </div>
        </div>
      </section>

      {/* Trust Badges */}
      <section className="py-12 bg-white border-y">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center">
              <Shield className="h-12 w-12 text-pink-500 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Verified Sellers</h3>
              <p className="text-gray-600">All breeders and shelters are verified and background-checked</p>
            </div>
            <div className="flex flex-col items-center">
              <Heart className="h-12 w-12 text-pink-500 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Health Guaranteed</h3>
              <p className="text-gray-600">Every pet comes with health records and guarantees</p>
            </div>
            <div className="flex flex-col items-center">
              <Users className="h-12 w-12 text-pink-500 mb-3" />
              <h3 className="font-semibold text-lg mb-2">Support Network</h3>
              <p className="text-gray-600">Join our community of 50,000+ pet parents</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Pets */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Featured Pets</h2>
            <Link href="/pets" className="text-pink-500 hover:text-pink-600 font-medium">
              View All →
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredPets.map((pet) => (
              <PetCard key={pet.id} pet={pet} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-pink-500 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">Have a pet to rehome?</h2>
          <p className="text-xl mb-8 text-pink-100">
            List your pet for free and connect with verified adopters in your area
          </p>
          <button className="bg-white text-pink-500 px-8 py-4 rounded-lg font-semibold text-lg hover:bg-pink-50">
            List Your Pet
          </button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="h-6 w-6 text-pink-500 fill-pink-500" />
                <span className="text-white text-xl font-bold">PawMart</span>
              </div>
              <p className="text-sm">Finding forever homes, one pet at a time.</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Browse</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#">Dogs</Link></li>
                <li><Link href="#">Cats</Link></li>
                <li><Link href="#">Birds</Link></li>
                <li><Link href="#">Small Animals</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#">About Us</Link></li>
                <li><Link href="#">Contact</Link></li>
                <li><Link href="#">Trust & Safety</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-4">Legal</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="#">Privacy Policy</Link></li>
                <li><Link href="#">Terms of Service</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-sm">
            © 2024 PawMart. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
