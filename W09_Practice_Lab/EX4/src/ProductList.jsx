import { Link } from "react-router-dom";

function ProductList() {
  const products = JSON.parse(localStorage.getItem("app_products")) || [];

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6">Product Catalogue</h1>
      <div className="grid grid-cols-1 gap-4">
        {products.map(p => (
          <div key={p.id} className="bg-white shadow rounded p-4">
            <h2 className="text-xl font-bold">{p.name}</h2>
            <p className="text-gray-600 italic">{p.description}</p>
            <p className="text-green-600 font-bold mt-2">${p.price}</p>
            <Link
              to={`/product/${p.id}`}
              className="text-blue-500 mt-2 inline-block"
            >
              View Details →
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductList;