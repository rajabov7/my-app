"use client";

import { useDispatch, useSelector } from "react-redux";
import { increment, decrement, removeFromCart } from "../redux/slices/cartSlice";

export default function CartPage() {
  const dispatch = useDispatch();
  const cart = useSelector((state: any) => state.cart.items);

  const subtotal = cart.reduce(
    (total: number, item: any) => total + item.price * item.quantity,
    0
  );

  const discount = subtotal * 0.2;
  const delivery = 15;
  const total = subtotal - discount + delivery;

  return (
    <div className="max-w-7xl mx-auto p-14">
      
      <h1 className="text-5xl font-extrabold mb-10 text-black">
        YOUR CART
      </h1>

      {cart.length === 0 && (
        <p className="text-lg text-gray-600">Your cart is empty.</p>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-10">
        
        {/* LEFT SIDE */}
        <div className="flex flex-col gap-6">
          {cart.map((item: any) => (
            <div
              key={item.id}
              className="flex items-start justify-between p-6 border rounded-2xl bg-white"
            >
              
              {/* IMG + INFO */}
              <div className="flex items-start gap-5">
                <img
                  src={item.image}
                  alt=""
                  className="w-24 h-24 object-cover rounded-xl"
                />

                <div>
                  {/* PRODUCT TITLE */}
                  <h2 className="text-xl font-bold text-black">
                    {item.name}
                  </h2>

                  {/* CATEGORY */}
                  {item.category && (
                    <p className="text-gray-600 text-sm mt-1">
                      Category: {item.category}
                    </p>
                  )}

                  {/* SIZE */}
                  {item.size && (
                    <p className="text-gray-600 text-sm mt-1">
                      Size: {item.size}
                    </p>
                  )}

                  {/* COLOR */}
                  {item.color && (
                    <p className="text-gray-600 text-sm">
                      Color: {item.color}
                    </p>
                  )}

                  <p className="text-2xl font-bold mt-4 text-black">
                    ${item.price * item.quantity}
                  </p>
                </div>
              </div>

              {/* RIGHT SIDE */}
              <div className="flex flex-col items-end gap-6">

                {/* DELETE ICON */}
                <button
                  onClick={() => dispatch(removeFromCart(item.id))}
                  className="mb-3"
                >
                  <img
                    src="/Frame (2).png"
                    alt="delete"
                    className="w-7 h-7 cursor-pointer"
                  />
                </button>

                {/* + / - BUTTONS */}
                <div className="flex items-center gap-4 bg-gray-100 px-6 py-2 rounded-full">
                <button
  onClick={() => dispatch(decrement(item.id))}
  className="text-xl font-bold"
  style={{ color: "#000" }}
>
  –
</button>

<span
  className="text-xl font-semibold"
  style={{ color: "#000" }}
>
  {item.quantity}
</span>

<button
  onClick={() => dispatch(increment(item.id))}
  className="text-xl font-bold"
  style={{ color: "#000" }}
>
  +
</button>

                </div>

              </div>
            </div>
          ))}
        </div>

        {/* ORDER SUMMARY */}
        <div className="border rounded-2xl p-8 h-fit bg-white">
          <h2 className="text-2xl font-bold mb-8 text-black">
            Order Summary
          </h2>

          <div className="flex justify-between text-lg mb-4">
            <p className="text-black">Subtotal</p>
            <p className="font-semibold text-black">${subtotal}</p>
          </div>

          <div className="flex justify-between text-lg mb-4">
            <p className="text-black">Discount (-20%)</p>
            <p className="text-red-500 font-semibold">-${discount}</p>
          </div>

          <div className="flex justify-between text-lg mb-8">
            <p className="text-black">Delivery Fee</p>
            <p className="font-semibold text-black">${delivery}</p>
          </div>

          <div className="flex justify-between text-2xl font-bold mb-8 text-black">
            <p>Total</p>
            <p>${total}</p>
          </div>

          {/* PROMO INPUT */}
          <div className="flex items-center gap-3 mb-5">
            <input
              type="text"
              placeholder="Add promo code"
              className="w-full border rounded-full px-5 py-3 text-black"
            />
            <button className="bg-black text-white px-6 py-3 rounded-full">
              Apply
            </button>
          </div>

          {/* CHECKOUT */}
          <button className="bg-black text-white w-full py-4 rounded-full text-lg font-semibold flex items-center justify-center gap-2">
            Go to Checkout →
          </button>
        </div>
      </div>
    </div>
  );
}
