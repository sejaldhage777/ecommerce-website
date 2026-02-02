
import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../../Assets/star_icon.png'
import star_dull_icon from '../../Assets/star_dull_icon.png'
import { ShopContext } from '../../Context/ShopContext'

const ProductDisplay = ({ product }) => {

  // ✅ HOOK FIRST (VERY IMPORTANT)
  const { addToCart } = useContext(ShopContext)

  // ✅ SAFETY CHECK AFTER HOOK
  if (!product) return null

  return (
    <div className='productdisplay'>
      {/* LEFT SIDE */}
      <div className='productdisplay-left'>
        <div className='productdisplay-img-list'>
          <img src={product.image} alt='' />
          <img src={product.image} alt='' />
          <img src={product.image} alt='' />
          <img src={product.image} alt='' />
        </div>

        <div className='productdisplay-img'>
          <img
            className='productdisplay-main-img'
            src={product.image}
            alt={product.name}
          />
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className='productdisplay-right'>
        <h1>{product.name}</h1>

        <div className='productdisplay-right-star'>
          <img src={star_icon} alt='' />
          <img src={star_icon} alt='' />
          <img src={star_icon} alt='' />
          <img src={star_icon} alt='' />
          <img src={star_dull_icon} alt='' />
          <p>(122)</p>
        </div>

        <div className='productdisplay-right-prices'>
          <div className='productdisplay-right-price-old'>
            ₹{product.old_price}
          </div>
          <div className='productdisplay-right-price-new'>
            ₹{product.new_price}
          </div>
        </div>

        <div className='productdisplay-right-description'>
          This all-cotton flannel shirt offers ultimate comfort with its soft,
          skin-friendly fabric. Featuring a classic plaid design and long sleeves,
          it's perfect for cool days and casual occasions.
        </div>

        <div className='productdisplay-right-size'>
          <h2>Select Size</h2>
          <div className='productdisplay-right-sizes'>
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>

        <button
          onClick={() => addToCart(product.id)}
          className='productdisplay-addtocart'
        >
          ADD TO CART
        </button>

        <p className='productdisplay-right-category'>
          <span>Category :</span> Women, T-shirt, Crop Top
        </p>

        <p className='productdisplay-right-category'>
          <span>Tags :</span> Modern, Latest
        </p>
      </div>
    </div>
  )
}

export default ProductDisplay
