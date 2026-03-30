import './App.css'
import {BrowserRouter,Routes,Route,Outlet,Link,useParams} from "react-router-dom";

const ClientLayout = () => (
  <div className="bg-blue-50 min-h-screen">
    <nav className="p-4 bg-blue-600 text-white flex gap-4">
      <Link to="/">Home</Link>
      <Link to="/admin">Admin Panel</Link>
    </nav>

    <div className="p-8">
      <Outlet />
    </div>
  </div>
);

const AdminLayout = () => (
  <div className="flex min-h-screen bg-gray-900 text-white">
    <aside className="w-64 p-6 bg-black flex flex-col gap-4">
      <Link to="/admin">Dashboard</Link>
      <Link to="/">Back to Store</Link>
    </aside>

    <div className="p-8 flex-1">
      <Outlet />
    </div>
  </div>
);

const ClientShop = () => {
  const products = [
    { id: 1, name: "Laptop" },
    { id: 2, name: "Phone" },
    { id: 3, name: "Tablet" }
  ];

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Shop</h2>
      <ul className="space-y-2">
        {products.map((p) => (
          <li key={p.id}>
            <Link
              to={`/product/${p.id}`}
              className="text-blue-600 underline"
            >
              {p.name}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

const ProductDetail = () => {
  const { id } = useParams();

  return (
    <div>
      <h2 className="text-xl font-bold">Product Detail</h2>
      <p>Product ID: {id}</p>
    </div>
  );
};

const AdminDashboard = () => {
  return (
    <div>
      <h2 className="text-xl font-bold">Admin Dashboard</h2>
      <p>Welcome to admin panel</p>
    </div>
  );
};

export default function RouterConfig() {
  return (
    <BrowserRouter>
      <Routes>

        {/* Client Section */}
        <Route path="/" element={<ClientLayout />}>
          <Route index element={<ClientShop />} />

          {/* ✅ Dynamic route */}
          <Route path="product/:id" element={<ProductDetail />} />
        </Route>

        {/* Admin Section */}
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboard />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
