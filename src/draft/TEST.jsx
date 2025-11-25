// import React, { useState, useEffect, useRef } from 'react';



// import product1 from '../assets/images/product-01.jpg';
// import product2 from '../assets/images/product-02.jpg';
// import product3 from '../assets/images/product-03.jpg';
// import product4 from '../assets/images/product-04.jpg';
// import product5 from '../assets/images/product-05.jpg';
// import product6 from '../assets/images/product-06.jpg';


// import ProductDetail from '../assets/images/product-detail-01.jpg';
// import ProductDetail2 from '../assets/images/product-detail-02.jpg';
// import ProductDetail3 from '../assets/images/product-detail-03.jpg';






// const ProductPage = () => {
//   const [activeFilter, setActiveFilter] = useState('*');
//   const [showFilter, setShowFilter] = useState(false);
//   const [showSearch, setShowSearch] = useState(false);
//   const [showModal, setShowModal] = useState(false);
//   const [selectedProduct, setSelectedProduct] = useState(null);
//   const [searchTerm, setSearchTerm] = useState('');
//   const [selectedSize, setSelectedSize] = useState('Choose an option');
//   const [selectedColor, setSelectedColor] = useState('Choose an option');
//   const [quantity, setQuantity] = useState(1);
//   const [wishlistItems, setWishlistItems] = useState(new Set());
//   const [sortBy, setSortBy] = useState('Newness');
//   const [priceFilter, setPriceFilter] = useState('All');
//   const [colorFilter, setColorFilter] = useState('Blue');

//   // Product data
//   const products = [
//     {
//       id: 1,
//       name: 'Esprit Ruffle Shirt',
//       price: '$16.64',
//       image: product1,
//       category: 'women',
//       detailImages: [ProductDetail, ProductDetail2, ProductDetail3]
//     },
//     {
//       id: 2,
//       name: 'Only Check Trouser',
//       price: '$25.50',
//       image: product2,
//       category: 'men',
//       detailImages: [ProductDetail, ProductDetail2, ProductDetail3]
//     },
//     {
//       id: 3,
//       name: 'Vintage Inspired Classic',
//       price: '$93.20',
//       image: product3,
//       category: 'watches',
//       detailImages: [ProductDetail, ProductDetail2, ProductDetail3]
//     },
//     {
//       id: 4,
//       name: 'Converse All Star Hi Plimsolls',
//       price: '$75.00',
//       image: product4,
//       category: 'shoes',
//       detailImages: [ProductDetail, ProductDetail2, ProductDetail3]
//     }
//   ];

//   // Filter products based on active filter and search term
//   const filteredProducts = products.filter(product => {
//     const matchesCategory = activeFilter === '*' || product.category === activeFilter;
//     const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
//     return matchesCategory && matchesSearch;
//   });

//   const handleFilterClick = (filter) => {
//     setActiveFilter(filter);
//   };

//   const handleQuickView = (product) => {
//     setSelectedProduct(product);
//     setShowModal(true);
//     setSelectedSize('Choose an option');
//     setSelectedColor('Choose an option');
//     setQuantity(1);
//   };

//   const handleWishlistToggle = (productId, productName) => {
//     const newWishlist = new Set(wishlistItems);
//     if (newWishlist.has(productId)) {
//       newWishlist.delete(productId);
//     } else {
//       newWishlist.add(productId);
//       // SweetAlert equivalent
//       alert(`${productName} is added to wishlist !`);
//     }
//     setWishlistItems(newWishlist);
//   };

//   const handleAddToCart = (productName) => {
//     alert(`${productName} is added to cart !`);
//   };

//   const handleQuantityChange = (delta) => {
//     setQuantity(Math.max(1, quantity + delta));
//   };

//   const handleModalClose = () => {
//     setShowModal(false);
//     setSelectedProduct(null);
//   };

//   // Effect to handle body scroll when modal is open
//   useEffect(() => {
//     if (showModal) {
//       document.body.style.overflow = 'hidden';
//     } else {
//       document.body.style.overflow = 'unset';
//     }
//     return () => {
//       document.body.style.overflow = 'unset';
//     };
//   }, [showModal]);

