import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className='descriptionbox-nav-box'>Description</div>
           <div className='descriptionbox-nav-box'>Reviews (122)</div>
        </div>
        <div className='descriptionbox-description'>
              <p>An e-commerce website is an online platform for buying and selling goods or services,
                 functioning as a digital storefront with features like product displays, 
                 shopping carts, payment processing, and customer accounts, 
                 enabling businesses to reach global markets and offer convenient shopping experiences.
                  Popular platforms for building them include Shopify, Wix, WordPress (WooCommerce),
                   with examples ranging from large retailers (Amazon, Flipkart) to niche brands (Allbirds, Beardbrand)</p>
                   <p>
                    Popular platforms for building them include Shopify, Wix, WordPress (WooCommerce),
                     with examples ranging from large retailers (Amazon, Flipkart) to niche brands
                      (Allbirds, Beardbrand).   
                   </p>
        </div>
    </div>
  )
}

export default DescriptionBox
