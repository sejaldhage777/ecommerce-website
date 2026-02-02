



import React, { useState } from "react";
import "./AddProduct.css";
import upload_area from "../../assets/upload_area.svg";

const AddProduct = () => {
  const [image, setImage] = useState(null);
  const [productDetails, setProductDetails] = useState({
    name: "",
    category: "women",
    new_price: "",
    old_price: "",
  });

  // Handle text inputs
  const changeHandler = (e) => {
    setProductDetails({
      ...productDetails,
      [e.target.name]: e.target.value,
    });
  };

  // Handle image selection
  const imageHandler = (e) => {
    setImage(e.target.files[0]);
  };

  // Add Product
  const ADD_Product = async () => {
    try {
      if (!image) {
        alert("Please select an image");
        return;
      }

      // 1️⃣ Upload image to /upload
      const formData = new FormData();
      formData.append("image", image); // must match multer field name

      const uploadRes = await fetch("http://localhost:4000/upload", {
        method: "POST",
        body: formData,
      });

      if (!uploadRes.ok) {
        const text = await uploadRes.text();
        console.error("Upload server response:", text);
        alert("Image upload failed. Check console for details.");
        return;
      }

      const uploadData = await uploadRes.json();

      if (!uploadData.success) {
        alert("Image upload failed: " + uploadData.message);
        return;
      }

      // 2️⃣ Add product to /addproduct
      const product = {
        ...productDetails,
        image: uploadData.image_url,
      };

      const productRes = await fetch("http://localhost:4000/addproduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
      });

      if (!productRes.ok) {
        const text = await productRes.text();
        console.error("Add product server response:", text);
        alert("Failed to add product. Check console for details.");
        return;
      }

      const productData = await productRes.json();

      if (productData.success) {
        alert("🎉 Product added successfully!");
        setProductDetails({ name: "", category: "women", new_price: "", old_price: "" });
        setImage(null);
      } else {
        alert("Failed to add product: " + productData.message);
      }
    } catch (error) {
      console.error("Server error:", error);
      alert("Server error. Check console.");
    }
  };

  return (
    <div className="addproduct">
      {/* Product Name */}
      <div className="addproduct-item-field">
        <p>Product Title</p>
        <input
          type="text"
          name="name"
          placeholder="Type here"
          value={productDetails.name}
          onChange={changeHandler}
        />
      </div>

      {/* Prices */}
      <div className="addproduct-price">
        <div className="addproduct-itemfield">
          <p>Price</p>
          <input
            type="text"
            name="old_price"
            placeholder="Type here"
            value={productDetails.old_price}
            onChange={changeHandler}
          />
        </div>
        <div className="addproduct-itemfield">
          <p>Offer Price</p>
          <input
            type="text"
            name="new_price"
            placeholder="Type here"
            value={productDetails.new_price}
            onChange={changeHandler}
          />
        </div>
      </div>

      {/* Category */}
      <div className="addproduct-itemfield">
        <p>Product Category</p>
        <select
          name="category"
          value={productDetails.category}
          onChange={changeHandler}
          className="add-product-selector"
        >
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kid</option>
        </select>
      </div>

      {/* Image Upload */}
      <div className="addproduct-itemfield">
        <label htmlFor="file-input">
          <img
            src={image ? URL.createObjectURL(image) : upload_area}
            alt="Upload"
            className="addproduct-thumbnail-img"
          />
        </label>
        <input type="file" id="file-input" hidden onChange={imageHandler} />
      </div>

      {/* Submit Button */}
      <button className="addproduct-btn" onClick={ADD_Product}>
        ADD
      </button>
    </div>
  );
};

export default AddProduct;
