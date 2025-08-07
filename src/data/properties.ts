export interface Property {
  id: string;
  title: string;
  price: string;
  area: string;
  beds: number;
  baths: number;
  location: string;
  image: string;
  images: string[];
  description: string;
  features: string[];
  type: 'house' | 'apartment' | 'villa';
  status: 'available' | 'sold' | 'pending';
  yearBuilt: number;
  lotSize?: string;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Modern Frame House',
    price: 'From $150,000',
    area: '77m²',
    beds: 2,
    baths: 2,
    location: 'Woodland Hills',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'A beautiful modern frame house featuring contemporary design and eco-friendly materials. Perfect for small families looking for comfort and style.',
    features: ['Modern Kitchen', 'Hardwood Floors', 'Energy Efficient', 'Garden View', 'Parking Space'],
    type: 'house',
    status: 'available',
    yearBuilt: 2024,
    lotSize: '500m²'
  },
  {
    id: '2',
    title: 'Contemporary Frame House',
    price: 'From $200,000',
    area: '94m²',
    beds: 3,
    baths: 2,
    location: 'Riverside',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Spacious contemporary home with open floor plan and premium finishes. Features large windows and modern amenities throughout.',
    features: ['Open Floor Plan', 'Large Windows', 'Premium Finishes', 'Master Suite', 'Two-Car Garage'],
    type: 'house',
    status: 'available',
    yearBuilt: 2024,
    lotSize: '650m²'
  },
  {
    id: '3',
    title: 'Premium Frame House',
    price: 'From $120,000',
    area: '65m²',
    beds: 2,
    baths: 1,
    location: 'Mountain View',
    image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Cozy premium frame house perfect for first-time buyers. Efficient design with quality materials and modern conveniences.',
    features: ['Efficient Design', 'Quality Materials', 'Modern Kitchen', 'Covered Patio', 'Storage Space'],
    type: 'house',
    status: 'available',
    yearBuilt: 2024,
    lotSize: '400m²'
  },
  {
    id: '4',
    title: 'Luxury Frame House',
    price: 'From $180,000',
    area: '60m²',
    beds: 2,
    baths: 2,
    location: 'Forest Lake',
    image: 'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Luxury compact home with high-end finishes and smart home technology. Perfect blend of comfort and sophistication.',
    features: ['Smart Home Tech', 'High-End Finishes', 'Luxury Bathroom', 'Designer Kitchen', 'Landscaped Yard'],
    type: 'house',
    status: 'available',
    yearBuilt: 2024,
    lotSize: '450m²'
  },
  {
    id: '5',
    title: 'Executive Villa',
    price: 'From $350,000',
    area: '150m²',
    beds: 4,
    baths: 3,
    location: 'Hillcrest',
    image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Stunning executive villa with panoramic views and premium amenities. Perfect for luxury living and entertaining.',
    features: ['Panoramic Views', 'Premium Amenities', 'Home Office', 'Wine Cellar', 'Three-Car Garage'],
    type: 'villa',
    status: 'available',
    yearBuilt: 2024,
    lotSize: '1000m²'
  },
  {
    id: '6',
    title: 'Urban Apartment',
    price: 'From $95,000',
    area: '55m²',
    beds: 1,
    baths: 1,
    location: 'Downtown',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    images: [
      'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800'
    ],
    description: 'Modern urban apartment in the heart of downtown. Perfect for young professionals and city living enthusiasts.',
    features: ['City Views', 'Modern Appliances', 'Balcony', 'Gym Access', 'Concierge Service'],
    type: 'apartment',
    status: 'available',
    yearBuilt: 2024
  }
];

export const portfolioProjects = [
  {
    id: '1',
    title: 'Riverside Estate',
    image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2023,
    location: 'Riverside',
    type: 'Residential Complex'
  },
  {
    id: '2',
    title: 'Mountain View Homes',
    image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2023,
    location: 'Mountain View',
    type: 'Single Family Homes'
  },
  {
    id: '3',
    title: 'Forest Lake Community',
    image: 'https://images.pexels.com/photos/1571453/pexels-photo-1571453.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2022,
    location: 'Forest Lake',
    type: 'Community Development'
  },
  {
    id: '4',
    title: 'Urban Lofts',
    image: 'https://images.pexels.com/photos/1571471/pexels-photo-1571471.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2022,
    location: 'Downtown',
    type: 'Urban Development'
  },
  {
    id: '5',
    title: 'Hillcrest Villas',
    image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2021,
    location: 'Hillcrest',
    type: 'Luxury Villas'
  },
  {
    id: '6',
    title: 'Suburban Homes',
    image: 'https://images.pexels.com/photos/1457842/pexels-photo-1457842.jpeg?auto=compress&cs=tinysrgb&w=800',
    year: 2021,
    location: 'Suburban Area',
    type: 'Family Homes'
  }
];