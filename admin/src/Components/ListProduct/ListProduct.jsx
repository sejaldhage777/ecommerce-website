import React, { useEffect, useState } from "react";
import "./ListProduct.css";
import cross_icon from "../../assets/cross_icon.png";

const ListProduct = () => {
  const [allProducts, setAllProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("http://localhost:4000/allproducts");

        if (!response.ok) {
          throw new Error("Failed to fetch products");
        }

        const data = await response.json();
        setAllProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError("Backend server not running");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const remove_product = async ()=>{
    await fetch()
  }



  return (
    <div className="listproduct">
      <h1>All Products List</h1>

      <div className="list-product-format-main">
        <p>Product</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
      </div>

      <div className="listproduct-allproducts">
        <hr />

        {loading && <p style={{ textAlign: "center" }}>Loading...</p>}

        {error && (
          <p style={{ textAlign: "center", color: "red" }}>
            {error}
          </p>
        )}

        {!loading && !error && allProducts.length === 0 && (
          <p style={{ textAlign: "center" }}>No products found</p>
        )}

        {!loading &&
          !error &&
          allProducts.map((product) => (
            <div
              key={product._id}
              className="list-product-format-main listproduct-format"
            >
              <img
                src={product.image}
                alt={product.name}
                className="listproduct-product-icon"
                onError={(e) => {
                  e.target.src = "https://via.placeholder.com/80";
                }}
              />

              <p>{product.name}</p>
              <p>₹{product.old_price}</p>
              <p>₹{product.new_price}</p>
              <p>{product.category}</p>

              <img
                src={cross_icon}
                alt="remove"
                className="listproduct-remove-icon"
              />
            </div>
          ))}
      </div>
    </div>
  );
};

export default ListProduct;
