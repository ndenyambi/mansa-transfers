export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  title: string;
  image: string;
  description: null | string;
  price: string;
  quantity: number;
  created_at: string;
  updated_at: string;
}

export interface SingleProduct extends Product {
  user: User;
}
