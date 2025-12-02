"use client";

import { useSelector } from "react-redux";

export default function CartPage() {
  const cart = useSelector((state: any) => state.cart.items);

  return (
    <div className="p-14">
      <h1 className="text-4xl font-bold mb-6">Your Cart</h1>

      {cart.length === 0 && <p>Your cart is empty.</p>}

      <div className="grid gap-4">
        {cart.map((item: any) => (
          <div key={item.id} className="p-4 border rounded-xl">
            <h2 className="text-xl font-bold">{item.name}</h2>
            <p>${item.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
