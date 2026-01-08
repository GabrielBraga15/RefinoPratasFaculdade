export type Product = {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  price: number;
  category: string;
  image_url: string;
  active: boolean;
  created_at: string;
  stock: number;
};
