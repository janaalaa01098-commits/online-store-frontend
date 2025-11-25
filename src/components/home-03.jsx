import React, { useState, useEffect, useRef, useCallback } from 'react';
/* eslint-disable jsx-a11y/anchor-is-valid, react-hooks/exhaustive-deps */
import { Link } from 'react-router-dom';
import { productAPI, wishlistAPI, cartAPI } from '../services/api';
import { useAuth } from '../services/AuthContext';

// jQuery is globally available via <script> tag    
import Header from './Header-03';
import Footer from './Footer';

import "../styles/util.css";
import "../styles/main.css";

import slide1 from "../assets/images/slide-05.jpg";
import slide2 from "../assets/images/slide-06.jpg";
import slide3 from "../assets/images/slide-07.jpg";

import thumbSlide1 from "../assets/images/thumb-01.jpg";
import thumbSlide2 from "../assets/images/thumb-02.jpg";
import thumbSlide3 from "../assets/images/thumb-03.jpg";

import banner1 from "../assets/images/banner-04.jpg";
import banner2 from "../assets/images/banner-05.jpg";
import banner3 from "../assets/images/banner-07.jpg";
import banner4 from "../assets/images/banner-08.jpg";
import banner5 from "../assets/images/banner-09.jpg";

import iconHeart1 from "../assets/images/icons/icon-heart-01.png";    
import iconHeart2 from "../assets/images/icons/icon-heart-02.png";

import iconClose1 from "../assets/images/icons/icon-close.png";

import product1 from "../assets/images/product-01.jpg";
import product2 from "../assets/images/product-02.jpg";
import product3 from "../assets/images/product-03.jpg";
import product4 from '../assets/images/product-04.jpg';

