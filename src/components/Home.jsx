/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState, useRef, useCallback } from 'react';
import { productAPI, wishlistAPI, cartAPI } from '../services/api';
import { useAuth } from '../services/AuthContext';
import Header from './Header';
import CartPanel from './CartPanel';
import Footer from './Footer';
import "../styles/util.css";
import "../styles/main.css";
import { Link } from 'react-router-dom';

import slide1 from "../assets/images/slide-01.jpg";
import slide2 from "../assets/images/slide-02.jpg";
import slide3 from "../assets/images/slide-03.jpg";

import banner1 from "../assets/images/banner-01.jpg";
import banner2 from "../assets/images/banner-02.jpg";
import banner3 from "../assets/images/banner-03.jpg";

import product1 from "../assets/images/product-01.jpg";
import product2 from "../assets/images/product-02.jpg";
import product3 from "../assets/images/product-03.jpg";
import product4 from '../assets/images/product-04.jpg';

import iconHeart1 from "../assets/images/icons/icon-heart-01.png";    
import iconHeart2 from "../assets/images/icons/icon-heart-02.png";

import iconClose1 from "../assets/images/icons/icon-close.png";

const HomePage = () => {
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
  const [quantity, setQuantity] = useState(1);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  const [visibleCount, setVisibleCount] = useState(10);
  const [loadingMore, setLoadingMore] = useState(false);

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
      
      // Fallback to static products if API fails
      // setProducts([
      //   {
      //     id: 1,
      //     name: "Esprit Ruffle Shirt",
      //     price: "$16.64",
      //     image: product1,
      //     category: "women",
      //     detailImages: [product1, product2, product3],
      //     description: "Nulla eget sem vitae eros pharetra viverra. Nam vitae luctus ligula. Mauris consequat ornare feugiat."
      //   },
      //   {
      //     id: 2,
      //     name: "Only Check Trouser",
      //     price: "$25.50",
      //     image: product2,
      //     category: "men",
      //     detailImages: [product1, product1, product1],
      //     description: "Comfortable and stylish trouser for everyday wear."
      //   },
      //   {
      //     id: 3,
      //     name: "Vintage Inspired Classic",
      //     price: "$93.20",
      //     image: product3,
      //     category: "watches",
      //     detailImages: [product1, product2, product3],
      //     description: "Classic vintage-inspired timepiece with modern functionality."
      //   },
      //   {
      //     id: 4,
      //     name: "Converse All Star Hi Plimsolls",
      //     price: "$75.00",
      //     image: product4,
      //     category: "shoes",
      //     detailImages: [product1, product2, product3],
      //     description: "Iconic high-top sneakers for casual and street style."
      //   },
      //   {
      //     id: 5,
      //     name: "Vintage Inspired Classic",
      //     price: "$93.20",
      //     image: product3,
      //     category: "bag",
      //     detailImages: [product1, product2, product3],
      //     description: "Classic vintage-inspired timepiece with modern functionality."
      //   },
      // ]);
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
      // Don't show error to user for wishlist loading, just log it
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

  // Reset visible count when search term changes
  useEffect(() => {
    setVisibleCount(10);
  }, [searchTerm]);

  const openModal = (product) => {
    console.log('openModal', product);
    setSelectedProduct(product);
    setQuantity(1);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setSelectedImageIndex(0); // Reset selected image index
  };

  // Refs for jQuery integration
  const galleryRef = useRef(null);

  const filteredProducts = products.filter(product => {
    const matchesFilter = activeFilter === '*' || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  const handleFilterClick = (filter) => {
    setActiveFilter(filter);
    setVisibleCount(10); // Reset to show first 10 products
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProduct(null);
    setQuantity(1);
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
        handleCloseModal();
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
            } else {
              alert(`${nameProduct} is added to wishlist !`);
            }
          });
        }
      }, 100);

      return () => clearTimeout(timer);
    }
  }, [showModal, selectedProduct]);

  // Handle escape key to close modal
  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && showModal) {
        closeModal();
      }
    };

    if (showModal) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [showModal]);

  const handleLoadMore = () => {
    setLoadingMore(true);
    // Simulate loading delay
    setTimeout(() => {
      setVisibleCount((prev) => prev + 10);
      setLoadingMore(false);
    }, 500);
  };

  return (
    <div className="animsition">
      <Header />
      <CartPanel />
      
      {/* Slider */}
      <section className="section-slide">
        <div className="wrap-slick1">
          <div className="slick1">
            <div className="item-slick1" style={{backgroundImage: `url(${slide1})`}}>
              <div className="container h-full">
                <div className="flex-col-l-m h-full p-t-100 p-b-30 respon5">
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInDown" data-delay="0">
                    <span className="ltext-101 cl2 respon2">
                      Women Collection 2018
                    </span>
                  </div>
                  
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInUp" data-delay="800">
                    <h2 className="ltext-201 cl2 p-t-19 p-b-43 respon1">
                      NEW SEASON
                    </h2>
                  </div>
                  
                  <div className="layer-slick1 animated visible-false" data-appear="zoomIn" data-delay="1600">
                    <a href="/product" className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="item-slick1" style={{backgroundImage: `url(${slide2})`}}>
              <div className="container h-full">
                <div className="flex-col-l-m h-full p-t-100 p-b-30 respon5">
                  <div className="layer-slick1 animated visible-false" data-appear="rollIn" data-delay="0">
                    <span className="ltext-101 cl2 respon2">
                      Men New-Season
                    </span>
                  </div>
                  
                  <div className="layer-slick1 animated visible-false" data-appear="lightSpeedIn" data-delay="800">
                    <h2 className="ltext-201 cl2 p-t-19 p-b-43 respon1">
                      Jackets & Coats
                    </h2>
                  </div>
                  
                  <div className="layer-slick1 animated visible-false" data-appear="slideInUp" data-delay="1600">
                    <a href="/product" className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="item-slick1" style={{backgroundImage: `url(${slide3})`}}>
              <div className="container h-full">
                <div className="flex-col-l-m h-full p-t-100 p-b-30 respon5">
                  <div className="layer-slick1 animated visible-false" data-appear="rotateInDownLeft" data-delay="0">
                    <span className="ltext-101 cl2 respon2">
                      Men Collection 2018
                    </span>
                  </div>
                  
                  <div className="layer-slick1 animated visible-false" data-appear="rotateInUpRight" data-delay="800">
                    <h2 className="ltext-201 cl2 p-t-19 p-b-43 respon1">
                      NEW ARRIVALS
                    </h2>
                  </div>
                  
                  <div className="layer-slick1 animated visible-false" data-appear="rotateIn" data-delay="1600">
                    <a href="/product" className="flex-c-m stext-101 cl0 size-101 bg1 bor1 hov-btn1 p-lr-15 trans-04">
                      Shop Now
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner */}
      <div className="sec-banner bg0 p-t-80 p-b-50">
        <div className="container">
          <div className="row">
            <div className="col-md-6 col-xl-4 p-b-30 m-lr-auto">
              <div className="block1 wrap-pic-w">
                <img src={banner1} alt="IMG-BANNER" />
                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Women
                    </span>
                    <span className="block1-info stext-102 trans-04">
                      Spring 2018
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

            <div className="col-md-6 col-xl-4 p-b-30 m-lr-auto">
              <div className="block1 wrap-pic-w">
                <img src={banner2} alt="IMG-BANNER" />
                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Men
                    </span>
                    <span className="block1-info stext-102 trans-04">
                      Spring 2018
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

            <div className="col-md-6 col-xl-4 p-b-30 m-lr-auto">
              <div className="block1 wrap-pic-w">
                <img src={banner3} alt="IMG-BANNER" />
                <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                  <div className="block1-txt-child1 flex-col-l">
                    <span className="block1-name ltext-102 trans-04 p-b-8">
                      Accessories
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
          </div>
        </div>
      </div>

      {/* Product */}
      <section className="bg0 p-t-23 p-b-140">
        <div className="container">
          <div className="p-b-10">
            <h3 className="ltext-103 cl5">
              Product Overview
            </h3>
          </div>

          {/* Filter */}
          <div className="flex-w flex-sb-m p-b-52">
            <div className="flex-w flex-l-m filter-tope-group m-tb-10">
              <button
                className={`stext-106 cl6 hov1 bor3 trans-04 m-r-32 m-tb-5 ${activeFilter === '*' ? 'how-active1' : ''}`}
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

          {/* Product Count */}
          {!loading && filteredProducts.length > 0 && (
            <div className="flex-w flex-sb-m p-b-20">
              <div className="stext-107 cl6">
                Showing {Math.min(visibleCount, filteredProducts.length)} of {filteredProducts.length} products
              </div>
            </div>
          )}

          {/* Error Message */}
          {error && (
            <div className="alert alert-danger m-b-20">
              <p>{error}</p>
            </div>
          )}

          {/* Loading Indicator */}
          {loading ? (
            <div className="txt-center p-t-50 p-b-50">
              <i className="fa fa-spinner fa-spin" style={{fontSize: '40px', color: '#ccc'}}></i>
              <p className="stext-111 cl6 p-t-20">Loading products...</p>
            </div>
          ) : (
            /* Product Grid */
            <div className="products-grid">
              {filteredProducts.slice(0, visibleCount).map((product) => (
                <div key={product.id} className="product-card">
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
                        <Link 
                          to={`/product-detail/${product.id}`} 
                          className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6"
                          onClick={(e) => {
                            // Prevent event bubbling to parent elements
                            e.stopPropagation();
                            console.log('Navigating to product:', product.id);
                          }}
                        >
                          {product.name}
                        </Link>
                        <span className="stext-105 cl3">{product.price}</span>
                      </div>
                      <div className="block2-txt-child2 flex-r p-t-3">
                        <button 
                          className="btn-addwish-b2 js-addwish-b2 dis-block pos-relative"
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            handleAddToWishlist(product.id, product.name);
                          }}
                          disabled={wishlistActionLoading[product.id]}
                          style={{ opacity: wishlistActionLoading[product.id] ? 0.6 : 1 }}
                        >
                          {wishlistActionLoading[product.id] ? (
                            <i className="fa fa-spinner fa-spin" style={{ fontSize: '16px' }}></i>
                          ) : (
                            <>
                              <img 
                                className={`icon-heart1 dis-block trans-04 ${isProductInWishlist(product.id) ? 'active' : ''}`} 
                                src={iconHeart1} 
                                alt="ICON" 
                              />
                              <img 
                                className={`icon-heart2 dis-block trans-04 ab-t-l ${isProductInWishlist(product.id) ? 'active' : ''}`} 
                                src={iconHeart2} 
                                alt="ICON" 
                              />
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Load More Button */}
          {visibleCount < filteredProducts.length && (
            <div className="flex-c-m flex-w w-full p-t-45">
              <button 
                onClick={handleLoadMore} 
                className="flex-c-m stext-101 cl5 size-103 bg2 bor1 hov-btn1 p-lr-15 trans-04"
              >
                Load More
              </button>
            </div>
          )}

          {/* No More Products Message */}
          {visibleCount >= filteredProducts.length && filteredProducts.length > 0 && (
            <div className="txt-center p-t-45">
              <p className="stext-111 cl6">No more products to load</p>
            </div>
          )}

          {/* No Products Found */}
          {filteredProducts.length === 0 && !loading && (
            <div className="txt-center p-t-50 p-b-50">
              <i className="fa fa-search" style={{fontSize: '60px', color: '#ccc', marginBottom: '20px'}}></i>
              <p className="stext-111 cl6">No products found matching your criteria</p>
            </div>
          )}
        </div>
      </section>

      {/* Product Modal */}
      {showModal && selectedProduct && (
        <div className={`wrap-modal1 js-modal1 p-t-60 p-b-20 ${showModal ? 'show-modal1' : ''}`}>
          <div className="overlay-modal1 js-hide-modal1" onClick={closeModal}></div>

          <div className="container">
            <div className="bg0 p-t-60 p-b-30 p-lr-15-lg how-pos3-parent">
              <button className="how-pos3 hov3 trans-04 js-hide-modal1" onClick={closeModal}>
                <img src={iconClose1} alt="CLOSE" />
              </button>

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
                            onClick={() => handleAddToCart(selectedProduct.name, selectedProduct.id)}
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
                          className={`fs-14 cl3 hov-cl1 trans-04 lh-10 p-lr-5 p-tb-2 js-addwish-detail tooltip100 ${isProductInWishlist(selectedProduct.id) ? 'active' : ''}`}
                          data-tooltip={isProductInWishlist(selectedProduct.id) ? "Remove from Wishlist" : "Add to Wishlist"}
                          onClick={(e) => {
                            e.preventDefault();
                            handleAddToWishlist(selectedProduct.id, selectedProduct.name);
                          }}
                          style={{ 
                            opacity: wishlistActionLoading[selectedProduct.id] ? 0.6 : 1,
                            pointerEvents: wishlistActionLoading[selectedProduct.id] ? 'none' : 'auto'
                          }}
                        >
                          {wishlistActionLoading[selectedProduct.id] ? (
                            <i className="fa fa-spinner fa-spin"></i>
                          ) : (
                            <i className={`zmdi zmdi-favorite ${isProductInWishlist(selectedProduct.id) ? 'active' : ''}`}></i>
                          )}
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
      )}
      
      <Footer />
    </div>
  );
};

// Add CSS styles for wishlist active state
const styles = `
  <style>
    .icon-heart1.active,
    .icon-heart2.active {
      opacity: 1 !important;
      transform: scale(1.1);
    }
    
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

export default HomePage;