//   return (
//     <>
//       {/* Add external stylesheets */}
//       {/* <link rel="stylesheet" type="text/css" href="vendor/bootstrap/css/bootstrap.min.css" />
//       <link rel="stylesheet" type="text/css" href="fonts/font-awesome-4.7.0/css/font-awesome.min.css" />
//       <link rel="stylesheet" type="text/css" href="fonts/iconic/css/material-design-iconic-font.min.css" />
//       <link rel="stylesheet" type="text/css" href="fonts/linearicons-v1.0.0/icon-font.min.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/animate/animate.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/css-hamburgers/hamburgers.min.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/animsition/css/animsition.min.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/select2/select2.min.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/daterangepicker/daterangepicker.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/slick/slick.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/MagnificPopup/magnific-popup.css" />
//       <link rel="stylesheet" type="text/css" href="vendor/perfect-scrollbar/perfect-scrollbar.css" />
//       <link rel="stylesheet" type="text/css" href="css/util.css" />
//       <link rel="stylesheet" type="text/css" href="css/main.css" /> */}

//       <div className="animsition">
//         {/* Product Section */}
//         <section className="bg0 p-t-23 p-b-140">
//           <div className="container">
//             <div className="p-b-10">
//               <h3 className="ltext-103 cl5">Product Overview</h3>
//             </div>

//             <div className="flex-w flex-sb-m p-b-52">
//               {/* Filter Buttons */}
//               <div className="flex-w flex-l-m filter-tope-group m-tb-10">
//                 <button
//                   className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === '*' ? 'how-active1' : ''}`}
//                   onClick={() => handleFilterClick('*')}
//                 >
//                   All Products
//                 </button>
//                 <button
//                   className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'women' ? 'how-active1' : ''}`}
//                   onClick={() => handleFilterClick('women')}
//                 >
//                   Women
//                 </button>
//                 <button
//                   className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'men' ? 'how-active1' : ''}`}
//                   onClick={() => handleFilterClick('men')}
//                 >
//                   Men
//                 </button>
//                 <button
//                   className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'bag' ? 'how-active1' : ''}`}
//                   onClick={() => handleFilterClick('bag')}
//                 >
//                   Bag
//                 </button>
//                 <button
//                   className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'shoes' ? 'how-active1' : ''}`}
//                   onClick={() => handleFilterClick('shoes')}
//                 >
//                   Shoes
//                 </button>
//                 <button
//                   className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'watches' ? 'how-active1' : ''}`}
//                   onClick={() => handleFilterClick('watches')}
//                 >
//                   Watches
//                 </button>
//               </div>

//               {/* Filter and Search Controls */}
//               <div className="flex-w flex-c-m m-tb-10">
//                 <div
//                   className="flex-c-m stext-106 cl6 size-104 bor4 pointer hov-btn3 trans-04 m-r-8 m-tb-4"
//                   onClick={() => setShowFilter(!showFilter)}
//                 >
//                   <i className={`${showFilter ? 'icon-close-filter' : 'icon-filter'} cl2 m-r-6 fs-15 trans-04 zmdi ${showFilter ? 'zmdi-close' : 'zmdi-filter-list'}`}></i>
//                   Filter
//                 </div>

//                 <div
//                   className="flex-c-m stext-106 cl6 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4"
//                   onClick={() => setShowSearch(!showSearch)}
//                 >
//                   <i className={`${showSearch ? 'icon-close-search' : 'icon-search'} cl2 m-r-6 fs-15 trans-04 zmdi ${showSearch ? 'zmdi-close' : 'zmdi-search'}`}></i>
//                   Search
//                 </div>
//               </div>

//               {/* Search Panel */}
//               {showSearch && (
//                 <div className="panel-search w-full p-t-10 p-b-15">
//                   <div className="bor8 dis-flex p-l-15">
//                     <button className="size-113 flex-c-m fs-16 cl2 hov-cl1 trans-04">
//                       <i className="zmdi zmdi-search"></i>
//                     </button>
//                     <input
//                       className="mtext-107 cl2 size-114 plh2 p-r-15"
//                       type="text"
//                       placeholder="Search"
//                       value={searchTerm}
//                       onChange={(e) => setSearchTerm(e.target.value)}
//                     />
//                   </div>
//                 </div>
//               )}

