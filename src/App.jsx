import { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import ProductForm from "./components/ProductForm";
import ProductCard from "./components/ProductCard";
import ProductDetails from "./components/ProductDetails";
import "./styles.css";

function App() {
  const [products, setProducts] = useState([]);

  const addProduct = (product) => {
    setProducts([...products, product]);
  };

  return (
    <Router>
      <div className="app">
        <h1 className="app-title">Product Showcase</h1>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <ProductForm addProduct={addProduct} />
                <div className="grid">
                  {products.map((product, index) => (
                    <ProductCard key={index} product={product} index={index} />
                  ))}
                </div>
              </>
            }
          />
          <Route
            path="/product/:id"
            element={<ProductDetails products={products} />}
          />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
