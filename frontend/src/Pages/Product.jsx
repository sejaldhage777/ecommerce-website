// import React, { useContext } from 'react'
// import { ShopContext } from '../Context/ShopContext'
// import { useParams } from 'react-router-dom'
// import Breadcrum from '../Components/Breadcrum/Breadcrum'
// import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'
// import DescriptionBox from '../Components/DescriptionBox/DescriptionBox'
// import RelatedProducts from '../Components/RelatedProducts/RelatedProducts'

// const Product = () => {
//   const { all_product } = useContext(ShopContext)
//   const { productID } = useParams()

//   if (!all_product || all_product.length === 0) {
//     return <div>Loading products...</div>
//   }

//   const product = all_product.find(
//     (item) =>
//       String(item.id) === String(productID) ||
//       String(item._id) === String(productID)
//   )

//   if (!product) {
//     return (
//       <div>
//         <h2>Product not found</h2>
//         <p>ID: {productID}</p>
//       </div>
//     )
//   }

//   return (
//     <div>
//       <Breadcrum product={product} />
//       <ProductDisplay product={product} />
//       <DescriptionBox/>
//       <RelatedProducts/>
//     </div>
//   )
// }

// export default Product

import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'
import Breadcrum from '../Components/Breadcrum/Breadcrum'
import ProductDisplay from '../Components/ProductDisplay/ProductDisplay'
import DescriptionBox from '../Components/DescriptionBox/DescriptionBox'
import RelatedProducts from '../Components/RelatedProducts/RelatedProducts'

const Product = () => {
  const { all_product } = useContext(ShopContext)
  const { productId } = useParams()   // ✅ FIXED

  if (!all_product || all_product.length === 0) {
    return <div>Loading products...</div>
  }

  const product = all_product.find(
    (item) =>
      String(item.id) === String(productId) ||
      String(item._id) === String(productId)
  )

  if (!product) {
    return (
      <div>
        <h2>Product not found</h2>
        <p>ID: {productId}</p>
      </div>
    )
  }

  return (
    <div>
      <Breadcrum product={product} />
      <ProductDisplay product={product} />
      <DescriptionBox />
      <RelatedProducts />
    </div>
  )
}

export default Product
