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

export interface SearchFilters {
  query: string;
  make: string;
  model: string;
  category: string;
  minPrice: string;
  maxPrice: string;
}

export interface PurchaseOrder {
  id: string;
  vehicleId: string;
  make: string;
  model: string;
  category: string;
  year: number;
  pricePaid: number;
  purchaseDate: string;
  invoiceNumber: string;
  registrationNumber: string;
  chassisNumber: string;
  rcDocUrl: string;
  insuranceUrl: string;
  nocFormUrl: string;
  salesReceiptUrl: string;
  imageUrl?: string;
  description?: string;
  specs: {
    engine: string;
    transmission: string;
    fuelType: string;
    seatingCapacity: number;
    mileage: string;
  };
}
