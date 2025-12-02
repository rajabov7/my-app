export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  image: string;
}

export async function getNewArrivals(): Promise<Product[]> {
  const res = await fetch("https://fakestoreapi.com/products?limit=4", {
    next: { revalidate: 60 }, 
  });
  if (!res.ok) throw new Error("Failed to fetch new arrivals");
  return res.json();
}

export async function getSingleProduct(id: number): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    next: { revalidate: 60 },
  });
  if (!res.ok) throw new Error(`Failed to fetch product ${id}`);
  return res.json();
}


export async function getTopSelling() {
  const res = await fetch("https://fakestoreapi.com/products?limit=4");
  return res.json();
}