//               {/* Filter Panel */}
//               {showFilter && (
//                 <div className="panel-filter w-full p-t-10">
//                   <div className="wrap-filter flex-w bg6 w-full p-lr-40 p-t-27 p-lr-15-sm">
//                     {/* Sort By */}
//                     <div className="filter-col1 p-r-15 p-b-27">
//                       <div className="mtext-102 cl2 p-b-15">Sort By</div>
//                       <ul>
//                         {['Default', 'Popularity', 'Average rating', 'Newness', 'Price: Low to High', 'Price: High to Low'].map((option) => (
//                           <li key={option} className="p-b-6">
//                             <a
//                               href="#"
//                               className={`filter-link stext-106 trans-04 ${sortBy === option ? 'filter-link-active' : ''}`}
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 setSortBy(option);
//                               }}
//                             >
//                               {option}
//                             </a>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Price Filter */}
//                     <div className="filter-col2 p-r-15 p-b-27">
//                       <div className="mtext-102 cl2 p-b-15">Price</div>
//                       <ul>
//                         {['All', '$0.00 - $50.00', '$50.00 - $100.00', '$100.00 - $150.00', '$150.00 - $200.00', '$200.00+'].map((option) => (
//                           <li key={option} className="p-b-6">
//                             <a
//                               href="#"
//                               className={`filter-link stext-106 trans-04 ${priceFilter === option ? 'filter-link-active' : ''}`}
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 setPriceFilter(option);
//                               }}
//                             >
//                               {option}
//                             </a>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Color Filter */}
//                     <div className="filter-col3 p-r-15 p-b-27">
//                       <div className="mtext-102 cl2 p-b-15">Color</div>
//                       <ul>
//                         {[
//                           { name: 'Black', color: '#222' },
//                           { name: 'Blue', color: '#4272d7' },
//                           { name: 'Grey', color: '#b3b3b3' },
//                           { name: 'Green', color: '#00ad5f' },
//                           { name: 'Red', color: '#fa4251' },
//                           { name: 'White', color: '#aaa' }
//                         ].map((colorOption) => (
//                           <li key={colorOption.name} className="p-b-6">
//                             <span className="fs-15 lh-12 m-r-6" style={{ color: colorOption.color }}>
//                               <i className={colorOption.name === 'White' ? 'zmdi zmdi-circle-o' : 'zmdi zmdi-circle'}></i>
//                             </span>
//                             <a
//                               href="#"
//                               className={`filter-link stext-106 trans-04 ${colorFilter === colorOption.name ? 'filter-link-active' : ''}`}
//                               onClick={(e) => {
//                                 e.preventDefault();
//                                 setColorFilter(colorOption.name);
//                               }}
//                             >
//                               {colorOption.name}
//                             </a>
//                           </li>
//                         ))}
//                       </ul>
//                     </div>

//                     {/* Tags */}
//                     <div className="filter-col4 p-b-27">
//                       <div className="mtext-102 cl2 p-b-15">Tags</div>
//                       <div className="flex-w p-t-4 m-r--5">
//                         {['Fashion', 'Lifestyle', 'Denim', 'Streetstyle', 'Crafts'].map((tag) => (
//                           <a
//                             key={tag}
//                             href="#"
//                             className="flex-c-m stext-107 cl6 size-301 bor7 p-lr-15 hov-tag1 trans-04 m-r-5 m-b-5"
//                             onClick={(e) => e.preventDefault()}
//                           >
//                             {tag}
//                           </a>
//                         ))}
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               )}
//             </div>

//             {/* Products Grid */}
//             <div className="row isotope-grid">
//               {filteredProducts.map((product) => (
//                 <div key={product.id} className={`col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item ${product.category}`}>
//                   <div className="block2">
//                     <div className="block2-pic hov-img0">
//                       <img src={product.image} alt="IMG-PRODUCT" />
//                       <button
//                         className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04"
//                         onClick={() => handleQuickView(product)}
//                       >
//                         Quick View
//                       </button>
//                     </div>

//                     <div className="block2-txt flex-w flex-t p-t-14">
//                       <div className="block2-txt-child1 flex-col-l">
//                         <a href="#" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6" onClick={(e) => e.preventDefault()}>
//                           {product.name}
//                         </a>
//                         <span className="stext-105 cl3">{product.price}</span>
//                       </div>

//                       <div className="block2-txt-child2 flex-r p-t-3">
//                         <button
//                           className="btn-addwish-b2 dis-block pos-relative"
//                           onClick={() => handleWishlistToggle(product.id, product.name)}
//                         >
//                           <img
//                             className={`icon-heart1 dis-block trans-04 ${wishlistItems.has(product.id) ? 'dis-none' : ''}`}
//                             src="images/icons/icon-heart-01.png"
//                             alt="ICON"
//                           />
//                           <img
//                             className={`icon-heart2 dis-block trans-04 ab-t-l ${!wishlistItems.has(product.id) ? 'dis-none' : ''}`}
//                             src="images/icons/icon-heart-02.png"
//                             alt="ICON"
//                           />
//                         </button>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>

//             {/* Load More Button */}
//             <div className="flex-c-m flex-w w-full p-t-45">
//               <a href="#" className="flex-c-m stext-101 cl5 size-103 bg2 bor1 hov-btn1 p-lr-15 trans-04" onClick={(e) => e.preventDefault()}>
//                 Load More
//               </a>
//             </div>
//           </div>
//         </section>

