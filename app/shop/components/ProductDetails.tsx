"use client";
import Image from "next/image";
import { useState } from "react";

export default function ProductDetails() {
  const [count, setCount] = useState(1);

  const increment = () => setCount(count + 1);
  const decrement = () => count > 1 && setCount(count - 1);

  const smallImages = ["/image 1.png", "/image 1.png", "/image 6@2x.png"];

  return (
    <div className="w-full max-w-[1240px] mx-auto py-10 flex gap-10 bg-white">
      {/* Left side images */}
      <div className="flex gap-6">
        {/* Small images */}
        <div className="flex flex-col gap-4">
          {smallImages.map((img, i) => (
            <div
              key={i}
              className="w-[120px] h-[120px] rounded-xl border cursor-pointer overflow-hidden bg-white"
            >
              <Image
                src={img}
                alt="small"
                width={120}
                height={120}
                className="object-cover"
              />
            </div>
          ))}
        </div>

        {/* Main big image */}
        <div className="w-[600px] h-[600px] rounded-2xl border overflow-hidden bg-white">
          <Image
            src="/image 1.png"
            alt="main"
            width={600}
            height={600}
            className="object-cover"
          />
        </div>
      </div>

      {/* Right side info */}
      <div className="flex-1 text-black">
        <h1 className="text-4xl font-extrabold text-black">
          ONE LIFE GRAPHIC T-SHIRT
        </h1>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-2">
          <span className="text-yellow-500 text-xl">★★★★★</span>
          <p className="text-gray-700 text-sm">4.5/5</p>
        </div>

        {/* Price */}
        <div className="flex items-center gap-4 mt-4">
          <p className="text-3xl font-bold text-black">$260</p>
          <p className="text-2xl line-through text-gray-400">$300</p>
          <p className="bg-red-100 text-red-500 px-3 py-1 rounded-full text-sm">
            -40%
          </p>
        </div>

        {/* Description */}
        <p className="text-gray-700 mt-4 max-w-[450px]">
          This graphic t-shirt which is perfect for any occasion. Crafted from a
          soft and breathable fabric, it offers superior comfort and style.
        </p>

        <hr className="my-6" />

        {/* Colors */}
        <p className="font-semibold mb-3 text-black">Select Colors</p>
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full border-2 border-black bg-[#5A4A2F]"></div>
          <div className="w-8 h-8 rounded-full bg-[#2F3C32]"></div>
          <div className="w-8 h-8 rounded-full bg-[#2C2F4A]"></div>
        </div>

        <hr className="my-6" />

        {/* Size */}
        <p className="font-semibold mb-3 text-black">Choose Size</p>
        <div className="flex gap-4">
          {["Small", "Medium", "Large", "X-Large"].map((s, i) => (
            <div
              key={i}
              className={`px-6 py-2 rounded-full border cursor-pointer 
                ${
                  s === "Large"
                    ? "bg-black text-white border-black"
                    : "bg-gray-100 text-black"
                }`}
            >
              {s}
            </div>
          ))}
        </div>

        <hr className="my-6" />

        {/* Count + Add to Cart */}
        <div className="flex items-center gap-6">
          {/* Counter */}
          <div className="flex items-center gap-6 bg-gray-100 px-6 py-3 rounded-full">
            <button onClick={decrement} className="text-2xl font-bold text-black">
              –
            </button>
            <span className="text-xl text-black">{count}</span>
            <button onClick={increment} className="text-2xl font-bold text-black">
              +
            </button>
          </div>

          {/* Add to cart */}
          <button
  style={{ color: "#ffffff" }}
  className="bg-black px-16 py-4 rounded-full text-lg font-semibold"
>
  Add to Cart
</button>

        </div>
      </div>
    </div>
  );
}
