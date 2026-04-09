import ProductPage from "@/pages/ProductPage";
import CartPage from "@/pages/CartPage";
import { useState } from "react";

export default function Routes() {
  const [page, setPage] = useState("products");

  return (
    <div className="p-6">
      <nav className="space-x-4 mb-4">
        <button onClick={() => setPage("products")}>Products</button>
        <button onClick={() => setPage("cart")}>Cart</button>
      </nav>

      {page === "products" ? <ProductPage /> : <CartPage />}
    </div>
  );
}
