import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import ProductList from "./ProductList";
import AddProductForm from "./AddProductForm";

function App() {

  const [products, setProducts] = useState([
    { id: 1, name: "Mechanical Keyboard", price: 2000 },
    { id: 2, name: "Wireless Mouse", price: 1000 }
  ]);


  useEffect(() => {
    const savedProducts = localStorage.getItem("products");

    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    }
  }, []);


  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);


  useEffect(() => {
    document.title = "Products (" + products.length + ")";
  }, [products]);

 
  const addProduct = (newProduct) => {
    setProducts([...products, newProduct]);
  };

  return (

    <div className="bg-yellow-200 p-10 pt-4">
    <BrowserRouter>

      <Link to="/" className="text-md font-bold text-red-600">Products</Link>
      {"          "}
      <Link to="/add"  
        className="text-md font-bold text-red-600 m-8"
       >Add Product</Link>
<br />
      <Routes>

        <Route
        
          path="/"
          element={<ProductList products={products} />}
        />

        <Route
          path="/add"
          element={<AddProductForm onAddProduct={addProduct} />}
        />

      </Routes>

    </BrowserRouter>
    </div>
  );
}

export default App;