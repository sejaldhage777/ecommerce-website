import React, { useContext } from 'react'
import { Link } from 'react-router-dom'
import './Item.css'
import { ShopContext } from '../../Context/ShopContext'

const Item = (props) => {
  const { addToCart } = useContext(ShopContext)

  return (
    <div className='item'>
      <Link to={`/product/${props.id}`}>
        <img
          src={props.image}
          alt={props.name}
          onClick={() => window.scrollTo(0, 0)}
        />
      </Link>

      <p>{props.name}</p>

      <div className="item-prices">
        <div className='item-price-new'>₹{props.new_price}</div>
        <div className='item-price-old'>₹{props.old_price}</div>
      </div>

      {/* ✅ ADD TO CART BUTTON */}
      <button
        className="add-to-cart-btn"
        onClick={() => addToCart(props.id)}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default Item
