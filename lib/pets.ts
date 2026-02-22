export interface Pet {
  id: string
  name: string
  type: 'dog' | 'cat' | 'bird' | 'small-animal'
  breed: string
  age: string
  price: number
  location: string
  description: string
  image: string
  seller: {
    name: string
    verified: boolean
    rating: number
  }
  characteristics: string[]
}

// Mock database - in production this would be a real database
const pets: Pet[] = [
  {
    id: '1',
    name: 'Luna',
    type: 'dog',
    breed: 'Golden Retriever',
    age: '8 weeks',
    price: 1200,
    location: 'San Francisco, CA',
    description: 'Beautiful golden retriever puppy with a gentle temperament. Comes from champion bloodlines, fully vaccinated and dewormed. Perfect family dog.',
    image: 'https://images.unsplash.com/photo-1633722715463-d30f4f325e24?w=800',
    seller: {
      name: 'Golden Valley Kennels',
      verified: true,
      rating: 4.9
    },
    characteristics: ['Vaccinated', 'Health Guarantee', 'Microchipped']
  },
  {
    id: '2',
    name: 'Max',
    type: 'dog',
    breed: 'German Shepherd',
    age: '12 weeks',
    price: 1500,
    location: 'Austin, TX',
    description: 'Loyal and intelligent German Shepherd puppy. Great for families and protection. Already showing excellent training potential.',
    image: 'https://images.unsplash.com/photo-1568572933382-74d440642117?w=800',
    seller: {
      name: 'Texas K9 Breeders',
      verified: true,
      rating: 4.8
    },
    characteristics: ['Vaccinated', 'Trained', 'Pedigree']
  },
  {
    id: '3',
    name: 'Mittens',
    type: 'cat',
    breed: 'British Shorthair',
    age: '10 weeks',
    price: 800,
    location: 'New York, NY',
    description: 'Adorable British Shorthair kitten with plush coat. Very affectionate and playful. Litter trained and socialized.',
    image: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?w=800',
    seller: {
      name: 'Empire Cat Haven',
      verified: true,
      rating: 5.0
    },
    characteristics: ['Vaccinated', 'Litter Trained', 'Health Guarantee']
  },
  {
    id: '4',
    name: 'Charlie',
    type: 'dog',
    breed: 'French Bulldog',
    age: '6 weeks',
    price: 2500,
    location: 'Los Angeles, CA',
    description: 'Rare blue French Bulldog puppy. Excellent health, great personality. Perfect for apartment living.',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=800',
    seller: {
      name: 'LA Frenchie Club',
      verified: true,
      rating: 4.9
    },
    characteristics: ['Vaccinated', 'Health Guarantee', 'Rare Color']
  },
  {
    id: '5',
    name: 'Whiskers',
    type: 'cat',
    breed: 'Maine Coon',
    age: '14 weeks',
    price: 1000,
    location: 'Seattle, WA',
    description: 'Majestic Maine Coon kitten. One of the largest cat breeds, gentle giant personality. Great with kids.',
    image: 'https://images.unsplash.com/photo-1571566882372-1598d88abd90?w=800',
    seller: {
      name: 'Pacific Northwest Felines',
      verified: true,
      rating: 4.7
    },
    characteristics: ['Vaccinated', 'Microchipped', 'Pedigree']
  },
  {
    id: '6',
    name: 'Buddy',
    type: 'dog',
    breed: 'Labrador Retriever',
    age: '9 weeks',
    price: 1100,
    location: 'Denver, CO',
    description: 'Energetic yellow lab puppy. Perfect for active families. Comes from hunting lines but makes a great family pet.',
    image: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=800',
    seller: {
      name: 'Rocky Mountain Dogs',
      verified: true,
      rating: 4.8
    },
    characteristics: ['Vaccinated', 'Health Guarantee', 'Champion Lines']
  },
  {
    id: '7',
    name: 'Bella',
    type: 'cat',
    breed: 'Siamese',
    age: '8 weeks',
    price: 700,
    location: 'Miami, FL',
    description: 'Vocal and affectionate Siamese kitten. Beautiful blue eyes and traditional coloring. Very social and loves attention.',
    image: 'https://images.unsplash.com/photo-1513360371669-4adf3dd7dff8?w=800',
    seller: {
      name: 'Tropical Tails',
      verified: true,
      rating: 4.9
    },
    characteristics: ['Vaccinated', 'Litter Trained', 'Social']
  },
  {
    id: '8',
    name: 'Rocky',
    type: 'dog',
    breed: 'Rottweiler',
    age: '10 weeks',
    price: 1400,
    location: 'Chicago, IL',
    description: 'Strong and loyal Rottweiler puppy. Great guard dog potential with proper training. Good with family.',
    image: 'https://images.unsplash.com/photo-1567752881298-894bb81f9379?w=800',
    seller: {
      name: 'Windy City Kennels',
      verified: true,
      rating: 4.7
    },
    characteristics: ['Vaccinated', 'Health Guarantee', 'Pedigree']
  }
]

export function getAllPets(): Pet[] {
  return pets
}

export function getPetById(id: string): Pet | undefined {
  return pets.find(pet => pet.id === id)
}

export function getPetsByType(type: Pet['type']): Pet[] {
  return pets.filter(pet => pet.type === type)
}
