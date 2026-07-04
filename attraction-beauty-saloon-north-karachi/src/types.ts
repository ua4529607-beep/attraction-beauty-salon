export interface Service {
  id: string;
  title: string;
  description: string;
  price: string;
  duration: string;
  category: 'Hair' | 'Makeup' | 'Facial' | 'Other';
  image: string;
  features: string[];
}

export interface Offer {
  id: string;
  title: string;
  description: string;
  originalPrice?: string;
  offerPrice: string;
  features: string[];
  freebies?: string[];
  image: string;
  tag: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'Hair' | 'Makeup' | 'Facial' | 'Bridal';
  image: string;
}

export interface Testimonial {
  id: string;
  name: string;
  comment: string;
  rating: number;
  date: string;
  treatment: string;
}

export interface Booking {
  id: string;
  name: string;
  phone: string;
  service: string;
  date: string;
  time: string;
  message?: string;
  status: 'Pending' | 'Confirmed';
  createdAt: string;
}
