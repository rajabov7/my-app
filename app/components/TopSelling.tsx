"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getTopSelling } from "@/app/services/api";
import { setTopSelling } from "../redux/slices/productsSlice";
import { addToCart } from "../redux/slices/cartSlice";
import BrowseStyle from "./BrowseStyle";

import Link from "next/link";
import Image from "next/image";
import { ShoppingCart } from "lucide-react";

interface Product {
  id: number;
  title: string;
  price: number;
  image: string;
}

export default function TopSelling() {
  const dispatch = useDispatch();
  const topSelling = useSelector((state: any) => state.products.topSelling);

  // 4 ta local rasm
  const localImages = [
    "/Frame 32 (1).png",
    "/Frame 33 (1).png",
    "/Frame 34 (1).png",
    "/Frame 38 (1).png",
  ];

  const starSrc = "/Star 3.png";

  useEffect(() => {
    async function load() {
      const data = await getTopSelling();

      const updated = data.map((item: Product, index: number) => ({
        ...item,
        image: localImages[index] || item.image,
      }));

      dispatch(setTopSelling(updated));
    }
    load();
  }, [dispatch]);

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        {/* Title */}
        <h1 className="text-5xl font-black text-center text-black mb-16">
          TOP SELLING
        </h1>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-12">
          {topSelling.map((item: Product, index: number) => (
            <div key={item.id} className="group">
              {/* Card */}
              <Link href={`/shop/${item.id}`}>
                <div className="bg-[#f3f3f3] rounded-2xl p-5 shadow-md hover:shadow-xl h-[360px] flex flex-col justify-between transition cursor-pointer">
                  {/* Image */}
                  <div className="relative h-48 w-full rounded-xl overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>

                  <div>
                    {/* Title */}
                    <h2 className="font-bold text-lg text-black mt-4 line-clamp-1">
                      {item.title}
                    </h2>

                    {/* Rating */}
                    <div className="flex items-center gap-1 my-2">
                      {[...Array(4)].map((_, idx) => (
                        <div key={idx} className="relative w-5 h-5">
                          <Image
                            src={starSrc}
                            alt="star"
                            fill
                            style={{ objectFit: "contain" }}
                          />
                        </div>
                      ))}
                      <span className="text-gray-700 text-sm ml-1">4.5/5</span>
                    </div>

                    {/* Price + chegirma (faqat 1-karta) */}
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-2xl font-black text-black">
                        ${item.price}
                      </span>

                      {index === 0 && (
                        <>
                          <span className="line-through text-gray-400 text-lg">
                            ${(item.price * 1.3).toFixed(0)}
                          </span>
                          <span className="bg-red-100 text-red-500 px-2 py-1 rounded-full text-xs">
                            -20%
                          </span>
                        </>
                      )}
                    </div>
                  </div>
                </div>
              </Link>

              {/* CART BUTTON */}
              <button
                onClick={() => dispatch(addToCart(item))}
                className="w-full flex items-center justify-center gap-2 bg-black text-white py-3 rounded-full mt-4 font-semibold hover:bg-gray-800 transition"
              >
                <ShoppingCart size={20} />
                Add to Cart
              </button>
            </div>
          ))}
        </div>

        {/* Shop Page Button */}
        <div className="text-center mt-16">
          <Link
            href="/shop"
            className="px-10 py-3 bg-black text-white rounded-full font-bold hover:bg-gray-800 transition"
          >
            Shop Page
          </Link>
        </div>
      </div>

      {/* BrowseStyle Component */}
      <BrowseStyle />
    </section>
  );
}
