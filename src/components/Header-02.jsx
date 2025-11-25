import React, { useState, useEffect } from 'react';

import CartPanel from './CartPanel';

import logo from '../assets/images/icons/logo-01.png';
import close from '../assets/images/icons/icon-close2.png';



const Header02 = () => {
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  // const [showSidebar, setShowSidebar] = useState(false);
  const [showCart, setShowCart] = useState(false);
  

  // Initialize scripts after component mounts
  useEffect(() => {
    // Select2 initialization
    if (window.$ && window.$.fn.select2) {
      window.$(".js-select2").each(function() {
        window.$(this).select2({
          minimumResultsForSearch: 20,
          dropdownParent: window.$(this).next('.dropDownSelect2')
        });
      });
    }

    // Parallax initialization
    if (window.$ && window.$('.parallax100').parallax100) {
      window.$('.parallax100').parallax100();
    }

    // Magnific Popup initialization
    if (window.$ && window.$.fn.magnificPopup) {
      window.$('.gallery-lb').each(function() {
        window.$(this).magnificPopup({
          delegate: 'a',
          type: 'image',
          gallery: {
            enabled: true
          },
          mainClass: 'mfp-fade'
        });
      });
    }

    // Wishlist and cart handlers
    if (window.$ && window.swal) {
      window.$('.js-addwish-b2').on('click', function(e) {
        e.preventDefault();
      });

      window.$('.js-addwish-b2').each(function() {
        const nameProduct = window.$(this).parent().parent().find('.js-name-b2').html();
        window.$(this).on('click', function() {
          window.swal(nameProduct, "is added to wishlist !", "success");
          window.$(this).addClass('js-addedwish-b2');
          window.$(this).off('click');
        });
      });

      window.$('.js-addwish-detail').each(function() {
        const nameProduct = window.$(this).parent().parent().parent().find('.js-name-detail').html();
        window.$(this).on('click', function() {
          window.swal(nameProduct, "is added to wishlist !", "success");
          window.$(this).addClass('js-addedwish-detail');
          window.$(this).off('click');
        });
      });

      window.$('.js-addcart-detail').each(function() {
        const nameProduct = window.$(this).parent().parent().parent().parent().find('.js-name-detail').html();
        window.$(this).on('click', function() {
          window.swal(nameProduct, "is added to cart !", "success");
        });
      });
    }

    // Perfect Scrollbar initialization
    if (window.$ && window.PerfectScrollbar) {
      window.$('.js-pscroll').each(function() {
        window.$(this).css('position', 'relative');
        window.$(this).css('overflow', 'hidden');
        const ps = new window.PerfectScrollbar(this, {
          wheelSpeed: 1,
          scrollingThreshold: 1000,
          wheelPropagation: false,
        });

        window.$(window).on('resize', function() {
          ps.update();
        });
      });
    }
  }, []);

  const toggleMobileMenu = () => {
    setShowMobileMenu(!showMobileMenu);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  // const toggleSidebar = () => {
  //   setShowSidebar(!showSidebar);
  // };

  const toggleCart = () => {
    setShowCart(!showCart);
  };

  


  return (
    <div className="animsition">
      {/* Header */}
      <header className="header-v2">
        {/* Header desktop */}
        <div className="container-menu-desktop trans-03">
          <div className="wrap-menu-desktop">
            <nav className="limiter-menu-desktop p-l-45">
              {/* Logo desktop */}
              <a href="/home-02" className="logo">
                <img src={logo} alt="IMG-LOGO" />
              </a>

              {/* Menu desktop */}
              <div className="menu-desktop">
                <ul className="main-menu">
                  <li className="active-menu">
                    <a href="/">Home</a>
                    <ul className="sub-menu">
                      <li><a href="/">Homepage 1</a></li>
                      <li><a href="/home-02">Homepage 2</a></li>
                      <li><a href="/home-03">Homepage 3</a></li>
                    </ul>
                  </li>

                  <li className="label1" data-label1="hot">
                    <a href="/product">Shop</a>
                  </li>

                  <li>
                    <a href="/shoping-cart">Features</a>
                  </li>

                  <li>
                    <a href="/blog">Blog</a>
                  </li>

                  <li>
                    <a href="/about">About</a>
                  </li>

                  <li>
                    <a href="/contact">Contact</a>
                  </li>
                </ul>
              </div>

              {/* Icon header */}
              <div className="wrap-icon-header flex-w flex-r-m h-full">
                <div className="flex-c-m h-full p-r-24">
                  <div 
                    className="icon-header-item cl2 hov-cl1 trans-04 p-lr-11 js-show-modal-search"
                    onClick={toggleSearch}
                  >
                    <i className="zmdi zmdi-search"></i>
                  </div>
                </div>

                <div className="flex-c-m h-full p-l-18 p-r-25 bor5">
                  <div 
                    className="icon-header-item cl2 hov-cl1 trans-04 p-lr-11 icon-header-noti js-show-cart" 
                    data-notify="2"
                    onClick={toggleCart}
                  >
                    <i className="zmdi zmdi-shopping-cart"></i>
                  </div>
                </div>

                <div className="flex-c-m h-full p-r-24">
                <a href="/wishlist" className="dis-block icon-header-item cl2 hov-cl1 trans-04 p-l-22 p-r-11 icon-header-noti" data-notify="0">
                  <i className="zmdi zmdi-favorite-outline"></i>
                </a>
                </div>
                
                {/* <div className="flex-c-m h-full p-lr-19">
                  <div 
                    className="icon-header-item cl2 hov-cl1 trans-04 p-lr-11 js-show-sidebar"
                    onClick={toggleSidebar}
                  >
                    <i className="zmdi zmdi-menu"></i>
                  </div>
                </div> */}
              </div>
            </nav>
          </div>
        </div>
        {/* Header Mobile */}
        <div className="wrap-header-mobile">
          {/* Logo mobile */}
          <div className="logo-mobile">
            <a href="/home-02">
              <img src={logo} alt="IMG-LOGO" />
            </a>
          </div>

          {/* Icon header */}
          <div className="wrap-icon-header flex-w flex-r-m h-full m-r-15">
            <div className="flex-c-m h-full p-r-10 p-lr-10 bor5">
              <div 
                className="icon-header-item cl2 hov-cl1 trans-04 p-lr-11 js-show-modal-search"
                onClick={toggleSearch}
              >
                <i className="zmdi zmdi-search"></i>
              </div>
            </div>

            <div className="flex-c-m h-full p-r-0 p-lr-0">
              <div 
                className="icon-header-item cl2 hov-cl1 trans-04 p-lr-15 icon-header-noti js-show-cart" 
                data-notify="2"
                onClick={toggleCart}
              >
                <i className="zmdi zmdi-shopping-cart"></i>
              </div>
            </div>
          </div>

          <div className="flex-c-m h-full p-r-10 p-lr-0 bor5">
            <a href="/wishlist" className="dis-block icon-header-item cl2 hov-cl1 trans-04 p-l-15 p-r-11 icon-header-noti" data-notify="0">
              <i className="zmdi zmdi-favorite-outline"></i>
            </a>
          </div>
          
          {/* Button show menu */}
          <div 
            className={`btn-show-menu-mobile hamburger hamburger--squeeze ${showMobileMenu ? 'is-active' : ''}`}
            onClick={toggleMobileMenu}
          >
            <span className="hamburger-box">
              <span className="hamburger-inner"></span>
            </span>
          </div>
        </div>

        {/* Menu Mobile */}
        <div className={`menu-mobile ${showMobileMenu ? 'show-menu-mobile' : ''}`}>
          <ul className="main-menu-m">
            <li>
              <a href="/">Home</a>
              <ul className="sub-menu-m">
                <li><a href="/">Homepage 1</a></li>
                <li><a href="/home-02">Homepage 2</a></li>
                <li><a href="/home-03">Homepage 3</a></li>
              </ul>
              <span className="arrow-main-menu-m">
                <i className="fa fa-angle-right" aria-hidden="true"></i>
              </span>
            </li>

            <li>
              <a href="/product" className="label1 rs1" data-label1="hot">Shop</a>
            </li>

            <li>
              <a href="/shoping-cart" >Features</a>
            </li>

            <li>
              <a href="/blog">Blog</a>
            </li>

            <li>
              <a href="/about">About</a>
            </li>

            <li>
              <a href="/contact">Contact</a>
            </li>
          </ul>
        </div>

        {/* Modal Search */}
        <div className={`modal-search-header flex-c-m trans-04 ${showSearch ? 'show-modal-search' : ''} js-hide-modal-search`}>
          <div className="container-search-header">
            <button 
              className="flex-c-m btn-hide-modal-search trans-04 js-hide-modal-search"
              onClick={toggleSearch}
            >
              <img src={close} alt="CLOSE" />
            </button>

            <form className="wrap-search-header flex-w p-l-15">
              <button className="flex-c-m trans-04" type="submit">
                <i className="zmdi zmdi-search"></i>
              </button>
              <input className="plh3" type="text" name="search" placeholder="Search..." />
            </form>
          </div>
        </div>

      </header>
        <CartPanel />
        {/* <Sidebar showSidebar={showSidebar} setShowSidebar={setShowSidebar} /> */}
    </div>
  );
};

export default Header02;