import React, { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const products = [
  {
    id: 1,
    name: "Hot Wheels '67 Camaro",
    price: 4.99,
    image: "/images/camaro.jpg",
  },
  {
    id: 2,
    name: "Matchbox Jeep Wrangler",
    price: 5.99,
    image: "/images/jeep.jpg",
  },
  {
    id: 3,
    name: "Johnny Lightning GTO Judge",
    price: 7.99,
    image: "/images/gto.jpg",
  },
];

export default function DiecastStore() {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  const total = cart.reduce((sum, item) => sum + item.price, 0).toFixed(2);

  return (
    <div className="p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Diecast Store</h1>

      {/* Cart */}
      <div className="mb-8 p-4 bg-white rounded-xl shadow-md max-w-xl mx-auto">
        <h2 className="text-xl font-semibold mb-2">Shopping Cart</h2>
        {cart.length === 0 ? (
          <p className="text-gray-500">Your cart is empty.</p>
        ) : (
          <ul className="mb-2">
            {cart.map((item, index) => (
              <li key={index} className="border-b py-1">
                {item.name} - ${item.price.toFixed(2)}
              </li>
            ))}
          </ul>
        )}
        <p className="font-semibold">Total: ${total}</p>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {products.map((product) => (
          <Card key={product.id} className="rounded-2xl shadow-lg">
            <img
              src={product.image}
              alt={product.name}
              className="rounded-t-2xl w-full h-48 object-cover"
            />
            <CardContent className="p-4">
              <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
              <p className="text-lg text-gray-700 mb-4">${product.price.toFixed(2)}</p>
              <Button className="w-full" onClick={() => addToCart(product)}>
                Add to Cart
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
