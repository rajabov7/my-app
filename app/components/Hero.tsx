import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="w-full bg-white py-16">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6">
        
        {/* LEFT TEXT */}
        <div className="w-full md:w-1/2 space-y-6">
          <h1 className="text-7xl font-black text-black leading-tight">
            FIND CLOTHES THAT MATCHES YOUR STYLE
          </h1>

          <p className="text-gray-600 text-lg">
          Browse through our diverse range of meticulously crafted garments, designed to bring out your individuality and cater to your sense of style.
          </p>

          <Link
            href="/shop"
            className="inline-block bg-black text-white px-8 py-3 rounded-full font-semibold"
          >
            Shop Now
          </Link>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 pt-6">
            <div>
              <h2 className="text-3xl font-black text-black">200+</h2>
              <p className="text-gray-600">International Brands</p>
            </div>

            <div>
              <h2 className="text-3xl font-black text-black">2,000+</h2>
              <p className="text-gray-600">High-Quality Products</p>
            </div>

            <div>
              <h2 className="text-3xl font-black text-black">30,000+</h2>
              <p className="text-gray-600">Happy Customers</p>
            </div>
          </div>
        </div>

        {/* RIGHT IMAGE */}
        <div className="relative w-full md:w-1/2 mt-12 md:mt-0 flex justify-center">
          <Image
            src="/heroimg1.png"
            alt="models"
            width={480}
            height={600}
            className="rounded-xl"
          />

          {/* Top-left small star */}
          <Image
            src="/heroimg2.png"
            alt="star small"
            width={60}
            height={60}
            className="absolute top-60 left-[65px]"
          />

          {/* Right large star */}
          <Image
            src="/heroimg2.png"
            alt="star big"
            width={80}
            height={80}
            className="absolute bottom-100 right-[50px]"
          />
        </div>
      </div>
    </section>
  );
}