const Home03 = () => {
  const { isAuthenticated } = useAuth();
  const [activeFilter, setActiveFilter] = useState('*');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Loading and error states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  // Products state
  const [products, setProducts] = useState([]);
  
  // Wishlist state
  const [wishlistItems, setWishlistItems] = useState([]);
  const [wishlistLoading, setWishlistLoading] = useState(false);
  const [wishlistActionLoading, setWishlistActionLoading] = useState({});
  
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const [productsPerPage] = useState(8);

  // Refs for jQuery integration
  const galleryRef = useRef(null);

  const filteredProducts = products.filter(product => {
    const matchesFilter = activeFilter === '*' || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Pagination logic
  const indexOfLastProduct = currentPage * productsPerPage;
  const indexOfFirstProduct = indexOfLastProduct - productsPerPage;
  const currentProducts = filteredProducts.slice(indexOfFirstProduct, indexOfLastProduct);
  const totalPages = Math.ceil(filteredProducts.length / productsPerPage);

  // Ensure currentPage is valid when totalPages changes
  useEffect(() => {
    if (totalPages > 0 && currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [totalPages, currentPage]);

  // Reset to first page when filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeFilter, searchTerm]);

  // Debug pagination state
  useEffect(() => {
    console.log('Pagination Debug:', {
      totalProducts: products.length,
      filteredProducts: filteredProducts.length,
      currentPage,
      totalPages,
      productsPerPage,
      indexOfFirstProduct,
      indexOfLastProduct,
      currentProductsLength: currentProducts.length
    });
  }, [products.length, filteredProducts.length, currentPage, totalPages, productsPerPage, indexOfFirstProduct, indexOfLastProduct, currentProducts.length]);

  // Load products from API
  const loadProducts = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const productsData = await productAPI.getProducts();
      
      // Transform API data to match component structure
      const transformedProducts = productsData.map(product => ({
        id: product.product_id,
        name: product.name,
        price: `$${product.price}`,
        image: product.images && product.images.length > 0 ? product.images[0].path : product1,
        category: product.category_name_en?.toLowerCase() || 'other',
        detailImages: product.images?.map(img => img.path) || [product1, product2, product3],
        description: product.description || 'No description available.',
        brand: product.brand,
        model: product.model,
        color: product.color,
        size: product.size,
        stock_quantity: product.stock_quantity,
        type: product.type,
        status: product.status
      }));
      
      setProducts(transformedProducts);
    } catch (error) {
      console.error('Error loading products:', error);
      setError(error.response?.data?.error || 'Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  // Load user's wishlist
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

  // Check if product is in wishlist
  const isProductInWishlist = (productId) => {
    const numericProductId = parseInt(productId, 10);
    const isInWishlist = wishlistItems.some(item => item.product_id === numericProductId);
    console.log(`Product ${numericProductId} in wishlist:`, isInWishlist);
    return isInWishlist;
  };

  // Remove product from wishlist
  const removeFromWishlist = async (productId, productName) => {
    if (!isAuthenticated) return;

    try {
      const numericProductId = parseInt(productId, 10);
      console.log('Removing product from wishlist:', numericProductId, productName);
      
      // Find the wishlist item ID
      const wishlistItem = wishlistItems.find(item => item.product_id === numericProductId);
      if (!wishlistItem) {
        console.log('Wishlist item not found for product:', numericProductId);
        return;
      }

      await wishlistAPI.removeFromWishlist(wishlistItem.wishlist_item_id);
      
      // Reload wishlist to get updated data
      await loadWishlist();
      
      // Use SweetAlert if available, fallback to alert
      if (window.swal) {
        window.swal(productName, "is removed from wishlist !", "success");
      } else {
        alert(`${productName} is removed from wishlist !`);
      }
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      
      const errorMessage = error.response?.data?.error || 'Failed to remove from wishlist';
      
      // Use SweetAlert if available, fallback to alert
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    }
  };

  // Load products on component mount
  useEffect(() => {
    loadProducts();
  }, []);

  // Load wishlist when authentication status changes
  useEffect(() => {
    loadWishlist();
  }, [isAuthenticated, loadWishlist]);

  const openModal = (product) => {
    console.log('openModal', product);
    setSelectedProduct(product);
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setSelectedSize('');
    setSelectedColor('');
    setQuantity(1);
    setSelectedImageIndex(0); // Reset selected image index
  };

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
  };

  const handleAddToWishlist = async (productId, productName) => {
    if (!isAuthenticated) {
      // Use SweetAlert if available, fallback to alert
      if (window.swal) {
        window.swal("Login Required", "Please login to add items to wishlist", "warning");
      } else {
        alert("Please login to add items to wishlist");
      }
      return;
    }

    // Set loading state for this specific product
    setWishlistActionLoading(prev => ({ ...prev, [productId]: true }));

    try {
      const numericProductId = parseInt(productId, 10);
      console.log('Handling wishlist for product:', numericProductId, productName);
      
      // Check if product is already in wishlist
      if (isProductInWishlist(numericProductId)) {
        // Remove from wishlist
        await removeFromWishlist(numericProductId, productName);
      } else {
        // Add to wishlist
        await wishlistAPI.addToWishlist(numericProductId);
        
        // Reload wishlist to get updated data
        await loadWishlist();
        
        // Use SweetAlert if available, fallback to alert
        if (window.swal) {
          window.swal(productName, "is added to wishlist !", "success");
        } else {
          alert(`${productName} is added to wishlist !`);
        }
      }
    } catch (error) {
      console.error('Error handling wishlist:', error);
      
      const errorMessage = error.response?.data?.error || 'Failed to update wishlist';
      
      // Use SweetAlert if available, fallback to alert
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    } finally {
      // Clear loading state for this specific product
      setWishlistActionLoading(prev => ({ ...prev, [productId]: false }));
    }
  };

  const handleAddToCart = async (productName, productId = null) => {
    if (!isAuthenticated) {
      if (window.swal) {
        window.swal("Login Required", "Please login to add items to cart", "warning");
      } else {
        alert("Please login to add items to cart");
      }
      return;
    }

    // If we have a selected product (from modal), use its data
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
    } else if (productId) {
      // Direct add to cart (from product card)
      try {
        const numericProductId = parseInt(productId, 10);
        await cartAPI.addToCart(numericProductId, 1); // Default quantity 1
        
        if (window.swal) {
          window.swal(productName, "is added to cart !", "success");
        } else {
          alert(`${productName} is added to cart !`);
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

  const handleSizeChange = (e) => {
    setSelectedSize(e.target.value);
  };

  const handleColorChange = (e) => {
    setSelectedColor(e.target.value);
  };

  // Pagination handlers
  const handlePageChange = (pageNumber) => {
    if (pageNumber >= 1 && pageNumber <= totalPages) {
      setCurrentPage(pageNumber);
      // Scroll to top of product section when page changes
      const productSection = document.querySelector('.bg0.p-t-23.p-b-130');
      if (productSection) {
        productSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const handlePrevPage = () => {
    if (currentPage > 1) {
      handlePageChange(currentPage - 1);
    }
  };

  const handleNextPage = () => {
    if (currentPage < totalPages) {
      handlePageChange(currentPage + 1);
    }
  };

  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const pages = [];
    const maxVisiblePages = 5;
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    // Adjust start page if we're near the end
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    // Previous button
    pages.push(
      <button
        key="prev"
        className={`flex-c-m how-pagination1 trans-04 m-all-7 ${currentPage === 1 ? 'disabled' : ''}`}
        onClick={handlePrevPage}
        disabled={currentPage === 1}
        style={{
          opacity: currentPage === 1 ? 0.5 : 1,
          cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
        }}
      >
        <i className="fa fa-angle-left"></i>
      </button>
    );

    // First page if not visible
    if (startPage > 1) {
      pages.push(
        <button
          key={1}
          className="flex-c-m how-pagination1 trans-04 m-all-7"
          onClick={() => handlePageChange(1)}
        >
          1
        </button>
      );
      
      // Ellipsis if there's a gap
      if (startPage > 2) {
        pages.push(
          <span key="ellipsis1" className="flex-c-m how-pagination1 trans-04 m-all-7">
            ...
          </span>
        );
      }
    }

    // Visible page numbers
    for (let i = startPage; i <= endPage; i++) {
      pages.push(
        <button
          key={i}
          className={`flex-c-m how-pagination1 trans-04 m-all-7 ${currentPage === i ? 'active-pagination1' : ''}`}
          onClick={() => handlePageChange(i)}
        >
          {i}
        </button>
      );
    }

    // Last page if not visible
    if (endPage < totalPages) {
      // Ellipsis if there's a gap
      if (endPage < totalPages - 1) {
        pages.push(
          <span key="ellipsis2" className="flex-c-m how-pagination1 trans-04 m-all-7">
            ...
          </span>
        );
      }
      
      pages.push(
        <button
          key={totalPages}
          className="flex-c-m how-pagination1 trans-04 m-all-7"
          onClick={() => handlePageChange(totalPages)}
        >
          {totalPages}
        </button>
      );
    }

    // Next button
    pages.push(
      <button
        key="next"
        className={`flex-c-m how-pagination1 trans-04 m-all-7 ${currentPage === totalPages ? 'disabled' : ''}`}
        onClick={handleNextPage}
        disabled={currentPage === totalPages}
        style={{
          opacity: currentPage === totalPages ? 0.5 : 1,
          cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
        }}
      >
        <i className="fa fa-angle-right"></i>
      </button>
    );

    return pages;
  };

  // Initialize jQuery plugins when modal opens
  useEffect(() => {
    if (showModal && selectedProduct) {
      // Small delay to ensure DOM is rendered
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

  // Initialize jQuery plugins for product grid
  useEffect(() => {
    if (window.$) {
      // Initialize wishlist functionality for product grid
      window.$('.js-addwish-b2').each(function() {
        const $this = window.$(this);
        $this.off('click').on('click', function(e) {
          e.preventDefault();
          const nameProduct = $this.parent().parent().find('.js-name-b2').text();
          if (window.swal) {
            window.swal(nameProduct, "is added to wishlist !", "success");
            $this.addClass('js-addedwish-b2');
          }
        });
      });
    }
  }, [currentProducts]);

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

  // Loading state - Show skeleton loaders instead of blocking the page
  const renderSkeletonProducts = () => {
    const skeletons = [];
    for (let i = 0; i < productsPerPage; i++) {
      skeletons.push(
        <div key={`skeleton-${i}`} className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item">
          <div className="block2">
            <div className="block2-pic hov-img0">
              <div 
                className="skeleton-image" 
                style={{
                  width: '100%',
                  height: '300px',
                  backgroundColor: '#f0f0f0',
                  borderRadius: '4px',
                  animation: 'pulse 1.5s ease-in-out infinite'
                }}
              ></div>
            </div>
            <div className="block2-txt flex-w flex-t p-t-14">
              <div className="block2-txt-child1 flex-col-l">
                <div 
                  className="skeleton-text" 
                  style={{
                    width: '80%',
                    height: '16px',
                    backgroundColor: '#f0f0f0',
                    marginBottom: '8px',
                    borderRadius: '2px',
                    animation: 'pulse 1.5s ease-in-out infinite'
                  }}
                ></div>
                <div 
                  className="skeleton-text" 
                  style={{
                    width: '60%',
                    height: '14px',
                    backgroundColor: '#f0f0f0',
                    borderRadius: '2px',
                    animation: 'pulse 1.5s ease-in-out infinite'
                  }}
                ></div>
              </div>
            </div>
          </div>
        </div>
      );
    }
    return skeletons;
  };

  // Add CSS for skeleton animation
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes pulse {
        0% { opacity: 1; }
        50% { opacity: 0.5; }
        100% { opacity: 1; }
      }
    `;
    document.head.appendChild(style);
    return () => document.head.removeChild(style);
  }, []);

  // Error state
  if (error && products.length === 0) {
    return (
      <div className="animsition">
        <Header />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <div className="m-b-25">
                <i className="zmdi zmdi-alert-circle" style={{fontSize: '80px', color: '#ff6b6b'}}></i>
              </div>
              <h4 className="mtext-105 cl2 p-b-20">Error Loading Products</h4>
              <p className="stext-113 cl6 p-b-30">{error}</p>
              <button 
                onClick={loadProducts}
                className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer"
              >
                Try Again
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="animsition">
      <Header />
      {/* Slider */}
      <section className="section-slide">
        <div className="wrap-slick1 rs2-slick1">
          <div className="slick1">
            <div className="item-slick1 bg-overlay1" style={{ backgroundImage: `url(${slide1})` }} data-thumb={thumbSlide1} data-caption="Women's Wear">
              <div className="container h-full">
                <div className="flex-col-c-m h-full p-t-100 p-b-60 respon5">
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInDown" data-delay="0">
                    <span className="ltext-202 txt-center cl0 respon2">
                      Women Collection 2026
                    </span>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInUp" data-delay="800">
                    <h2 className="ltext-104 txt-center cl0 p-t-22 p-b-40 respon1">
                      New arrivals
                    </h2>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="zoomIn" data-delay="1600">
                    <a href="/product" className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn2 p-lr-15 trans-04">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="item-slick1 bg-overlay1" style={{ backgroundImage: `url(${slide2})` }} data-thumb={thumbSlide2} data-caption="Men's Wear">
              <div className="container h-full">
                <div className="flex-col-c-m h-full p-t-100 p-b-60 respon5">
                  <div className="layer-slick1 animated visible-false" data-appear="rollIn" data-delay="0">
                    <span className="ltext-202 txt-center cl0 respon2">
                      Men New-Season
                    </span>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="lightSpeedIn" data-delay="800">
                    <h2 className="ltext-104 txt-center cl0 p-t-22 p-b-40 respon1">
                      Jackets & Coats
                    </h2>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="slideInUp" data-delay="1600">
                    <a href="/product" className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn2 p-lr-15 trans-04">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="item-slick1 bg-overlay1" style={{ backgroundImage: `url(${slide3})` }} data-thumb={thumbSlide3} data-caption="Men's Wear">
              <div className="container h-full">
                <div className="flex-col-c-m h-full p-t-100 p-b-60 respon5">
                  <div className="layer-slick1 animated visible-false" data-appear="rotateInDownLeft" data-delay="0">
                    <span className="ltext-202 txt-center cl0 respon2">
                      Men Collection 2025
                    </span>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="rotateInUpRight" data-delay="800">
                    <h2 className="ltext-104 txt-center cl0 p-t-22 p-b-40 respon1">
                      NEW SEASON
                    </h2>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="rotateIn" data-delay="1600">
                    <a href="/product" className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn2 p-lr-15 trans-04">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="wrap-slick1-dots p-lr-10"></div>
        </div>
      </section>

      {/* Banner */}
      <div className="sec-banner bg0 p-t-95 p-b-55">
        <div className="container">
          <div className="row">
            <div className="col-md-6 p-b-30 m-lr-auto">
              {/* Block1 */}
              <div className="block1 wrap-pic-w">
                <img src={banner1} alt="IMG-BANNER" />

                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Women
                    </span>

                    <span className="block1-info stext-102 trans-04">
                      New Trend
                    </span>
                  </div>

                  <div className="block1-txt-child2 p-b-4 trans-05">
                    <div className="block1-link stext-101 cl0 trans-09">
                      Shop Now
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="col-md-6 p-b-30 m-lr-auto">
              {/* Block1 */}
              <div className="block1 wrap-pic-w">
                <img src={banner2} alt="IMG-BANNER" />

                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Men
                    </span>

                    <span className="block1-info stext-102 trans-04">
                      New Trend
                    </span>
                  </div>

                  <div className="block1-txt-child2 p-b-4 trans-05">
                    <div className="block1-link stext-101 cl0 trans-09">
                      Shop Now
                    </div>
                  </div>
                </a>
              </div>
            </div>

            <div className="col-md-6 col-lg-4 p-b-30 m-lr-auto">
              {/* Block1 */}
              <div className="block1 wrap-pic-w">
                <img src={banner3} alt="IMG-BANNER" />

                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Watches
                    </span>

                    <span className="block1-info stext-102 trans-04">
                      Spring 2025
                    </span>
                  </div>

                  <div className="block1-txt-child2 p-b-4 trans-05">
                    <div className="block1-link stext-101 cl0 trans-09">
                      Shop Now
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 p-b-30 m-lr-auto">
              {/* Block1 */}
              <div className="block1 wrap-pic-w">
                <img src={banner4} alt="IMG-BANNER" />

                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Bags
                    </span>

                    <span className="block1-info stext-102 trans-04">
                      Spring 2025
                    </span>
                  </div>

                  <div className="block1-txt-child2 p-b-4 trans-05">
                    <div className="block1-link stext-101 cl0 trans-09">
                      Shop Now
                    </div>
                  </div>
                </a>
              </div>
            </div>
            <div className="col-md-6 col-lg-4 p-b-30 m-lr-auto">
              {/* Block1 */}
              <div className="block1 wrap-pic-w">
                <img src={banner5} alt="IMG-BANNER" />

                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Accessories
                    </span>

                    <span className="block1-info stext-102 trans-04">
                      Spring 2025
                    </span>
                  </div>

                  <div className="block1-txt-child2 p-b-4 trans-05">
                    <div className="block1-link stext-101 cl0 trans-09">
                      Shop Now
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Product */}
      <section className="bg0 p-t-23 p-b-130">
        <div className="container">
          <div className="p-b-10">
            <h3 className="ltext-103 cl5">
              Product Overview
            </h3>
          </div>

          <div className="flex-w flex-sb-m p-b-52">
          <div className="flex-w flex-l-m filter-tope-group m-tb-10">
            <button 
              className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5  ${activeFilter === '*' ? 'how-active1' : ''}`}
              onClick={() => handleFilterClick('*')}
            >
              All Products
            </button>

            <button 
              className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'women' ? 'how-active1' : ''}`}
              onClick={() => handleFilterClick('women')}
            >
              Women
            </button>

            <button 
              className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'men' ? 'how-active1' : ''}`}
              onClick={() => handleFilterClick('men')}
            >
              Men
            </button>

            <button 
              className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'bag' ? 'how-active1' : ''}`}
              onClick={() => handleFilterClick('bag')}
            >
              Bag
            </button>

            <button 
              className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'shoes' ? 'how-active1' : ''}`}
              onClick={() => handleFilterClick('shoes')}
            >
              Shoes
            </button>

            <button 
              className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === 'watches' ? 'how-active1' : ''}`}
              onClick={() => handleFilterClick('watches')}
            >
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

                <input 
                  className="mtext-107 cl2 size-114 plh2 p-r-15" 
                  type="text" 
                  name="search-product" 
                  placeholder="Search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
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

          <div className="row isotope-grid">
            {loading ? renderSkeletonProducts() : currentProducts.map(product => (
              <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item">
                <div className="block2">
                  <div className="block2-pic hov-img0">
                    <img src={product.image} alt="IMG-PRODUCT" />
                    <button 
                      className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04"
                      onClick={() => openModal(product)}
                    >
                      Quick View
                    </button>
                  </div>

                  <div className="block2-txt flex-w flex-t p-t-14">
                    <div className="block2-txt-child1 flex-col-l">
                      <Link to={`/product-detail/${product.id}`} className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                        {product.name}
                      </Link>
                      <span className="stext-105 cl3">{product.price}</span>
                    </div>

                    <div className="block2-txt-child2 flex-r p-t-3">
                      <button 
                        className={`btn-addwish-b2 js-addwish-b2 dis-block pos-relative ${isProductInWishlist(product.id) ? 'js-addedwish-b2' : ''}`}
                        onClick={(e) => {
                          e.preventDefault();
                          handleAddToWishlist(product.id, product.name);
                        }}
                        disabled={wishlistActionLoading[product.id]}
                        style={{ 
                          opacity: wishlistActionLoading[product.id] ? 0.6 : 1,
                          cursor: wishlistActionLoading[product.id] ? 'not-allowed' : 'pointer'
                        }}
                      >
                        {wishlistActionLoading[product.id] ? (
                          <i className="fa fa-spinner fa-spin" style={{fontSize: '16px', color: '#ccc'}}></i>
                        ) : (
                          <>
                            <img className="icon-heart1 dis-block trans-04" src={iconHeart1} alt="ICON" />
                            <img className="icon-heart2 dis-block trans-04 ab-t-l" src={iconHeart2} alt="ICON" />
                          </>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            
            {/* No products found state */}
            {!loading && currentProducts.length === 0 && (
              <div className="col-12 text-center p-t-50 p-b-50">
                <div className="m-b-25">
                  <i className="zmdi zmdi-search" style={{fontSize: '80px', color: '#ccc'}}></i>
                </div>
                <h4 className="mtext-105 cl2 p-b-20">No Products Found</h4>
                <p className="stext-113 cl6 p-b-30">
                  {searchTerm || activeFilter !== '*' 
                    ? `No products match your search "${searchTerm}" and filter "${activeFilter === '*' ? 'All Products' : activeFilter}"`
                    : 'No products are currently available.'
                  }
                </p>
                {(searchTerm || activeFilter !== '*') && (
                  <button 
                    onClick={() => {
                      setSearchTerm('');
                      setActiveFilter('*');
                    }}
                    className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer"
                  >
                    Clear Filters
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex-c-m flex-w w-full p-t-38">
              <div className="flex-c-m flex-w w-full">
                {/* Pagination Info */}
                <div className="flex-c-m stext-106 cl6 p-t-10 m-r-20">
                  Showing {indexOfFirstProduct + 1} to {Math.min(indexOfLastProduct, filteredProducts.length)} of {filteredProducts.length} products
                </div>
                
                {/* Pagination Controls */}
                <div className="flex-c-m flex-w">
                  {renderPagination()}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>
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
                            onClick={(e) => {
                              e.preventDefault();
                              handleAddToCart(selectedProduct.name, selectedProduct.id);
                            }}
                          >
                            Add to cart
                          </button>
                        </div>
                      </div>	
                    </div>

                    <div className="flex-w flex-m p-l-100 p-t-40 respon7">
                      <div className="flex-m bor9 p-r-10 m-r-11">
                        <button 
                          className={`fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 js-addwish-detail tooltip100 ${isProductInWishlist(selectedProduct.id) ? 'active' : ''}`}
                          data-tooltip={isProductInWishlist(selectedProduct.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                          onClick={(e) => {
                            e.preventDefault();
                            handleAddToWishlist(selectedProduct.id, selectedProduct.name);
                          }}
                          disabled={wishlistActionLoading[selectedProduct.id]}
                          style={{ 
                            opacity: wishlistActionLoading[selectedProduct.id] ? 0.6 : 1,
                            cursor: wishlistActionLoading[selectedProduct.id] ? 'not-allowed' : 'pointer'
                          }}
                        >
                          {wishlistActionLoading[selectedProduct.id] ? (
                            <i className="fa fa-spinner fa-spin"></i>
                          ) : (
                            <i className="zmdi zmdi-favorite"></i>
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
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home03;