//         {/* Modal */}
//         {showModal && selectedProduct && (
//           <div className="wrap-modal1 p-t-60 p-b-20" style={{ display: 'block' }}>
//             <div className="overlay-modal1" onClick={handleModalClose}></div>

//             <div className="container">
//               <div className="bg0 p-t-60 p-b-30 p-lr-15-lg how-pos3-parent">
//                 <button className="how-pos3 hov3 trans-04" onClick={handleModalClose}>
//                   <img src="images/icons/icon-close.png" alt="CLOSE" />
//                 </button>

//                 <div className="row">
//                   <div className="col-md-6 col-lg-7 p-b-30">
//                     <div className="p-l-25 p-r-30 p-lr-0-lg">
//                       <div className="wrap-slick3 flex-sb flex-w">
//                         <div className="slick3 gallery-lb">
//                           {selectedProduct.detailImages.map((image, index) => (
//                             <div key={index} className="item-slick3">
//                               <div className="wrap-pic-w pos-relative">
//                                 <img src={image} alt="IMG-PRODUCT" />
//                                 <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href={image}>
//                                   <i className="fa fa-expand"></i>
//                                 </a>
//                               </div>
//                             </div>
//                           ))}
//                         </div>
//                       </div>
//                     </div>
//                   </div>

//                   <div className="col-md-6 col-lg-5 p-b-30">
//                     <div className="p-r-50 p-t-5 p-lr-0-lg">
//                       <h4 className="mtext-105 cl2 js-name-detail p-b-14">
//                         {selectedProduct.name}
//                       </h4>

//                       <span className="mtext-106 cl2">{selectedProduct.price}</span>

//                       <p className="stext-102 cl3 p-t-23">
//                         Nulla eget sem vitae eros pharetra viverra. Nam vitae luctus ligula. Mauris consequat ornare feugiat.
//                       </p>

//                       <div className="p-t-33">
//                         {/* Size Selection */}
//                         <div className="flex-w flex-r-m p-b-10">
//                           <div className="size-203 flex-c-m respon6">Size</div>
//                           <div className="size-204 respon6-next">
//                             <div className="rs1-select2 bor8 bg0">
//                               <select
//                                 value={selectedSize}
//                                 onChange={(e) => setSelectedSize(e.target.value)}
//                                 className="js-select2"
//                               >
//                                 <option>Choose an option</option>
//                                 <option>Size S</option>
//                                 <option>Size M</option>
//                                 <option>Size L</option>
//                                 <option>Size XL</option>
//                               </select>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Color Selection */}
//                         <div className="flex-w flex-r-m p-b-10">
//                           <div className="size-203 flex-c-m respon6">Color</div>
//                           <div className="size-204 respon6-next">
//                             <div className="rs1-select2 bor8 bg0">
//                               <select
//                                 value={selectedColor}
//                                 onChange={(e) => setSelectedColor(e.target.value)}
//                                 className="js-select2"
//                               >
//                                 <option>Choose an option</option>
//                                 <option>Red</option>
//                                 <option>Blue</option>
//                                 <option>White</option>
//                                 <option>Grey</option>
//                               </select>
//                             </div>
//                           </div>
//                         </div>

//                         {/* Quantity and Add to Cart */}
//                         <div className="flex-w flex-r-m p-b-10">
//                           <div className="size-204 flex-w flex-m respon6-next">
//                             <div className="wrap-num-product flex-w m-r-20 m-tb-10">
//                               <button
//                                 className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m"
//                                 onClick={() => handleQuantityChange(-1)}
//                               >
//                                 <i className="fs-16 zmdi zmdi-minus"></i>
//                               </button>

//                               <input
//                                 className="mtext-104 cl3 txt-center num-product"
//                                 type="number"
//                                 value={quantity}
//                                 onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
//                               />

//                               <button
//                                 className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m"
//                                 onClick={() => handleQuantityChange(1)}
//                               >
//                                 <i className="fs-16 zmdi zmdi-plus"></i>
//                               </button>
//                             </div>

//                             <button
//                               className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04"
//                               onClick={() => handleAddToCart(selectedProduct.name)}
//                             >
//                               Add to cart
//                             </button>
//                           </div>
//                         </div>
//                       </div>

//                       {/* Social Links */}
//                       <div className="flex-w flex-m p-l-100 p-t-40 respon7">
//                         <div className="flex-m bor9 p-r-10 m-r-11">
//                           <button
//                             className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 tooltip100"
//                             onClick={() => handleWishlistToggle(selectedProduct.id, selectedProduct.name)}
//                             title="Add to Wishlist"
//                           >
//                             <i className="zmdi zmdi-favorite"></i>
//                           </button>
//                         </div>

