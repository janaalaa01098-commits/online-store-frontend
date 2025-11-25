import React, { useState, useEffect, useRef, useCallback } from 'react';
// jQuery is globally available via <script> tag    
/* eslint-disable jsx-a11y/anchor-is-valid, react-hooks/exhaustive-deps */
import { useParams, Link } from 'react-router-dom';
import { productAPI, wishlistAPI, cartAPI } from '../services/api';
import { useAuth } from '../services/AuthContext';
import Header from './Header';
import CartPanel from './CartPanel';
import Footer from './Footer';

import "../styles/util.css";
import "../styles/main.css";

import product1 from "../assets/images/product-01.jpg";
import product2 from "../assets/images/product-02.jpg";
import product3 from "../assets/images/product-03.jpg";
import product4 from '../assets/images/product-04.jpg';

import avatar from '../assets/images/avatar-01.jpg';

import iconHeart1 from "../assets/images/icons/icon-heart-01.png";    
import iconHeart2 from "../assets/images/icons/icon-heart-02.png";

import iconClose1 from "../assets/images/icons/icon-close.png";

const ProductDetail = () => {
  const { productId } = useParams();
  const { isAuthenticated } = useAuth();
  
  // Product state
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Wishlist state
  const [wishlistItems, setWishlistItems] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistActionLoading, setWishlistActionLoading] = useState(false);
  
  // UI state
  const [quantity, setQuantity] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Refs for jQuery integration
  const galleryRef = useRef(null);

  // Load product data from API
  const loadProduct = useCallback(async () => {
    if (!productId) {
      console.log('No productId provided');
      return;
    }

    console.log('Loading product with ID:', productId);
    setLoading(true);
    setError(null);
    
    try {
      // Convert productId to number if it's a string
      const numericProductId = parseInt(productId, 10);
      if (isNaN(numericProductId)) {
        throw new Error('Invalid product ID');
      }
      
      console.log('Fetching product with numeric ID:', numericProductId);
      const productData = await productAPI.getProductById(numericProductId);
      console.log('Product data received:', productData);
      setProduct(productData);
    } catch (error) {
      console.error('Error loading product:', error);
      setError(error.response?.data?.error || error.message || 'Failed to load product');
    } finally {
      setLoading(false);
    }
  }, [productId]);

  // Load wishlist data
  const loadWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlistItems([]);
      return;
    }
    
    setWishlistLoading(true);
    try {
      const wishlistData = await wishlistAPI.getUserWishlist();
      setWishlistItems(wishlistData);
    } catch (error) {
      console.error('Error loading wishlist:', error);
      setWishlistItems([]);
    } finally {
      setWishlistLoading(false);
    }
  }, [isAuthenticated]);

  // Load product and wishlist on component mount
  useEffect(() => {
    loadProduct();
    loadWishlist();
  }, [loadProduct, loadWishlist]);

  // Check if product is in wishlist
  const isProductInWishlist = (productId) => {
    const numericProductId = parseInt(productId, 10);
    const isInWishlist = wishlistItems.some(item => item.product_id === numericProductId);
    console.log(`Product ${numericProductId} in wishlist:`, isInWishlist);
    return isInWishlist;
  };

  // Handle wishlist toggle
  const handleAddToWishlist = async (productId, productName) => {
    if (!isAuthenticated) {
      if (window.swal) {
        window.swal("Login Required", "Please login to add items to wishlist", "warning");
      } else {
        alert("Please login to add items to wishlist");
      }
      return;
    }

    setWishlistActionLoading(true);

    try {
      const numericProductId = parseInt(productId, 10);
      
      if (isProductInWishlist(numericProductId)) {
        // Remove from wishlist
        const wishlistItem = wishlistItems.find(item => item.product_id === numericProductId);
        if (wishlistItem) {
          await wishlistAPI.removeFromWishlist(wishlistItem.wishlist_item_id);
          await loadWishlist();
          
          if (window.swal) {
            window.swal(productName, "removed from wishlist!", "success");
          } else {
            alert(`${productName} removed from wishlist!`);
          }
        }
      } else {
        // Add to wishlist
        await wishlistAPI.addToWishlist(numericProductId);
        await loadWishlist();
        
        if (window.swal) {
          window.swal(productName, "added to wishlist!", "success");
        } else {
          alert(`${productName} added to wishlist!`);
        }
      }
    } catch (error) {
      console.error('Error handling wishlist:', error);
      
      const errorMessage = error.response?.data?.error || 'Failed to update wishlist';
      
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    } finally {
      setWishlistActionLoading(false);
    }
  };

  // Modal handlers
  const openModal = (product) => {
    setSelectedProduct(product);
    setSelectedImageIndex(0);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setSelectedImageIndex(0);
  };

  const handleAddToCart = async (productName) => {
    if (!isAuthenticated) {
      if (window.swal) {
        window.swal("Login Required", "Please login to add items to cart", "warning");
      } else {
        alert("Please login to add items to cart");
      }
      return;
    }

    if (selectedProduct) {
      // Check if product is in stock
      if (selectedProduct.stock_quantity <= 0) {
        if (window.swal) {
          window.swal("Out of Stock", "This product is currently out of stock", "warning");
        } else {
          alert("This product is currently out of stock");
        }
        return;
      }
      
      try {
        const numericProductId = parseInt(selectedProduct.id, 10);
        await cartAPI.addToCart(numericProductId, quantity);
        
        if (window.swal) {
          window.swal(selectedProduct.name, "is added to cart !", "success");
        } else {
          alert(`${selectedProduct.name} (Qty: ${quantity}) is added to cart !`);
        }
        closeModal();
      } catch (error) {
        console.error('Error adding to cart:', error);
        const errorMessage = error.response?.data?.error || 'Failed to add to cart';
        
        if (window.swal) {
          window.swal("Error", errorMessage, "error");
        } else {
          alert(errorMessage);
        }
      }
    } else if (product) {
      // Check if product is in stock
      if (product.stock_quantity <= 0) {
        if (window.swal) {
          window.swal("Out of Stock", "This product is currently out of stock", "warning");
        } else {
          alert("This product is currently out of stock");
        }
        return;
      }

      // Direct add to cart from product detail page
      try {
        const numericProductId = parseInt(product.product_id, 10);
        await cartAPI.addToCart(numericProductId, quantity);
        
        if (window.swal) {
          window.swal(productName, "is added to cart !", "success");
        } else {
          alert(`${productName} (Qty: ${quantity}) is added to cart !`);
        }
      } catch (error) {
        console.error('Error adding to cart:', error);
        const errorMessage = error.response?.data?.error || 'Failed to add to cart';
        
        if (window.swal) {
          window.swal("Error", errorMessage, "error");
        } else {
          alert(errorMessage);
        }
      }
    } else {
      // Fallback for backward compatibility
      if (window.swal) {
        window.swal(productName, "is added to cart !", "success");
      } else {
        alert(`${productName} is added to cart !`);
      }
    }
  };

  const increaseQuantity = () => {
    setQuantity(prev => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity(prev => prev > 1 ? prev - 1 : 1);
  };

  const handleQuantityChange = (e) => {
    const value = parseInt(e.target.value);
    if (value && value > 0) {
      setQuantity(value);
    } else {
      setQuantity(1);
    }
  };

  // Initialize jQuery plugins when modal opens
  useEffect(() => {
    if (showModal && selectedProduct) {
      const timer = setTimeout(() => {
        // Initialize Magnific Popup for gallery
        if (window.$ && galleryRef.current) {
          window.$(galleryRef.current).magnificPopup({
            delegate: 'a',
            type: 'image',
            gallery: {
              enabled: true
            },
            mainClass: 'mfp-fade'
          });
        }

        // Initialize wishlist functionality
        if (window.$) {
          window.$('.js-addwish-detail').off('click').on('click', function(e) {
            e.preventDefault();
            const nameProduct = window.$(this).closest('.modal-content').find('.js-name-detail').text();
            if (window.swal) {
              window.swal(nameProduct, "is added to wishlist !", "success");
            }
          });

          window.$('.js-addcart-detail').off('click').on('click', function(e) {
            e.preventDefault();
            const nameProduct = window.$(this).closest('.modal-content').find('.js-name-detail').text();
            handleAddToCart(nameProduct);
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [showModal, selectedProduct]);

  // Apply Select2 styling when modal is shown
  useEffect(() => {
    if (showModal && window.$ && window.$.fn.select2) {
      window.$('.js-select2').each(function () {
        const $el = window.$(this);
        if ($el.hasClass('select2-hidden-accessible')) {
          $el.select2('destroy');
        }
        $el.select2({
          minimumResultsForSearch: 20,
          dropdownParent: window.$('.js-modal1.show-modal1'),
          width: '100%',
          dropdownAutoWidth: true
        });
      });
    }
  }, [showModal]);

  // Initialize Select2 base
  const initSelect2Base = () => {
    if (window.$ && window.$.fn.select2) {
      window.$('.sec-product-detail .js-select2').each(function () {
        const $el = window.$(this);
        if (!$el.data('select2')) {
          $el.select2({
            minimumResultsForSearch: 20,
            width: '100%',
            dropdownParent: $el.parent()
          });
        }
      });
    }
  };

  // Run once on mount
  useEffect(() => {
    initSelect2Base();
  }, []);

  // Close modal on escape key
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showModal) {
        closeModal();
      }
    };

    if (showModal) {
      document.addEventListener('keydown', handleEscape);
      return () => document.removeEventListener('keydown', handleEscape);
    }
  }, [showModal]);

  // Loading state
  if (loading) {
    return (
      <div className="animsition">
        <Header />
        <CartPanel />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <i className="fa fa-spinner fa-spin" style={{fontSize: '40px', color: '#ccc'}}></i>
              <p className="stext-111 cl6 p-t-20">Loading product...</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="animsition">
        <Header />
        <CartPanel />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <div className="m-b-25">
                <i className="zmdi zmdi-alert-circle" style={{fontSize: '80px', color: '#ff6b6b'}}></i>
              </div>
              <h4 className="mtext-105 cl2 p-b-20">Error Loading Product</h4>
              <p className="stext-113 cl6 p-b-30">{error}</p>
              <Link to="/" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Product not found
  if (!product && !loading && !error) {
    return (
      <div className="animsition">
        <Header />
        <CartPanel />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <div className="m-b-25">
                <i className="zmdi zmdi-search" style={{fontSize: '80px', color: '#ccc'}}></i>
              </div>
              <h4 className="mtext-105 cl2 p-b-20">Product Not Found</h4>
              <p className="stext-113 cl6 p-b-30">
                The product you're looking for doesn't exist or may have been removed.
              </p>
              <Link to="/" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Get product images
  const productImages = product.images && product.images.length > 0 
    ? product.images.map(img => img.path)
    : [product1, product2, product3];

  return (
    <div className="animsition">
      <Header />
      <CartPanel />

      {/* Breadcrumb */}
      <div className="container">
        <div className="bg0 p-t-75 p-b-32">
          <div className="bread-crumb flex-w p-l-25 p-r-15 p-t-30 p-lr-0-lg">
            <Link to="/" className="stext-109 cl8 hov-cl1 trans-04">
              Home
              <i className="fa fa-angle-right m-l-9 m-r-10" aria-hidden="true"></i>
            </Link>

            <Link to="/product" className="stext-109 cl8 hov-cl1 trans-04">
              Products
              <i className="fa fa-angle-right m-l-9 m-r-10" aria-hidden="true"></i>
            </Link>

            <span className="stext-109 cl4">
              {product?.name || 'Product'}
            </span>
          </div>
        </div>
      </div>

      {/* Product Detail */}
      <section className="sec-product-detail bg0 p-t-65 p-b-60">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-lg-7 p-b-30">
              <div className="p-l-25 p-r-30 p-lr-0-lg">
                <div className="wrap-slick3 flex-sb flex-w">
                  <div className="wrap-slick3-dots"></div>
                  <div className="wrap-slick3-arrows flex-sb-m flex-w"></div>

                  <div className="slick3 gallery-lb">
                    {productImages.map((image, index) => (
                      <div key={index} className="item-slick3" data-thumb={image}>
                        <div className="wrap-pic-w pos-relative">
                          <img src={image} alt={`IMG-PRODUCT-${index}`} />
                          <a className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04" href={image}>
                            <i className="fa fa-expand"></i>
                          </a>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            
            <div className="col-md-6 col-lg-5 p-b-30">
              <div className="p-r-50 p-t-5 p-lr-0-lg">
                <h4 className="mtext-105 cl2 js-name-detail p-b-14">
                  {product?.name || 'Product Name'}
                </h4>

                <span className="mtext-106 cl2">
                  ${product?.price || '0.00'}
                </span>

                <p className="stext-102 cl3 p-t-23">
                  {product?.description || 'No description available.'}
                </p>
                
                {/* Product Options */}
                <div className="p-t-33">
                  <div className="flex-w flex-r-m p-b-10">
                    <div className="size-203 flex-c-m respon6">
                      Size
                    </div>

                    <div className="size-204 respon6-next">
                      <div className="stext-102 cl6 p-t-10">
                        {product && product.size ? (
                          <span className="stext-102 cl2">Size {product.size.toUpperCase()}</span>
                        ) : (
                          <span className="stext-102 cl6">Size not specified</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-w flex-r-m p-b-10">
                    <div className="size-203 flex-c-m respon6">
                      Color
                    </div>

                    <div className="size-204 respon6-next">
                      <div className="stext-102 cl6 p-t-10">
                        {product && product.color ? (
                          <span className="stext-102 cl2">{product.color}</span>
                        ) : (
                          <span className="stext-102 cl6">Color not specified</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex-w flex-r-m p-b-10">
                    <div className="size-204 flex-w flex-m respon6-next">
                      <div className="wrap-num-product flex-w m-r-20 m-tb-10">
                        <div 
                          className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m"
                          onClick={decreaseQuantity}
                        >
                          <i className="fs-16 zmdi zmdi-minus"></i>
                        </div>

                        <input 
                          className="mtext-104 cl3 txt-center num-product" 
                          type="number" 
                          name="num-product" 
                          value={quantity}
                          onChange={handleQuantityChange}
                        />

                        <div 
                          className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m"
                          onClick={increaseQuantity}
                        >
                          <i className="fs-16 zmdi zmdi-plus"></i>
                        </div>
                      </div>

                      <button 
                        className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04 js-addcart-detail"
                        onClick={() => handleAddToCart(product?.name || 'Product')}
                        disabled={!product || product.stock_quantity === 0}
                      >
                        {!product || product.stock_quantity === 0 ? 'Out of Stock' : 'Add to cart'}
                      </button>
                    </div>
                  </div>	
                </div>

                {/* Social Sharing */}
                <div className="flex-w flex-m p-l-100 p-t-40 respon7">
                  <div className="flex-m bor9 p-r-10 m-r-11">
                    <button 
                      className={`fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 js-addwish-detail tooltip100 ${product && isProductInWishlist(product.product_id) ? 'active' : ''}`}
                      data-tooltip={product && isProductInWishlist(product.product_id) ? "Remove from Wishlist" : "Add to Wishlist"}
                      onClick={() => product && handleAddToWishlist(product.product_id, product.name)}
                      disabled={wishlistActionLoading || !product}
                      style={{ 
                        opacity: wishlistActionLoading || !product ? 0.6 : 1,
                        pointerEvents: wishlistActionLoading || !product ? 'none' : 'auto'
                      }}
                    >
                      {wishlistActionLoading ? (
                        <i className="fa fa-spinner fa-spin"></i>
                      ) : (
                        <i className={`zmdi zmdi-favorite ${product && isProductInWishlist(product.product_id) ? 'active' : ''}`}></i>
                      )}
                    </button>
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

          {/* Product Tabs */}
          <div className="bor10 m-t-50 p-t-43 p-b-40">
            <div className="tab01">
              <ul className="nav nav-tabs" role="tablist">
                <li className="nav-item p-b-10">
                  <a className="nav-link active" data-toggle="tab" href="#description" role="tab">Description</a>
                </li>
                <li className="nav-item p-b-10">
                  <a className="nav-link" data-toggle="tab" href="#information" role="tab">Additional information</a>
                </li>
                <li className="nav-item p-b-10">
                  <a className="nav-link" data-toggle="tab" href="#reviews" role="tab">Reviews (1)</a>
                </li>
              </ul>

              <div className="tab-content p-t-43">
                <div className="tab-pane fade show active" id="description" role="tabpanel">
                  <div className="how-pos2 p-lr-15-md">
                    <p className="stext-102 cl6">
                      {product?.description || 'No description available for this product.'}
                    </p>
                  </div>
                </div>

                <div className="tab-pane fade" id="information" role="tabpanel">
                  <div className="row">
                    <div className="col-sm-10 col-md-8 col-lg-6 m-lr-auto">
                      <ul className="p-lr-28 p-lr-15-sm">
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Brand</span>
                          <span className="stext-102 cl6 size-206">{product?.brand || 'N/A'}</span>
                        </li>
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Model</span>
                          <span className="stext-102 cl6 size-206">{product?.model || 'N/A'}</span>
                        </li>
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Type</span>
                          <span className="stext-102 cl6 size-206">{product?.type || 'N/A'}</span>
                        </li>
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Color</span>
                          <span className="stext-102 cl6 size-206">{product?.color || 'N/A'}</span>
                        </li>
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Size</span>
                          <span className="stext-102 cl6 size-206">{product?.size ? product.size.toUpperCase() : 'N/A'}</span>
                        </li>
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Stock</span>
                          <span className="stext-102 cl6 size-206">{product?.stock_quantity || 0} units</span>
                        </li>
                        <li className="flex-w flex-t p-b-7">
                          <span className="stext-102 cl3 size-205">Status</span>
                          <span className="stext-102 cl6 size-206">{product?.status || 'N/A'}</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="tab-pane fade" id="reviews" role="tabpanel">
                  <div className="row">
                    <div className="col-sm-10 col-md-8 col-lg-6 m-lr-auto">
                      <div className="p-b-30 m-lr-15-sm">
                        {/* Review */}
                        <div className="flex-w flex-t p-b-68">
                          <div className="wrap-pic-s size-109 bor0 of-hidden m-r-18 m-t-6">
                            <img src={avatar} alt="AVATAR" />
                          </div>
                          <div className="size-207">
                            <div className="flex-w flex-sb-m p-b-17">
                              <span className="mtext-107 cl2 p-r-20">Ariana Grande</span>
                              <span className="fs-18 cl11">
                                <i className="zmdi zmdi-star"></i>
                                <i className="zmdi zmdi-star"></i>
                                <i className="zmdi zmdi-star"></i>
                                <i className="zmdi zmdi-star"></i>
                                <i className="zmdi zmdi-star-half"></i>
                              </span>
                            </div>
                            <p className="stext-102 cl6">
                              Quod autem in homine praestantissimum atque optimum est, id deseruit...
                            </p>
                          </div>
                        </div>
                        
                        {/* Add Review Form */}
                        <form className="w-full">
                          <h5 className="mtext-108 cl2 p-b-7">Add a review</h5>
                          <p className="stext-102 cl6">Your email address will not be published. Required fields are marked *</p>

                          <div className="flex-w flex-m p-t-50 p-b-23">
                            <span className="stext-102 cl3 m-r-16">Your Rating</span>
                            <span className="wrap-rating fs-18 cl11 pointer">
                              <i className="item-rating pointer zmdi zmdi-star-outline"></i>
                              <i className="item-rating pointer zmdi zmdi-star-outline"></i>
                              <i className="item-rating pointer zmdi zmdi-star-outline"></i>
                              <i className="item-rating pointer zmdi zmdi-star-outline"></i>
                              <i className="item-rating pointer zmdi zmdi-star-outline"></i>
                              <input className="dis-none" type="number" name="rating" />
                            </span>
                          </div>

                          <div className="row p-b-25">
                            <div className="col-12 p-b-5">
                              <label className="stext-102 cl3" htmlFor="review">Your review</label>
                              <textarea className="size-110 bor8 stext-102 cl2 p-lr-20 p-tb-10" id="review" name="review"></textarea>
                            </div>
                            <div className="col-sm-6 p-b-5">
                              <label className="stext-102 cl3" htmlFor="name">Name</label>
                              <input className="size-111 bor8 stext-102 cl2 p-lr-20" id="name" type="text" name="name" />
                            </div>
                            <div className="col-sm-6 p-b-5">
                              <label className="stext-102 cl3" htmlFor="email">Email</label>
                              <input className="size-111 bor8 stext-102 cl2 p-lr-20" id="email" type="text" name="email" />
                            </div>
                          </div>

                          <button className="flex-c-m stext-101 cl0 size-112 bg7 bor11 hov-btn3 p-lr-15 trans-04 m-b-10">
                            Submit
                          </button>
                        </form>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg6 flex-c-m flex-w size-302 m-t-73 p-tb-15">
          <span className="stext-107 cl6 p-lr-25">SKU: {product?.product_id || 'N/A'}</span>
          <span className="stext-107 cl6 p-lr-25">Categories: {product?.type || 'General'}</span>
        </div>
      </section>

      {/* Footer */}
      <Footer />

      {/* Modal */}
      <div className={`wrap-modal1 js-modal1 p-t-60 p-b-20 ${showModal ? 'show-modal1' : ''}`}>
        <div className="overlay-modal1 js-hide-modal1" onClick={closeModal}></div>

        <div className="container">
          <div className="bg0 p-t-60 p-b-30 p-lr-15-lg how-pos3-parent">
            <button className="how-pos3 hov3 trans-04 js-hide-modal1" onClick={closeModal}>
              <img src={iconClose1} alt="CLOSE" />
            </button>

            {selectedProduct && (
              <div className="row">
                <div className="col-md-6 col-lg-7 p-b-30">
                  <div className="p-l-25 p-r-30 p-lr-0-lg">
                    <div className="wrap-slick3 flex-sb flex-w">
                      <div className="wrap-slick3-dots"></div>
                      <div className="wrap-slick3-arrows flex-sb-m flex-w"></div>
                      
                      {/* Main Image Display */}
                      <div className="slick3 gallery-lb" ref={galleryRef}>
                        <div className="item-slick3 p-b-15">
                          <div className="wrap-pic-w pos-relative">
                            <img 
                              src={selectedProduct.detailImages[selectedImageIndex]} 
                              alt={`IMG-PRODUCT-${selectedImageIndex}`}
                              style={{ width: '100%', height: 'auto' }}
                            />
                            <a
                              className="flex-c-m size-108 how-pos1 bor0 fs-16 cl10 bg0 hov-btn3 trans-04"
                              href={selectedProduct.detailImages[selectedImageIndex]}
                            >
                              <i className="fa fa-expand"></i>
                            </a>
                          </div>
                        </div>
                        
                        {/* Thumbnail Navigation */}
                        <div className="wrap-slick3-thumb flex-w">
                          {selectedProduct.detailImages.map((img, idx) => (
                            <div 
                              key={idx} 
                              className={`item-slick3-thumb ${selectedImageIndex === idx ? 'slick-current' : ''}`}
                              style={{ 
                                width: '80px', 
                                height: '80px', 
                                marginRight: '10px',
                                cursor: 'pointer',
                                border: selectedImageIndex === idx ? '2px solid #717fe0' : '2px solid transparent',
                                borderRadius: '4px',
                                overflow: 'hidden'
                              }}
                              onClick={() => setSelectedImageIndex(idx)}
                            >
                              <img 
                                src={img} 
                                alt={`THUMB-${idx}`}
                                style={{ 
                                  width: '100%', 
                                  height: '100%', 
                                  objectFit: 'cover',
                                  transition: 'all 0.3s ease'
                                }}
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                
                <div className="col-md-6 col-lg-5 p-b-30">
                  <div className="p-r-50 p-t-5 p-lr-0-lg">
                    <h4 className="mtext-105 cl2 js-name-detail p-b-14">
                      {selectedProduct.name}
                    </h4>

                    <span className="mtext-106 cl2">
                      {selectedProduct.price}
                    </span>

                    <p className="stext-102 cl3 p-t-23">
                      {selectedProduct.description}
                    </p>
                    
                    <div className="p-t-33">
                      <div className="flex-w flex-r-m p-b-10">
                        <div className="size-203 flex-c-m respon6">
                          Size
                        </div>

                        <div className="size-204 respon6-next">
                          <div className="stext-102 cl6 p-t-10">
                            {selectedProduct.size ? (
                              <span className="stext-102 cl2">Size {selectedProduct.size.toUpperCase()}</span>
                            ) : (
                              <span className="stext-102 cl6">Size not specified</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex-w flex-r-m p-b-10">
                        <div className="size-203 flex-c-m respon6">
                          Color
                        </div>

                        <div className="size-204 respon6-next">
                          <div className="stext-102 cl6 p-t-10">
                            {selectedProduct.color ? (
                              <span className="stext-102 cl2">{selectedProduct.color}</span>
                            ) : (
                              <span className="stext-102 cl6">Color not specified</span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="flex-w flex-r-m p-b-10">
                        <div className="size-204 flex-w flex-m respon6-next">
                          <div className="wrap-num-product flex-w m-r-20 m-tb-10">
                            <div 
                              className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m"
                              onClick={decreaseQuantity}
                            >
                              <i className="fs-16 zmdi zmdi-minus"></i>
                            </div>

                            <input 
                              className="mtext-104 cl3 txt-center num-product" 
                              type="number" 
                              name="num-product" 
                              value={quantity}
                              onChange={handleQuantityChange}
                            />

                            <div 
                              className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m"
                              onClick={increaseQuantity}
                            >
                              <i className="fs-16 zmdi zmdi-plus"></i>
                            </div>
                          </div>

                          <button 
                            className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04 js-addcart-detail"
                            onClick={() => handleAddToCart(selectedProduct.name)}
                          >
                            Add to cart
                          </button>
                        </div>
                      </div>	
                    </div>

                    <div className="flex-w flex-m p-l-100 p-t-40 respon7">
                      <div className="flex-m bor9 p-r-10 m-r-11">
                        <a 
                          href="#" 
                          className="fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 js-addwish-detail tooltip100" 
                          data-tooltip="Add to Wishlist"
                          onClick={(e) => {
                            e.preventDefault();
                            handleAddToWishlist(selectedProduct.id, selectedProduct.name);
                          }}
                        >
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

// Add CSS styles for wishlist active state
const styles = `
  <style>
    .zmdi-favorite.active {
      color: #e65540 !important;
    }
    
    .js-addwish-detail.active {
      color: #e65540 !important;
    }
  </style>
`;

// Inject styles
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.textContent = styles.replace('<style>', '').replace('</style>', '');
  document.head.appendChild(styleElement);
}

export default ProductDetail;