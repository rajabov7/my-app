import Hero from "./components/Hero";
import Brands from "./components/Brands";
import ProductCard from "./components/ProductCard";
import TopSelling from "./components/TopSelling";
import HappyCustomers from "./components/HappyCustomers";

export default function HomePage() {
  return (
    <div>
      <Hero />
      <Brands />
      <ProductCard />
      <TopSelling />
      <HappyCustomers />
    </div>
  );
}
