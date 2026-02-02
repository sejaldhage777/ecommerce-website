
// import './App.css';
// import Navbar from './Components/Navbar/Navbar';
// import { BrowserRouter, Routes, Route } from 'react-router-dom';

// import Shop from './Pages/Shop';
// import ShopCategory from './Pages/ShopCategory';
// import Product from './Pages/Product';
// import LoginSignup from './Pages/LoginSignup';
// import Footer from './Components/Footer/Footer';
// import men_banner from './Assets/banner_mens.png'
// import women_banner from './Assets/banner_women.png'
// import kids_banner from './Assets/banner_kids.png'
// function App() {
//   return (
//     <BrowserRouter>
//       <Navbar />

//       <Routes>
//         {/* Home */}
//         <Route path='/' element={<Shop />} />

//         {/* Categories */}
//         <Route path='/mens' element={<ShopCategory banner={men_banner} category="men" />} />
       
//         <Route path='/womens' element={<ShopCategory banner={women_banner} category="women" />} />
//         <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kids" />} />

//         {/* Product Page with ID */}
//         <Route path='/product/:productId' element={<Product />} />

//         {/* Cart */}
//         <Route path='/cart' element={<Shop />} />

//         {/* Login */}
//         <Route path='/login' element={<LoginSignup />} />
//       </Routes>
//     </BrowserRouter>
//   );
// }

// export default App;



import './App.css';
import Navbar from './Components/Navbar/Navbar';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Shop from './Pages/Shop';
import ShopCategory from './Pages/ShopCategory';
import Product from './Pages/Product';
import LoginSignup from './Pages/LoginSignup';
import Footer from './Components/Footer/Footer';
import CartItems from './Components/CartItems/CartItems';

import men_banner from './Assets/banner_mens.png';
import women_banner from './Assets/banner_women.png';
import kids_banner from './Assets/banner_kids.png';

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path='/' element={<Shop />} />

        <Route path='/mens' element={<ShopCategory banner={men_banner} category="men" />} />
        <Route path='/womens' element={<ShopCategory banner={women_banner} category="women" />} />
        <Route path='/kids' element={<ShopCategory banner={kids_banner} category="kids" />} />

        <Route path='/product/:productId' element={<Product />} />

        {/* ✅ FIXED CART ROUTE */}
        <Route path='/cart' element={<CartItems />} />

        <Route path='/login' element={<LoginSignup />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;
