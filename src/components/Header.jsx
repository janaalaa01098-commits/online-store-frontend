/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import CartPanel from './CartPanel';
import { useAuth } from '../services/AuthContext';
import LoginModal from '../pages/loginModal';
// import RegistrationModal from '../pages/RegistrationModal';

import "../styles/util.css";
import "../styles/main.css";

import logo from "../assets/images/icons/logo-01.png";
import close from "../assets/images/icons/icon-close2.png";


const Header = () => {
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { isAuthenticated, logout } = useAuth();
  // const [showRegistration, setShowRegistration] = useState(false);
  
  const toggleMobileMenu = () => {
    setMobileOpen(prev => !prev);
  };

  const handleLoginSuccess = () => {
    setShowLogin(false);
  };

  // const handleRegistrationSuccess = (userData) => {
  //   console.log('User registered successfully:', userData);
  //   // Handle successful registration (e.g., redirect, show success message, etc.)
  // };

  // Dynamically load legacy jQuery-based scripts once after component mounts
  useEffect(() => {
    // avoid duplicate injection in React 18 StrictMode (effect runs twice in dev)
    if (document.querySelector('script[data-legacy="main"]')) return;
        const scriptMain = document.createElement('script');
        scriptMain.src = `${process.env.PUBLIC_URL}/scripts/main.js`;
        scriptMain.async = true;
    scriptMain.setAttribute('data-legacy','main');
    document.body.appendChild(scriptMain);

        const scriptSlick = document.createElement('script');
        scriptSlick.src = `${process.env.PUBLIC_URL}/scripts/slick-custom.js`;
        scriptSlick.async = true;
    scriptSlick.setAttribute('data-legacy','slick-custom');
    document.body.appendChild(scriptSlick);

        const scriptSwal = document.createElement('script');
        scriptSwal.src = `${process.env.PUBLIC_URL}/vendor/sweetalert/sweetalert.min.js`;
        scriptSwal.async = true;
        scriptSwal.setAttribute('data-legacy','sweetalert');
        document.body.appendChild(scriptSwal);

        // dynamically inject hamburger menu css (for mobile button)
        const linkHamburger = document.createElement('link');
        linkHamburger.rel = 'stylesheet';
        linkHamburger.href = `${process.env.PUBLIC_URL}/vendor/css-hamburgers/hamburgers.min.css`;
        linkHamburger.setAttribute('data-legacy','hamburgers-css');
        document.head.appendChild(linkHamburger);

        // ensure hamburger lines visible (dark color)
        const styleHamburger = document.createElement('style');
        styleHamburger.setAttribute('data-legacy','hamburgers-override');
        styleHamburger.innerHTML = `
      /* only color override */
      .hamburger{display:inline-block;cursor:pointer;}
      .hamburger-inner,.hamburger-inner::before,.hamburger-inner::after{background:#000 !important;}`;
        document.head.appendChild(styleHamburger);

    // Cleanup on unmount
    return () => {
      document.body.removeChild(scriptMain);
      document.body.removeChild(scriptSlick);
      document.head.removeChild(linkHamburger);
      document.head.removeChild(styleHamburger);
    };
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const AuthButtonsDesktop = () => (
    isAuthenticated ? (
      <a className="flex-c-m trans-04 p-lr-25">
        <button style={{ color: '#F75A5A'}} onClick={handleLogout}>Logout</button>
      </a>
    ) : (
      <>
        <a className="flex-c-m trans-04 p-lr-25">
          <button style={{ color: '#DDA853'}} onClick={() => navigate('/registration')}>Registration</button>
        </a>
        <a className="flex-c-m trans-04 p-lr-25">
          <button style={{ color: 'white'}} onClick={() => setShowLogin(true)}>Login</button>
        </a>
      </>
    )
  );

  const AuthButtonsMobile = () => (
    isAuthenticated ? (
      <a className="flex-c-m trans-04 p-lr-25">
        <button style={{ color: '#F75A5A'}} onClick={handleLogout}>Logout</button>
      </a>
    ) : (
      <>
        <a className="flex-c-m trans-04 p-lr-25">
          <button style={{ color: '#DDA853'}} onClick={() => navigate('/registration')}>Registration</button>
        </a>
        <a className="flex-c-m trans-04 p-lr-25">
          <button style={{ color: 'white'}} onClick={() => setShowLogin(true)}>Login</button>
        </a>
      </>
    )
  );

  return (
    <div className="animsition">
      <header>
        {/* Header desktop */}
        <div className="container-menu-desktop">
          {/* Topbar */}
          <div className="top-bar">
            <div className="content-topbar flex-sb-m h-full container">
              <div className="left-top-bar">
                Free shipping for standard order over $100
              </div>

              <div className="right-top-bar flex-w h-full">

              <AuthButtonsDesktop />

                {/* <a className="flex-c-m trans-04 p-lr-25">
                <button 
                  style={{ color: '#DDA853'}}
                  onClick={() => navigate("/registration")}
                >
                  Registration
                </button>
                </a> */}

                {/* <RegistrationModal
                  isOpen={showRegistration}
                  onClose={() => setShowRegistration(false)}
                  onRegistration={handleRegistrationSuccess}
                />

                <a className="flex-c-m trans-04 p-lr-25">
                <button 
                  onClick={() => setShowRegistration(true)}
                  style={{ color: 'white'}}
                >
                  Registration
                </button>
                </a> */}


                {/* <a className="flex-c-m trans-04 p-lr-25">
                <button 
                  onClick={() => setShowLogin(true)}
                  style={{ color: 'white'}}
                >
                  Login
                </button>
                </a> */}

                <a href="/help-faq" className="flex-c-m trans-04 p-lr-25">
                  Help & FAQs
                </a>
      
                <a href="/user-profile" className="flex-c-m trans-04 p-lr-25">
                  Profile
                </a>

              </div>
            </div>
          </div>

          <LoginModal
            isOpen={showLogin}
            onClose={() => setShowLogin(false)}
            onLogin={handleLoginSuccess}
          />


          <div className="wrap-menu-desktop">
            <nav className="limiter-menu-desktop container">
              {/* Logo desktop */}
              <a href="#" className="logo">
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
              <div className="wrap-icon-header flex-w flex-r-m">
                <div className="icon-header-item cl2 hov-cl1 trans-04 p-l-22 p-r-11 js-show-modal-search">
                  <i className="zmdi zmdi-search"></i>
                </div>

                <div className="icon-header-item cl2 hov-cl1 trans-04 p-l-22 p-r-11 icon-header-noti js-show-cart" data-notify="10">
                  <i className="zmdi zmdi-shopping-cart"></i>
                </div>

                <a href="/wishlist" className="dis-block icon-header-item cl2 hov-cl1 trans-04 p-l-22 p-r-11 icon-header-noti" data-notify="0">
                  <i className="zmdi zmdi-favorite-outline"></i>
                </a>
              </div>
            </nav>
          </div>
        </div>

        {/* Header Mobile */}
        <div className="wrap-header-mobile">
          {/* Logo moblie */}
          <div className="logo-mobile">
            <a href="/"><img src={logo} alt="IMG-LOGO" /></a>
          </div>

          {/* Icon header */}
          <div className="wrap-icon-header flex-w flex-r-m m-r-15">
            <div className="icon-header-item cl2 hov-cl1 trans-04 p-r-11 js-show-modal-search">
              <i className="zmdi zmdi-search"></i>
            </div>

            <div className="icon-header-item cl2 hov-cl1 trans-04 p-r-11 p-l-10 icon-header-noti js-show-cart" data-notify="2">
              <i className="zmdi zmdi-shopping-cart"></i>
            </div>

            <a href="/wishlist" className="dis-block icon-header-item cl2 hov-cl1 trans-04 p-r-11 p-l-10 icon-header-noti" data-notify="0">
              <i className="zmdi zmdi-favorite-outline"></i>
            </a>
          </div>

          {/* Button show menu */}
          <div className={`btn-show-menu-mobile hamburger hamburger--squeeze ${mobileOpen ? 'is-active' : ''}`} onClick={toggleMobileMenu}>
            <span className="hamburger-box">
              <span className="hamburger-inner"></span>
            </span>
          </div>
          <LoginModal
            isOpen={showLogin}
            onClose={() => setShowLogin(false)}
            onLogin={handleLoginSuccess}
          />
        </div>

        {/* Menu Mobile */}
        <div className="menu-mobile" style={{display: mobileOpen ? 'block' : 'none'}}>
          <ul className="topbar-mobile">
            <li>
              <div className="left-top-bar">
                Free shipping for standard order over $100
              </div>
            </li>

            <li>
              <div className="right-top-bar flex-w h-full">
                <AuthButtonsMobile />
                {/* <a className="flex-c-m trans-04 p-lr-25">
                <button 
                  style={{ color: '#DDA853'}}
                  onClick={() => navigate("/registration")}
                >
                  Registration
                </button>
                </a> */}

                {/* <a className="flex-c-m trans-04 p-lr-25">
                <button 
                  onClick={() => setShowLogin(true)}
                  style={{ color: 'white'}}
                >
                  Login
                </button>
                </a> */}

                <a href="/help-faq" className="flex-c-m trans-04 p-lr-25">
                  Help & FAQs
                </a>

                <a href="/user-profile" className="flex-c-m trans-04 p-lr-25">
                  Profile
                </a>
              </div>
            </li>
          </ul>
          <LoginModal
            isOpen={showLogin}
            onClose={() => setShowLogin(false)}
            onLogin={handleLoginSuccess}
          />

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

        {/* Modal Search */}
        <div className="modal-search-header flex-c-m trans-04 js-hide-modal-search">
          <div className="container-search-header">
            <button className="flex-c-m btn-hide-modal-search trans-04 js-hide-modal-search">
              <img src={close} alt="CLOSE" />
            </button>

            <form className="wrap-search-header flex-w p-l-15">
              <button className="flex-c-m trans-04">
                <i className="zmdi zmdi-search"></i>
              </button>
              <input className="plh3" type="text" name="search" placeholder="Search..." />
            </form>
          </div>
        </div>
        <CartPanel />
  </header>
</div>
);
};

export default Header;