//                         <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" title="Facebook">
//                           <i className="fa fa-facebook"></i>
//                         </a>

//                         <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" title="Twitter">
//                           <i className="fa fa-twitter"></i>
//                         </a>

//                         <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" title="Google Plus">
//                           <i className="fa fa-google-plus"></i>
//                         </a>
//                       </div>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>
//     </>
//   );
// };

// export default ProductPage;






import React, { useEffect } from 'react';

/* global $ */

import swal from 'sweetalert';
import PerfectScrollbar from 'perfect-scrollbar';


import product1 from '../assets/images/product-01.jpg';
import product2 from '../assets/images/product-02.jpg';
import product3 from '../assets/images/product-03.jpg';
import product4 from '../assets/images/product-04.jpg';
import product5 from '../assets/images/product-05.jpg';
import product6 from '../assets/images/product-06.jpg';


import ProductDetail from '../assets/images/product-detail-01.jpg';
import ProductDetail2 from '../assets/images/product-detail-02.jpg';
import ProductDetail3 from '../assets/images/product-detail-03.jpg';

import iconHeart1 from "../assets/images/icons/icon-heart-01.png";    
import iconHeart2 from "../assets/images/icons/icon-heart-02.png";

const ShopPage = () => {
  useEffect(() => {
    // Initialize plugins after component mounts
    if (window.$) {
      // Select2 initialization
      $(".js-select2").each(function() {
        $(this).select2({
          minimumResultsForSearch: 20,
          dropdownParent: $(this).next('.dropDownSelect2')
        });
      });

      // Parallax initialization
      if (window.Parallax100) {
        $('.parallax100').parallax100();
      }

      // MagnificPopup initialization
      $('.gallery-lb').each(function() {
        $(this).magnificPopup({
          delegate: 'a',
          type: 'image',
          gallery: { enabled: true },
          mainClass: 'mfp-fade'
        });
      });

      // Wishlist functionality
      $('.js-addwish-b2').on('click', function(e) {
        e.preventDefault();
      });

      $('.js-addwish-b2').each(function() {
        var nameProduct = $(this).parent().parent().find('.js-name-b2').html();
        $(this).on('click', function() {
          if (window.swal) {
            swal(nameProduct, "is added to wishlist !", "success");
          }
          $(this).addClass('js-addedwish-b2');
          $(this).off('click');
        });
      });

      $('.js-addwish-detail').each(function() {
        var nameProduct = $(this).parent().parent().parent().find('.js-name-detail').html();
        $(this).on('click', function() {
          if (window.swal) {
            swal(nameProduct, "is added to wishlist !", "success");
          }
          $(this).addClass('js-addedwish-detail');
          $(this).off('click');
        });
      });

      // Add to cart functionality
      $('.js-addcart-detail').each(function() {
        var nameProduct = $(this).parent().parent().parent().parent().find('.js-name-detail').html();
        $(this).on('click', function() {
          if (window.swal) {
            swal(nameProduct, "is added to cart !", "success");
          }
        });
      });

      // PerfectScrollbar initialization
      if (window.PerfectScrollbar) {
        $('.js-pscroll').each(function() {
          $(this).css('position', 'relative');
          $(this).css('overflow', 'hidden');
          var ps = new PerfectScrollbar(this, {
            wheelSpeed: 1,
            scrollingThreshold: 1000,
            wheelPropagation: false,
          });

          $(window).on('resize', function() {
            ps.update();
          });
        });
      }
    }
  }, []);

  return (
    <div className="animsition">
      {/* Product Section */}
      <section className="bg0 p-t-23 p-b-140">
        <div className="container">
          <div className="p-b-10">
            <h3 className="ltext-103 cl5">
              Product Overview
            </h3>
          </div>

          <div className="flex-w flex-sb-m p-b-52">
            <div className="flex-w flex-l-m filter-tope-group m-tb-10">
              <button className="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 how-active1" data-filter="*">
                All Products
              </button>

              <button className="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5" data-filter=".women">
                Women
              </button>

              <button className="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5" data-filter=".men">
                Men
              </button>

              <button className="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5" data-filter=".bag">
                Bag
              </button>

              <button className="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5" data-filter=".shoes">
                Shoes
              </button>

              <button className="stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5" data-filter=".watches">
                Watches
              </button>
            </div>

            <div className="flex-w flex-c-m m-tb-10">
              <div className="flex-c-m stext-106 cl6 size-104 bor4 pointer hov-btn3 trans-04 m-r-8 m-tb-4 js-show-filter">
                <i className="icon-filter cl2 m-r-6 fs-15 trans-04 zmdi zmdi-filter-list"></i>
                <i className="icon-close-filter cl2 m-r-6 fs-15 trans-04 zmdi zmdi-close dis-none"></i>
                Filter
              </div>

              <div className="flex-c-m stext-106 cl6 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4 js-show-search">
                <i className="icon-search cl2 m-r-6 fs-15 trans-04 zmdi zmdi-search"></i>
                <i className="icon-close-search cl2 m-r-6 fs-15 trans-04 zmdi zmdi-close dis-none"></i>
                Search
              </div>
            </div>
            
            {/* Search product */}
            <div className="dis-none panel-search w-full p-t-10 p-b-15">
              <div className="bor8 dis-flex p-l-15">
                <button className="size-113 flex-c-m fs-16 cl2 hov-cl1 trans-04">
                  <i className="zmdi zmdi-search"></i>
                </button>

                <input className="mtext-107 cl2 size-114 plh2 p-r-15" type="text" name="search-product" placeholder="Search" />
              </div>	
            </div>

            {/* Filter Panel */}
            <div className="dis-none panel-filter w-full p-t-10">
              <div className="wrap-filter flex-w bg6 w-full p-lr-40 p-t-27 p-lr-15-sm">
                <div className="filter-col1 p-r-15 p-b-27">
                  <div className="mtext-102 cl2 p-b-15">
                    Sort By
                  </div>

                  <ul>
                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        Default
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        Popularity
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        Average rating
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04 filter-link-active">
                        Newness
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        Price: Low to High
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        Price: High to Low
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="filter-col2 p-r-15 p-b-27">
                  <div className="mtext-102 cl2 p-b-15">
                    Price
                  </div>

                  <ul>
                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04 filter-link-active">
                        All
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        $0.00 - $50.00
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        $50.00 - $100.00
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        $100.00 - $150.00
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        $150.00 - $200.00
                      </a>
                    </li>

                    <li className="p-b-6">
                      <a href="#" className="filter-link stext-106 trans-04">
                        $200.00+
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="filter-col3 p-r-15 p-b-27">
                  <div className="mtext-102 cl2 p-b-15">
                    Color
                  </div>

                  <ul>
                    <li className="p-b-6">
                      <span className="fs-15 lh-12 m-r-6" style={{ color: '#222' }}>
                        <i className="zmdi zmdi-circle"></i>
                      </span>

                      <a href="#" className="filter-link stext-106 trans-04">
                        Black
                      </a>
                    </li>

                    <li className="p-b-6">
                      <span className="fs-15 lh-12 m-r-6" style={{ color: '#4272d7' }}>
                        <i className="zmdi zmdi-circle"></i>
                      </span>

                      <a href="#" className="filter-link stext-106 trans-04 filter-link-active">
                        Blue
                      </a>
                    </li>

                    <li className="p-b-6">
                      <span className="fs-15 lh-12 m-r-6" style={{ color: '#b3b3b3' }}>
                        <i className="zmdi zmdi-circle"></i>
                      </span>

                      <a href="#" className="filter-link stext-106 trans-04">
                        Grey
                      </a>
                    </li>

                    <li className="p-b-6">
                      <span className="fs-15 lh-12 m-r-6" style={{ color: '#00ad5f' }}>
                        <i className="zmdi zmdi-circle"></i>
                      </span>

                      <a href="#" className="filter-link stext-106 trans-04">
                        Green
                      </a>
                    </li>

                    <li className="p-b-6">
                      <span className="fs-15 lh-12 m-r-6" style={{ color: '#fa4251' }}>
                        <i className="zmdi zmdi-circle"></i>
                      </span>

                      <a href="#" className="filter-link stext-106 trans-04">
                        Red
                      </a>
                    </li>

                    <li className="p-b-6">
                      <span className="fs-15 lh-12 m-r-6" style={{ color: '#aaa' }}>
                        <i className="zmdi zmdi-circle-o"></i>
                      </span>

                      <a href="#" className="filter-link stext-106 trans-04">
                        White
                      </a>
                    </li>
                  </ul>
                </div>

                <div className="filter-col4 p-b-27">
                  <div className="mtext-102 cl2 p-b-15">
                    Tags
                  </div>

                  <div className="flex-w p-t-4 m-r--5">
                    <a href="#" className="flex-c-m stext-107 cl6 size-301 bor7 p-lr-15 hov-tag1 trans-04 m-r-5 m-b-5">
                      Fashion
                    </a>

                    <a href="#" className="flex-c-m stext-107 cl6 size-301 bor7 p-lr-15 hov-tag1 trans-04 m-r-5 m-b-5">
                      Lifestyle
                    </a>

                    <a href="#" className="flex-c-m stext-107 cl6 size-301 bor7 p-lr-15 hov-tag1 trans-04 m-r-5 m-b-5">
                      Denim
                    </a>

                    <a href="#" className="flex-c-m stext-107 cl6 size-301 bor7 p-lr-15 hov-tag1 trans-04 m-r-5 m-b-5">
                      Streetstyle
                    </a>

                    <a href="#" className="flex-c-m stext-107 cl6 size-301 bor7 p-lr-15 hov-tag1 trans-04 m-r-5 m-b-5">
                      Crafts
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Product Grid */}
          <div className="row isotope-grid">
            <div className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item women">
              <div className="block2">
                <div className="block2-pic hov-img0">
                  <img src={product1} alt="IMG-PRODUCT" />

                  <a href="#" className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">
                    Quick View
                  </a>
                </div>

                <div className="block2-txt flex-w flex-t p-t-14">
                  <div className="block2-txt-child1 flex-col-l ">
                    <a href="product-detail.html" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                      Esprit Ruffle Shirt
                    </a>

                    <span className="stext-105 cl3">
                      $16.64
                    </span>
                  </div>

                  <div className="block2-txt-child2 flex-r p-t-3">
                    <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
                      <img className="icon-heart1 dis-block trans-04" src={iconHeart1} alt="ICON" />
                      <img className="icon-heart2 dis-block trans-04 ab-t-l" src={iconHeart2} alt="ICON" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional product items */}
            <div className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item men">
              <div className="block2">
                <div className="block2-pic hov-img0">
                  <img src={product3} alt="IMG-PRODUCT" />

                  <a href="#" className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">
                    Quick View
                  </a>
                </div>

                <div className="block2-txt flex-w flex-t p-t-14">
                  <div className="block2-txt-child1 flex-col-l ">
                    <a href="product-detail.html" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                      Only Check Trouser
                    </a>

                    <span className="stext-105 cl3">
                      $25.50
                    </span>
                  </div>

                  <div className="block2-txt-child2 flex-r p-t-3">
                    <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
                      <img className="icon-heart1 dis-block trans-04" src={iconHeart1} alt="ICON" />
                      <img className="icon-heart2 dis-block trans-04 ab-t-l" src={iconHeart2} alt="ICON" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item watches">
              <div className="block2">
                <div className="block2-pic hov-img0">
                  <img src={product3} alt="IMG-PRODUCT" />

                  <a href="#" className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">
                    Quick View
                  </a>
                </div>

                <div className="block2-txt flex-w flex-t p-t-14">
                  <div className="block2-txt-child1 flex-col-l ">
                    <a href="product-detail.html" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                      Vintage Inspired Classic 
                    </a>

                    <span className="stext-105 cl3">
                      $93.20
                    </span>
                  </div>

                  <div className="block2-txt-child2 flex-r p-t-3">
                    <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
                      <img className="icon-heart1 dis-block trans-04" src={iconHeart1} alt="ICON" />
                      <img className="icon-heart2 dis-block trans-04 ab-t-l" src={iconHeart2} alt="ICON" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item shoes">
              <div className="block2">
                <div className="block2-pic hov-img0">
                  <img src="images/product-09.jpg" alt="IMG-PRODUCT" />

                  <a href="#" className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04 js-show-modal1">
                    Quick View
                  </a>
                </div>

                <div className="block2-txt flex-w flex-t p-t-14">
                  <div className="block2-txt-child1 flex-col-l ">
                    <a href="product-detail.html" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                      Converse All Star Hi Plimsolls
                    </a>

                    <span className="stext-105 cl3">
                      $75.00
                    </span>
                  </div>

                  <div className="block2-txt-child2 flex-r p-t-3">
                    <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
                      <img className="icon-heart1 dis-block trans-04" src="images/icons/icon-heart-01.png" alt="ICON" />
                      <img className="icon-heart2 dis-block trans-04 ab-t-l" src="images/icons/icon-heart-02.png" alt="ICON" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Load more */}
          <div className="flex-c-m flex-w w-full p-t-45">
            <a href="#" className="flex-c-m stext-101 cl5 size-103 bg2 bor1 hov-btn1 p-lr-15 trans-04">
              Load More
            </a>
          </div>
        </div>
      </section>

      {/* Product Modal */}
      <div className="wrap-modal1 js-modal1 p-t-60 p-b-20">
        <div className="overlay-modal1 js-hide-modal1"></div>

        <div className="container">
          <div className="bg0 p-t-60 p-b-30 p-lr-15-lg how-pos3-parent">
            <button className="how-pos3 hov3 trans-04 js-hide-modal1">
              <img src="images/icons/icon-close.png" alt="CLOSE" />
            </button>

            <div className="row">
              <div className="col-md-6 col-lg-7 p-b-30">
                <div className="p-l-25 p-r-30 p-lr-0-lg">
                  <div className="wrap-slick3 flex-sb flex-w">
                    <div className="wrap-slick3-dots"></div>
                    <div className="wrap-slick3-arrows flex-sb-m flex-w"></div>

                    <div className="slick3 gallery-lb">
                      <div className="item-slick3" data-thumb="images/product-detail-01.jpg">
                        <div className="wrap-pic-w pos-relative">
                          <img src="images/product-detail-01.jpg" alt="IMG-PRODUCT" />

                          <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href="images/product-detail-01.jpg">
                            <i className="fa fa-expand"></i>
                          </a>
                        </div>
                      </div>

                      <div className="item-slick3" data-thumb="images/product-detail-02.jpg">
                        <div className="wrap-pic-w pos-relative">
                          <img src="images/product-detail-02.jpg" alt="IMG-PRODUCT" />

                          <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href="images/product-detail-02.jpg">
                            <i className="fa fa-expand"></i>
                          </a>
                        </div>
                      </div>

                      <div className="item-slick3" data-thumb="images/product-detail-03.jpg">
                        <div className="wrap-pic-w pos-relative">
                          <img src="images/product-detail-03.jpg" alt="IMG-PRODUCT" />

                          <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href="images/product-detail-03.jpg">
                            <i className="fa fa-expand"></i>
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="col-md-6 col-lg-5 p-b-30">
                <div className="p-r-50 p-t-5 p-lr-0-lg">
                  <h4 className="mtext-105 cl2 js-name-detail p-b-14">
                    Lightweight Jacket
                  </h4>

                  <span className="mtext-106 cl2">
                    $58.79
                  </span>

                  <p className="stext-102 cl3 p-t-23">
                    Nulla eget sem vitae eros pharetra viverra. Nam vitae luctus ligula. Mauris consequat ornare feugiat.
                  </p>
                  
                  {/* Product Options */}
                  <div className="p-t-33">
                    <div className="flex-w flex-r-m p-b-10">
                      <div className="size-203 flex-c-m respon6">
                        Size
                      </div>

                      <div className="size-204 respon6-next">
                        <div className="rs1-select2 bor8 bg0">
                          <select className="js-select2" name="time">
                            <option>Choose an option</option>
                            <option>Size S</option>
                            <option>Size M</option>
                            <option>Size L</option>
                            <option>Size XL</option>
                          </select>
                          <div className="dropDownSelect2"></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-w flex-r-m p-b-10">
                      <div className="size-203 flex-c-m respon6">
                        Color
                      </div>

                      <div className="size-204 respon6-next">
                        <div className="rs1-select2 bor8 bg0">
                          <select className="js-select2" name="time">
                            <option>Choose an option</option>
                            <option>Red</option>
                            <option>Blue</option>
                            <option>White</option>
                            <option>Grey</option>
                          </select>
                          <div className="dropDownSelect2"></div>
                        </div>
                      </div>
                    </div>

                    <div className="flex-w flex-r-m p-b-10">
                      <div className="size-204 flex-w flex-m respon6-next">
                        <div className="wrap-num-product flex-w m-r-20 m-tb-10">
                          <div className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m">
                            <i className="fs-16 zmdi zmdi-minus"></i>
                          </div>

                          <input className="mtext-104 cl3 txt-center num-product" type="number" name="num-product" value="1" />

                          <div className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m">
                            <i className="fs-16 zmdi zmdi-plus"></i>
                          </div>
                        </div>

                        <button className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04 js-addcart-detail">
                          Add to cart
                        </button>
                      </div>
                    </div>	
                  </div>

                  {/* Social Sharing */}
                  <div className="flex-w flex-m p-l-100 p-t-40 respon7">
                    <div className="flex-m bor9 p-r-10 m-r-11">
                      <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 js-addwish-detail tooltip100" data-tooltip="Add to Wishlist">
                        <i className="zmdi zmdi-favorite"></i>
                      </a>
                    </div>

                    <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" data-tooltip="Facebook">
                      <i className="fa fa-facebook"></i>
                    </a>

                    <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" data-tooltip="Twitter">
                      <i className="fa fa-twitter"></i>
                    </a>

                    <a href="#" className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 m-r-8 tooltip100" data-tooltip="Google Plus">
                      <i className="fa fa-google-plus"></i>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ShopPage;