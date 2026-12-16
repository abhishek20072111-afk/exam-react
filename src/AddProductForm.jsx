import "./index.css";

import { useState } from "react";
import { useNavigate } from "react-router-dom";

function AddProductForm({ onAddProduct }) {

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {

    e.preventDefault();

    if (name.trim() === "") {
      alert("Enter product name");
      return;
    }

    if (price === "" || Number(price) <= 0) {
      alert("Price must be greater than 0");
      return;
    }

    const newProduct = {
      id: Date.now(),
      name: name,
      price: Number(price)
    };

    onAddProduct(newProduct);

    setName("");
    setPrice("");

    navigate("/");

  };

  return (
    <div  className="p-10 bg-yellow-200 pt-4" >
    

      <h2 className="text-xl font-bold text-red-600 m-8">Add Product</h2>

      <form onSubmit={handleSubmit}>

        <label className="text-md font-bold text-blue-600">Product Name:</label>
        <br />

        <input
        className="bg-gray-100 border-1 border-blue-500 p-1  m-2 rounded-lg shadow-lg"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <br /><br />

        <label className="text-md font-bold text-blue-600">Product Price:</label>
        <br />

        <input
         className="bg-gray-100 border-1 border-blue-500 p-1  m-2 rounded-lg shadow-lg"
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />

        <br />

        <button type="submit" className="bg-gray-300 border-1 border-gray-500 p-1  m-5 rounded-lg shadow-lg">Add Product</button>

      </form>

    </div>
  );
}

export default AddProductForm;