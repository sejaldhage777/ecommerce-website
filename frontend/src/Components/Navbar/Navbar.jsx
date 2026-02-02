// import React, { useContext, useState } from 'react'
// import './Navbar.css'
// import logo from '../../Assets/logo.png'
// import cart_icon from '../../Assets/cart_icon.png'
// import { Link } from 'react-router-dom'
// import { ShopContext } from '../../Context/ShopContext'
// import nav_dropdown from '../Assets/nav_dropdown.png'
// const Navbar = () => {

//      const [menu,setmenu] = useState ("shop");
//      const {getTotalCartItems} = useContext (ShopContext )
//      const menuRef = useRef();

//       const dropdown_toggle = (e)=>{
//            menuRef.current.classList.toggle('nav-menu-visible');
//            e.target.classList.toggle('open')   ; 
//       }
//   return (
//     <div className='navbar'>
//       <div className='nav-logo'>
//         <img src={logo} alt=""/>
//         <p>SHOPPER</p>
//          </div>
//          <img onClick={dropdown_toggle} src={nav_dropdown} alt=''/>
//          <ul ref={menuRef}className='nav-menu'>
//            <li onClick={()=>{setmenu('shop')}}><Link style={{textDecoration: 'none'}} to='/'>Shop</Link>{menu==="shop"?<hr/>:<></>}</li>
//            <li onClick={()=>{setmenu('mens')}}><Link style={{textDecoration: 'none'}} to='/mens'>Men</Link>{menu==="mens"?<hr/>:<></>}</li>  
//             <li onClick={()=>{setmenu('womens')}}><Link  style={{textDecoration: 'none'}} to='/womens'>Womens</Link>{menu==="womens"?<hr/>:<></>}</li>  
//             <li onClick={()=>{setmenu('kids')}}><Link style={{textDecoration: 'none'}} to='/kids'>Kids</Link>{menu==="kids"?<hr/>:<></>}</li>             
//          </ul>
//          <div className='nav-login-cart'>
//            <Link to='/login'><button>Login</button></Link>
//            <Link to='/cart'><img src={cart_icon} alt=""/></Link>
//             <div className='nav-cart-count'>{getTotalCartItems()}</div>
//          </div>
//     </div>
//   )
// }

// export default Navbar


import React, { useContext, useState, useRef } from 'react'
import './Navbar.css'
import logo from '../../Assets/logo.png'
import cart_icon from '../../Assets/cart_icon.png'
import nav_dropdown from '../../Assets/nav_dropdown.png'
import { Link } from 'react-router-dom'
import { ShopContext } from '../../Context/ShopContext'

const Navbar = () => {

  const [menu, setMenu] = useState("shop");
  const { getTotalCartItems } = useContext(ShopContext);
  const menuRef = useRef();

  const dropdown_toggle = (e) => {
    menuRef.current.classList.toggle('nav-menu-visible');
    e.target.classList.toggle('open');
  };

  const closeMenu = () => {
    menuRef.current.classList.remove('nav-menu-visible');
  };

  return (
    <div className='navbar'>
      {/* Logo */}
      <div className='nav-logo'>
        <img src={logo} alt="logo" />
        <p>SHOPPER</p>
      </div>

      {/* Dropdown icon */}
      <img  className='nav-dropdown'onClick={dropdown_toggle} src={nav_dropdown} alt="menu" />

      {/* Menu */}
      <ul ref={menuRef} className='nav-menu'>
        <li onClick={() => { setMenu('shop'); closeMenu(); }}>
          <Link to="/">Shop</Link>{menu === "shop" && <hr />}
        </li>

        <li onClick={() => { setMenu('mens'); closeMenu(); }}>
          <Link to="/mens">Men</Link>{menu === "mens" && <hr />}
        </li>

        <li onClick={() => { setMenu('womens'); closeMenu(); }}>
          <Link to="/womens">Womens</Link>{menu === "womens" && <hr />}
        </li>

        <li onClick={() => { setMenu('kids'); closeMenu(); }}>
          <Link to="/kids">Kids</Link>{menu === "kids" && <hr />}
        </li>
      </ul>

      {/* Login & Cart */}
      <div className='nav-login-cart'>
        <Link to='/login'><button>Login</button></Link>
        <Link to='/cart'><img src={cart_icon} alt="cart" /></Link>
        <div className='nav-cart-count'>{getTotalCartItems()}</div>
      </div>
    </div>
  );
};

export default Navbar;
