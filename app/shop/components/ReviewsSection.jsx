import Image from "next/image";
import React from "react";

export default function ReviewsSection() {
  return (
    <section className="w-full py-16 bg-white">
      <div className="max-w-[1240px] mx-auto px-4">
        
        {/* Top Tabs */}
        <div className="flex justify-between mb-10">
          <button className="relative flex-1 text-center pb-2">
            <span className="text-gray-500">Product Details</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-400"></span>
          </button>
          <button className="relative flex-1 text-center pb-2">
            <span className="text-black font-medium">Rating & Reviews</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-black"></span>
          </button>
          <button className="relative flex-1 text-center pb-2">
            <span className="text-gray-500">FAQs</span>
            <span className="absolute bottom-0 left-0 w-full h-0.5 bg-gray-400"></span>
          </button>
        </div>

        {/* All Reviews + Filters */}
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-2xl font-bold text-black">
            All Reviews <span className="text-gray-500 ">(451)</span>
          </h2>

          <div className="flex items-center gap-4">
            {/* Filter Icon PNG */}
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-full">
              <Image src="/Frame 19.png" alt="filter" width={30} height={20} />
             
            </button>

            {/* Latest Dropdown */}
            <button
              className="flex items-center gap-2 px-6 py-2 bg-gray-100 rounded-full font-medium"
              style={{ color: "#000000" }} // qora rang
            >
              Latest ▼
            </button>

            {/* Write Review */}
            <button className="px-6 py-2 bg-black text-white rounded-full font-semibold">
              Write a Review
            </button>
          </div>
        </div>

        {/* Review Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">

          {/* Card 1 */}
          <div className="border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/Star 3.png" alt="star" width={20} height={20} />
              ))}
            </div>
            <h3 className="text-lg font-bold text-black">Samantha D. <span className="text-green-500">✔</span></h3>
            <p className="text-gray-700 mt-2">
              I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, voluptatibus....
            </p>
            <p className="text-gray-500 text-sm mt-4">Posted on August 14, 2023</p>
          </div>
          <div className="border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/Star 3.png" alt="star" width={20} height={20} />
              ))}
            </div>
            <h3 className="text-lg font-bold text-black">Alex M. <span className="text-green-500">✔</span></h3>
            <p className="text-gray-700 mt-2">
              The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus, amet....
            </p>
            <p className="text-gray-500 text-sm mt-4">Posted on August 15, 2023</p>
          </div>

          {/* Card 2 */}
          <div className="border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/Star 3.png" alt="star" width={20} height={20} />
              ))}
            </div>
            <h3 className="text-lg font-bold text-black">Alex M. <span className="text-green-500">✔</span></h3>
            <p className="text-gray-700 mt-2">
              The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus, amet....
            </p>
            <p className="text-gray-500 text-sm mt-4">Posted on August 15, 2023</p>
          </div>
          <div className="border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/Star 3.png" alt="star" width={20} height={20} />
              ))}
            </div>
            <h3 className="text-lg font-bold text-black">Samantha D. <span className="text-green-500">✔</span></h3>
            <p className="text-gray-700 mt-2">
              I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, voluptatibus....
            </p>
            <p className="text-gray-500 text-sm mt-4">Posted on August 14, 2023</p>
          </div>
          <div className="border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/Star 3.png" alt="star" width={20} height={20} />
              ))}
            </div>
            <h3 className="text-lg font-bold text-black">Alex M. <span className="text-green-500">✔</span></h3>
            <p className="text-gray-700 mt-2">
              The t-shirt exceeded my expectations! The colors are vibrant and the print quality is top-notch Lorem ipsum dolor sit amet, consectetur adipisicing elit. Voluptatibus, amet....
            </p>
            <p className="text-gray-500 text-sm mt-4">Posted on August 15, 2023</p>
          </div>
          <div className="border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-1 mb-3">
              {[...Array(5)].map((_, i) => (
                <Image key={i} src="/Star 3.png" alt="star" width={20} height={20} />
              ))}
            </div>
            <h3 className="text-lg font-bold text-black">Samantha D. <span className="text-green-500">✔</span></h3>
            <p className="text-gray-700 mt-2">
              I absolutely love this t-shirt! The design is unique and the fabric feels so comfortable Lorem ipsum dolor sit amet consectetur adipisicing elit. Vel, voluptatibus....
            </p>
            <p className="text-gray-500 text-sm mt-4">Posted on August 14, 2023</p>
          </div>

        </div>

        {/* Load More Button */}
        <div className="flex justify-center mt-12">
          <button
          style={{ color: "#000000" }}  className="px-10 py-3 border border-black text-black rounded-full hover:text-white transition">
            Load More Reviews
          </button>
        </div>
      </div>
    </section>
  );
}
