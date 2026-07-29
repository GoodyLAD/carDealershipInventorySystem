export interface Vehicle {
  id: string;
  make: string;
  model: string;
  category: string;
  year: number;
  price: number;
  quantity: number;
  imageUrl?: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface User {
  id: string;
  email: string;
  name: string;
  role: 'USER' | 'ADMIN';
}

export interface AuthResponse {
  message: string;
  token: string;
  user: User;
}

export interface SearchFilters {
  query: string;
  make: string;
  model: string;
  category: string;
  minPrice: string;
  maxPrice: string;
}
