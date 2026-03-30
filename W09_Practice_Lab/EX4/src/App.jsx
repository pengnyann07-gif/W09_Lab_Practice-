import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect } from "react";
import { staticProducts } from "./Data";
import ProductList from "./ProductList";
import ProductDetail from "./ProductDetail";
import AdminDashboard from "./AdminDashboard";

function App() {
  useEffect(() => {
    if (!localStorage.getItem("app_products")) {
      localStorage.setItem("app_products", JSON.stringify(staticProducts));
    }
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        {/* CLIENT SECTION */}
        <Route path="/" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />

        {/* ADMIN SECTION */}
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;