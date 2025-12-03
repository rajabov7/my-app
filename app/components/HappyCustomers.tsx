"use client";

import Image from "next/image";

export default function HappyCustomers() {
  const reviews = [
    {
      name: "Sarah M.",
      text: `I'm blown away by the quality and style of the clothes I received from Shop.co. From casual wear to elegant dresses, every piece I've bought has exceeded my expectations.`,
    },
    {
      name: "Alex K.",
      text: `Finding clothes that align with my personal style used to be a challenge until I discovered Shop.co. The range of options they offer is truly remarkable, catering to a variety of tastes and occasions.`,
    },
    {
      name: "James L.",
      text: `As someone who's always on the lookout for unique fashion pieces, I'm thrilled to have stumbled upon Shop.co. The selection of clothes is not only diverse but also on-point with the latest trends.`,
    },
  ];

  const starSrc = "/Star 3.png"; 
  const frameSrc = "/Frame.png"; 

  return (
    <section className="py-24 bg-white flex justify-center px-4">
      <div className="w-[1240px] mx-auto">
       
        <div className="flex items-center justify-between mb-12">
          <h1 className="text-5xl font-extrabold text-black">
            OUR HAPPY CUSTOMERS
          </h1>

          <div className="flex items-center gap-4">
            <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-xl">
              ←
            </button>
            <button className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-xl">
              →
            </button>
          </div>
        </div>

       
        <div className="grid grid-cols-3 gap-6">
          {reviews.map((item, i) => (
            <div
              key={i}
              className="p-8 bg-white border border-gray-200 rounded-2xl shadow-sm"
            >
       
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, idx) => (
                  <div key={idx} className="relative w-5 h-5">
                    <Image
                      src={starSrc}
                      alt="star"
                      fill
                      style={{ objectFit: "contain" }}
                    />
                  </div>
                ))}
              </div>

        
              <p className="text-xl font-semibold flex items-center gap-2 text-black">
                {item.name}
                <span className="relative w-5 h-5">
                  <Image
                    src={frameSrc}
                    alt="frame"
                    fill
                    style={{ objectFit: "contain" }}
                  />
                </span>
              </p>

              
              <p className="text-gray-600 mt-3 leading-relaxed text-[15px]">
                {item.text}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
