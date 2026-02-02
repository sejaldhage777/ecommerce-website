import React, { useContext } from 'react'
import './CartItems.css'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from '../../Assets/cart_cross_icon.png'

const CartItems = () => {
  const {
    cartItems,
    removeFromCart,
    all_product,
    getTotalCartAmount
  } = useContext(ShopContext)

  const isCartEmpty = Object.values(cartItems).every(qty => qty === 0)

  return (
    <div className='cartitems'>

      {/* EMPTY CART MESSAGE */}
      {isCartEmpty && (
        <p style={{
          textAlign: "center",
          padding: "40px",
          fontSize: "18px"
        }}>
          Your cart is empty 🛒  
          <br />
          Please add products to cart
        </p>
      )}

      {/* CART HEADER */}
      {!isCartEmpty && (
        <>
          <div className='cartitems-format-main'>
            <p>Products</p>
            <p>Title</p>
            <p>Price</p>
            <p>Quantity</p>
            <p>Total</p>
            <p>Remove</p>
          </div>
          <hr />
        </>
      )}

      {/* CART ITEMS */}
      {all_product.map((e) => {
        if (cartItems[e.id] > 0) {
          return (
            <div key={e.id} className='cartitems-format'>
              <img
                src={e.image}
                alt={e.name}
                className='cartico-product-icon'
              />
              <p>{e.name}</p>
              <p>₹{e.new_price}</p>
              <button className='cartitems-quantity'>
                {cartItems[e.id]}
              </button>
              <p>₹{e.new_price * cartItems[e.id]}</p>
              <img
                src={remove_icon}
                alt='remove'
                onClick={() => removeFromCart(e.id)}
                style={{ cursor: "pointer" }}
              />
            </div>
          )
        }
        return null
      })}

      {/* TOTAL SECTION */}
      {!isCartEmpty && (
        <>
          <div className='cartitems-down'> 
            <div className='cartitems-total'>
              <h1>Cart Totals</h1>
            </div>

            <div className='cartitems-total-item'>
              <p>SubTotal</p>
              <p>₹{getTotalCartAmount()}</p>
            </div>

            <hr />

            <div className='cartitems-total-items'>
              <p>Shipping Fee</p>
              <p>Free</p>
            </div>

            <hr />

            <div className='cartitems-total-items'>
              <h3>Total</h3>
              <h3>₹{getTotalCartAmount()}</h3>
            </div>

            <button className='cartitems-checkout'>
              PROCEED TO CHECKOUT
            </button>
          </div>

          {/* PROMO CODE */}
          <div className='cartitems-promocode'>
            <p>If you have a promo code, enter it here</p>
            <div className='cartitems-promobox'>
              <input type="text" placeholder="Promo code" />
              <button>Submit</button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}

export default CartItems
