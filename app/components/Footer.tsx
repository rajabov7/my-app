"use client";

import Image from "next/image";

export default function Footer() {
  return (
    <footer className="w-full bg-[#F0F0F0] pt-40 pb-16 relative">

      {/* NEWSLETTER BLACK BANNER */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1240px] h-[180px] bg-black rounded-3xl px-10 py-10 flex items-center justify-between">
        <h2 className="text-white text-4xl font-black leading-tight">
          STAY UPTO DATE ABOUT <br /> OUR LATEST OFFERS
        </h2>

        <div className="flex flex-col gap-4 w-full max-w-sm">
          <div className="flex items-center bg-white text-black px-4 py-3 rounded-full">
            <img src="/Frame (1).png" alt="mail" width={20} height={20} className="mr-3" />
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-transparent outline-none"
            />
          </div>

          <button className="bg-white text-black py-3 rounded-full font-semibold hover:bg-gray-200 transition">
            Subscribe to Newsletter
          </button>
        </div>
      </div>

      {/* MAIN FOOTER — 1280px container */}
      <div className="mx-auto pt-30" style={{ width: '1280px' }}>
        <div className="flex justify-start items-start">

          {/* SHOP.CO */}
          <div style={{ width: '300px' }} className="flex-shrink-0 ">
            <h1 className="text-4xl font-black mb-4 text-black">SHOP.CO</h1>
            <p className="text-gray-600 mb-6">
              We have clothes that suit your style and which youre proud to wear.
              From women to men.
            </p>
            <div className="flex items-center gap-4">
              <Image src="/1.png" alt="tw" width={32} height={32} />
              <Image src="/2.png" alt="fb" width={32} height={32} />
              <Image src="/3.png" alt="ig" width={32} height={32} />
              <Image src="/4.png" alt="gh" width={32} height={32} />
            </div>
          </div>

          {/* 4 Columns */}
          <div className="flex gap-6 ml-20">
            <div style={{ width: '200px' }}>
              <h3 className="font-bold text-black mb-4 ">COMPANY</h3>
              <ul className="flex flex-col gap-2 text-gray-700">
                <li>About</li>
                <li>Features</li>
                <li>Works</li>
                <li>Career</li>
              </ul>
            </div>

            <div style={{ width: '200px' }}>
              <h3 className="font-bold text-black mb-4">HELP</h3>
              <ul className="flex flex-col gap-2 text-gray-700">
                <li>Customer Support</li>
                <li>Delivery Details</li>
                <li>Terms & Conditions</li>
                <li>Privacy Policy</li>
              </ul>
            </div>

            <div style={{ width: '200px' }}>
              <h3 className="font-bold text-black mb-4">FAQ</h3>
              <ul className="flex flex-col gap-2 text-gray-700">
                <li>Account</li>
                <li>Manage Deliveries</li>
                <li>Orders</li>
                <li>Payments</li>
              </ul>
            </div>

            <div style={{ width: '200px' }}>
              <h3 className="font-bold text-black mb-4">RESOURCES</h3>
              <ul className="flex flex-col gap-2 text-gray-700">
                <li>Free eBooks</li>
                <li>Development Tutorial</li>
                <li>How to - Blog</li>
                <li>Youtube Playlist</li>
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* BOTTOM LINE */}
      <div className="mx-auto mt-16 pt-8 flex items-center justify-between border-t border-gray-300" style={{ width: '1280px' }}>
        <p className="text-gray-600 text-sm">
          Shop.co © 2000-2023, All Rights Reserved
        </p>
        <div className="flex items-center gap-4">
          <Image src="/Badge.png" width={50} height={30} alt="visa" />
          <Image src="/Badge (1).png" width={50} height={30} alt="mastercard" />
          <Image src="/Badge.png" width={50} height={30} alt="paypal" />
          <Image src="/Badge (1).png" width={50} height={30} alt="apple pay" />
          <Image src="/Badge.png" width={50} height={30} alt="google pay" />
        </div>
      </div>
    </footer>
  );
}
