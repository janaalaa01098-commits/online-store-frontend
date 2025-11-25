/* eslint-disable jsx-a11y/anchor-is-valid */
/* global $ */
import React, { useState, useEffect, useRef, useCallback } from 'react';
// jQuery is globally available via <script> tag    
import Header from './Header-02';
import Footer from './Footer';

import blog1 from "../assets/images/blog-01.jpg";
import blog2 from "../assets/images/blog-02.jpg";
import blog3 from "../assets/images/blog-03.jpg";

import iconHeart1 from "../assets/images/icons/icon-heart-01.png";    
import iconHeart2 from "../assets/images/icons/icon-heart-02.png";

import iconClose1 from "../assets/images/icons/icon-close.png";

import slide1 from "../assets/images/slide-03.jpg";
import slide2 from "../assets/images/slide-02.jpg";
import slide3 from "../assets/images/slide-04.jpg";

import banner1 from "../assets/images/banner-04.jpg";
import banner2 from "../assets/images/banner-05.jpg";
import banner3 from "../assets/images/banner-06.jpg";


import product1 from "../assets/images/product-01.jpg";
import product2 from "../assets/images/product-02.jpg";
import product3 from "../assets/images/product-03.jpg";
import product4 from '../assets/images/product-04.jpg';




const Home02 = () => {
  const [activeTab, setActiveTab] = useState('best-seller');
  const [activeFilter] = useState('*');
  // const [showFilter, setShowFilter] = useState(false);
  // const [showSearch, setShowSearch] = useState(false);
  const [searchTerm] = useState('');
  
  const [showModal, setShowModal] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [selectedImageIndex, setSelectedImageIndex] = useState(0);

  // Refs for jQuery integration
  // const _modalRef = useRef(null);
  const galleryRef = useRef(null);

  // Products data with proper structure
  const products = [
    {
      id: 1,
      name: "Esprit Ruffle Shirt",
      price: "$16.64",
      image: product1,
      category: "women",
      detailImages: [product1, product2, product3],
      description: "Nulla eget sem vitae eros pharetra viverra. Nam vitae luctus ligula. Mauris consequat ornare feugiat."
    },
    {
      id: 2,
      name: "Only Check Trouser",
      price: "$25.50",
      image: product2,
      category: "men",
      detailImages: [product1, product1, product1],
      description: "Comfortable and stylish trouser for everyday wear."
    },
    {
      id: 3,
      name: "Vintage Inspired Classic",
      price: "$93.20",
      image: product3,
      category: "watches",
      detailImages: [product1, product2, product3],
      description: "Classic vintage-inspired timepiece with modern functionality."
    },
    {
      id: 4,
      name: "Converse All Star Hi Plimsolls",
      price: "$75.00",
      image: product4,
      category: "shoes",
      detailImages: [product1, product2, product3],
      description: "Iconic high-top sneakers for casual and street style."
    }
  ];

  // Tab-specific products mapping
  const tabProducts = {
    'best-seller': products[0], // Esprit Ruffle Shirt
    'featured': products[3],    // Converse All Star Hi Plimsolls
    'sale': products[2],        // Vintage Inspired Classic
    'top-rate': products[1]     // Only Check Trouser
  };

  const filteredProducts = products.filter(product => {
    const matchesFilter = activeFilter === '*' || product.category === activeFilter;
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  // Modal handlers
  const openModal = (product) => {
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

  // const handleFilterClick = (filter) => {
  //   setActiveFilter(filter);
  // };

  const handleTabClick = (tabId) => {
    setActiveTab(tabId);
  };

  const handleAddToWishlist = (productName) => {
    // Use SweetAlert if available, fallback to alert
    if (window.swal) {
      window.swal(productName, "is added to wishlist !", "success");
    } else {
      alert(`${productName} is added to wishlist !`);
    }
  };

  const handleAddToCart = useCallback((productName) => {
    if (selectedProduct) {
      if (!selectedSize || !selectedColor) {
        if (window.swal) {
          window.swal("Error", "Please select size and color before adding to cart.", "error");
        } else {
          alert('Please select size and color before adding to cart.');
        }
        return;
      }
      
      if (window.swal) {
        window.swal(productName, "is added to cart !", "success");
      } else {
        alert(`${productName} (Size: ${selectedSize}, Color: ${selectedColor}, Qty: ${quantity}) is added to cart !`);
      }
      closeModal();
    } else {
      if (window.swal) {
        window.swal(productName, "is added to cart !", "success");
      } else {
        alert(`${productName} is added to cart !`);
      }
    }
  }, [selectedProduct, selectedSize, selectedColor, quantity]);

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

  // Initialize slick carousel when tab changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (window.$ && window.$.fn.slick) {
        $('.slick2').not('.slick-initialized').slick({
          slidesToShow: 4,
          slidesToScroll: 4,
          arrows: false,
          dots: false,
          infinite: false,
          responsive: [
            { breakpoint: 1200, settings: { slidesToShow: 3, slidesToScroll: 3 } },
            { breakpoint: 992,  settings: { slidesToShow: 2, slidesToScroll: 2 } },
            { breakpoint: 768,  settings: { slidesToShow: 1, slidesToScroll: 1 } },
          ],
        });
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTab]);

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
  }, [showModal, selectedProduct, handleAddToCart]);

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
  }, [filteredProducts]);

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

  // Get current tab product
  const currentProduct = tabProducts[activeTab];

  return (
    <div className="animsition">
      {/* Header */}
      <Header />

      {/* Slider */}
      <section className="section-slide">
        <div className="wrap-slick1 rs1-slick1">
          <div className="slick1">
            <div className="item-slick1" style={{ backgroundImage: `url(${slide1})` }}>
              <div className="container h-full">
                <div className="flex-col-l-m h-full p-t-100 p-b-30">
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInDown" data-delay="0">
                    <span className="ltext-202 cl2 respon2">
                      Men New-Season
                    </span>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInUp" data-delay="800">
                    <h2 className="ltext-104 cl2 p-t-19 p-b-43 respon1">
                      Jackets & Coats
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
            <div className="item-slick1" style={{ backgroundImage: `url(${slide2})` }}>
              <div className="container h-full">
                <div className="flex-col-l-m h-full p-t-100 p-b-30">
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInDown" data-delay="0">
                    <span className="ltext-202 cl2 respon2">
                      Men Collection 2026
                    </span>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInUp" data-delay="800">
                    <h2 className="ltext-104 cl2 p-t-19 p-b-43 respon1">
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
            <div className="item-slick1" style={{ backgroundImage: `url(${slide3})` }}>
              <div className="container h-full">
                <div className="flex-col-l-m h-full p-t-100 p-b-30">
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInDown" data-delay="0">
                    <span className="ltext-202 cl2 respon2">
                      Women Collection 2025
                    </span>
                  </div>
                    
                  <div className="layer-slick1 animated visible-false" data-appear="fadeInUp" data-delay="800">
                    <h2 className="ltext-104 cl2 p-t-19 p-b-43 respon1">
                      New arrivals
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
          </div>
        </div>
      </section>

      {/* Banner */}
      <div className="sec-banner bg0">
        <div className="flex-w flex-c-m">
          <div className="size-202 m-lr-auto respon4">
            {/* Block1 */}
            <div className="block1 wrap-pic-w">
              <img src={banner1} alt="IMG-BANNER" />

              <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                <div className="block1-txt-child1 flex-col-l">
                  <span className="block1-name ltext-102 trans-04 p-b-8">
                    Women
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
          <div className="size-202 m-lr-auto respon4">
            {/* Block1 */}
            <div className="block1 wrap-pic-w">
              <img src={banner2} alt="IMG-BANNER" />

              <a href="/product" className="block1-txt ab-t-l s-full flex-col-l-sb p-lr-38 p-tb-34 trans-03 respon3">
                <div className="block1-txt-child1 flex-col-l">
                  <span className="block1-name ltext-102 trans-04 p-b-8">
                    Men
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
          <div className="size-202 m-lr-auto respon4">
            {/* Block1 */}
            <div className="block1 wrap-pic-w">
              <img src={banner3} alt="IMG-BANNER" />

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
        </div>
      </div>

      {/* Product */}
      <section className="sec-product bg0 p-t-100 p-b-50">
        <div className="container">
          <div className="p-b-32">
            <h3 className="ltext-105 cl5 txt-center respon1">
              Store Overview
            </h3>
          </div>

          {/* Tab01 */}
          <div className="tab01">
            {/* Nav tabs */}
            <ul className="nav nav-tabs" role="tablist">
              <li className="nav-item p-b-10">
                <a 
                  className={`nav-link ${activeTab === 'best-seller' ? 'active' : ''}`}
                  onClick={() => handleTabClick('best-seller')}
                  href="#best-seller"
                  role="tab"
                >
                  Best Seller
                </a>
              </li>

              <li className="nav-item p-b-10">
                <a 
                  className={`nav-link ${activeTab === 'featured' ? 'active' : ''}`}
                  onClick={() => handleTabClick('featured')}
                  href="#featured"
                  role="tab"
                >
                  Featured
                </a>
              </li>

              <li className="nav-item p-b-10">
                <a 
                  className={`nav-link ${activeTab === 'sale' ? 'active' : ''}`}
                  onClick={() => handleTabClick('sale')}
                  href="#sale"
                  role="tab"
                >
                  Sale
                </a>
              </li>

              <li className="nav-item p-b-10">
                <a 
                  className={`nav-link ${activeTab === 'top-rate' ? 'active' : ''}`}
                  onClick={() => handleTabClick('top-rate')}
                  href="#top-rate"
                  role="tab"
                >
                  Top Rate
                </a>
              </li>
            </ul>

            {/* Tab panes */}
            <div className="tab-content p-t-50">
              {/* Dynamic Tab Content */}
              <div className="tab-pane fade show active" role="tabpanel">
                <div className="wrap-slick2">
                  <div className="slick2">
                    <div className="item-slick2 p-l-15 p-r-15 p-t-15 p-b-15">
                      <div className="product-center">
                        <div className="block2">
                          <div className="block2-pic hov-img0">
                            <img src={currentProduct.image} alt="IMG-PRODUCT" />

                            <button 
                              className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04"
                              onClick={() => openModal(currentProduct)}
                            >
                              Quick View
                            </button>
                          </div>

                          <div className="block2-txt flex-w flex-t p-t-14">
                            <div className="block2-txt-child1 flex-col-l">
                              <a href="/product-detail" className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
                                {currentProduct.name}
                              </a>

                              <span className="stext-105 cl3">
                                {currentProduct.price}
                              </span>
                            </div>

                            <div className="block2-txt-child2 flex-r p-t-3">
                              <button 
                                className="btn-addwish-b2 dis-block pos-relative js-addwish-b2"
                                onClick={() => handleAddToWishlist(currentProduct.name)}
                              >
                                <img className="icon-heart1 dis-block trans-04" src={iconHeart1} alt="ICON" />
                                <img className="icon-heart2 dis-block trans-04 ab-t-l" src={iconHeart2} alt="ICON" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="sec-blog bg0 p-t-60 p-b-90">
        <div className="container">
          <div className="p-b-66">
            <h3 className="ltext-105 cl5 txt-center respon1">
              Our Blogs
            </h3>
          </div>

          <div className="row">
            <div className="col-sm-6 col-md-4 p-b-40">
              <div className="blog-item">
                <div className="hov-img0">
                  <a href="/blog-detail">
                    <img src={blog1} alt="IMG-BLOG" />
                  </a>
                </div>

                <div className="p-t-15">
                  <div className="stext-107 flex-w p-b-14">
                    <span className="m-r-3">
                      <span className="cl4">
                        By
                      </span>

                      <span className="cl5">
                        Nancy Ward
                      </span>
                    </span>

                    <span>
                      <span className="cl4">
                        on
                      </span>

                      <span className="cl5">
                        July 22, 2017 
                      </span>
                    </span>
                  </div>

                  <h4 className="p-b-12">
                    <a href="/blog-detail" className="mtext-101 cl2 hov-cl1 trans-04">
                      8 Inspiring Ways to Wear Dresses in the Winter
                    </a>
                  </h4>

                  <p className="stext-108 cl6">
                    Duis ut velit gravida nibh bibendum commodo. Suspendisse pellentesque mattis augue id euismod. Interdum et male-suada fames
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 p-b-40">
              <div className="blog-item">
                <div className="hov-img0">
                  <a href="/blog-detail">
                    <img src={blog2} alt="IMG-BLOG" />
                  </a>
                </div>

                <div className="p-t-15">
                  <div className="stext-107 flex-w p-b-14">
                    <span className="m-r-3">
                      <span className="cl4">
                        By
                      </span>

                      <span className="cl5">
                        Nancy Ward
                      </span>
                    </span>

                    <span>
                      <span className="cl4">
                        on
                      </span>

                      <span className="cl5">
                        July 22, 2017 
                      </span>
                    </span>
                  </div>

                  <h4 className="p-b-12">
                    <a href="/blog-detail" className="mtext-101 cl2 hov-cl1 trans-04">
                      The Great Big List of Men’s Gifts for the Holidays
                    </a>
                  </h4>

                  <p class="stext-108 cl6">
                    Nullam scelerisque, lacus sed consequat laoreet, dui enim iaculis leo, eu viverra ex nulla in tellus. Nullam nec ornare tellus, ac fringilla lacus. Ut sit ame
                  </p>
                </div>
              </div>
            </div>
            <div className="col-sm-6 col-md-4 p-b-40">
              <div className="blog-item">
                <div className="hov-img0">
                  <a href="/blog-detail">
                    <img src={blog3} alt="IMG-BLOG" />
                  </a>
                </div>

                <div className="p-t-15">
                  <div className="stext-107 flex-w p-b-14">
                    <span className="m-r-3">
                      <span className="cl4">
                        By
                      </span>

                      <span className="cl5">
                        Nancy Ward
                      </span>
                    </span>

                    <span>
                      <span className="cl4">
                        on
                      </span>

                      <span className="cl5">
                        July 22, 2017 
                      </span>
                    </span>
                  </div>

                  <h4 className="p-b-12">
                    <a href="/blog-detail" className="mtext-101 cl2 hov-cl1 trans-04">
                      5 Winter-to-Spring Fashion Trends to Try Now
                    </a>
                  </h4>

                  <p class="stext-108 cl6">
                    Proin nec vehicula lorem, a efficitur ex. Nam vehicula nulla vel erat tincidunt, sed hendrerit ligula porttitor. Fusce sit amet maximus nunc
                  </p>
                </div>
              </div>
            </div>
          </div>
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
                          <div className="rs1-select2 bor8 bg0">
                            <select 
                              className="js-select2" 
                              name="size"
                              value={selectedSize}
                              onChange={handleSizeChange}
                            >
                              <option value="">Choose an option</option>
                              <option value="S">Size S</option>
                              <option value="M">Size M</option>
                              <option value="L">Size L</option>
                              <option value="XL">Size XL</option>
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
                            <select 
                              className="js-select2" 
                              name="color"
                              value={selectedColor}
                              onChange={handleColorChange}
                            >
                              <option value="">Choose an option</option>
                              <option value="Red">Red</option>
                              <option value="Blue">Blue</option>
                              <option value="White">White</option>
                              <option value="Grey">Grey</option>
                            </select>
                            <div className="dropDownSelect2"></div>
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
                            handleAddToWishlist(selectedProduct.name);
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

export default Home02;