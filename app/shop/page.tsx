import ProductDetails from "./components/ProductDetails";
import ReviewsSection from "./components/ReviewsSection";
import TopSellingSection from "./components/TopSellingSection";

export default function ShopPage() {
  return (
    <div className="p-10">
      {" "}
    
     
      <div className="py-10">
      <ProductDetails />
      <ReviewsSection />
      <TopSellingSection />
    </div>
    </div>
    
  );
}
