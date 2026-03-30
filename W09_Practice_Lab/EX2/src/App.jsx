import './App.css'
import { useState } from "react";

export default function ClientShop() {
  const [products, setProducts] = useState(
    JSON.parse(localStorage.getItem("app_products")) || []
  );

  const addNewItem = () => {
    const newItem = {
      id: Date.now(),
      name: "Headphones",
      price: 120,
    };
    const newList = [...products, newItem];

    setProducts(newList);
    localStorage.setItem("app_products", JSON.stringify(newList));
  };

  return (
    <div className="p-5 bg-blue-50">
      <button
        onClick={addNewItem}
        className="bg-green-600 text-white p-2"
      >
        + Suggest New Product
      </button>

      {/* Display product list */}
      <div className="mt-4">
        {products.length === 0 ? (
          <p>No products yet</p>
        ) : (
          products.map((item) => (
            <div
              key={item.id}
              className="p-2 border-b flex justify-between"
            >
              <span>{item.name}</span>
              <span>${item.price}</span>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
