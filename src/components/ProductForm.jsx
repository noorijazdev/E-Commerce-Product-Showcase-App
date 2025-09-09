import { useState } from "react";

function ProductForm({ addProduct }) {
  const [formData, setFormData] = useState({
    name: "",
    url: "",
    price: "",
    description: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (
      !formData.name ||
      !formData.url ||
      !formData.price ||
      !formData.description
    ) {
      alert("Please fill all fields");
      return;
    }
    addProduct(formData);
    setFormData({ name: "", url: "", price: "", description: "" });
  };

  return (
    <form onSubmit={handleSubmit} className="card form-wrap">
      <h3 className="form-title">Add a Product</h3>
      <div className="form-grid">
        <div className="full">
          <label>Item Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="input"
          />
        </div>
        <div className="full">
          <label>Image URL</label>
          <input
            type="text"
            name="url"
            value={formData.url}
            onChange={handleChange}
            className="input"
          />
        </div>
        <div>
          <label>Price</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            className="input"
          />
        </div>
        <div className="full">
          <label>Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="textarea"
          />
        </div>
      </div>
      <button type="submit" className="btn mt-16">
        Add Product
      </button>
    </form>
  );
}

export default ProductForm;
