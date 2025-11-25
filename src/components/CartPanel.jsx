/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { cartAPI } from '../services/api';
import { useAuth } from '../services/AuthContext';

import "../styles/util.css";
import "../styles/main.css";

import itemCart1 from "../assets/images/item-cart-01.jpg";
import itemCart2 from "../assets/images/item-cart-02.jpg";
import itemCart3 from "../assets/images/item-cart-03.jpg";

const CartPanel = () => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [total, setTotal] = useState(0);

  // Load cart data
  const loadCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCartItems([]);
      setTotal(0);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const cartData = await cartAPI.getUserCart();
      setCartItems(cartData);
      
      // Calculate total
      const cartTotal = cartData.reduce((sum, item) => {
        return sum + (parseFloat(item.price) * item.quantity);
      }, 0);
      setTotal(cartTotal);
    } catch (error) {
      console.error('Error loading cart:', error);
      setError(error.response?.data?.error || 'Failed to load cart');
      setCartItems([]);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Update cart item quantity
  const updateQuantity = async (cartItemId, newQuantity) => {
    if (!isAuthenticated) return;

    try {
      await cartAPI.updateCartItemQuantity(cartItemId, newQuantity);
      await loadCart(); // Reload cart to get updated data
    } catch (error) {
      console.error('Error updating quantity:', error);
      const errorMessage = error.response?.data?.error || 'Failed to update quantity';
      
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    }
  };

  // Remove item from cart
  const removeFromCart = async (cartItemId, productName) => {
    if (!isAuthenticated) return;

    try {
      await cartAPI.removeFromCart(cartItemId);
      await loadCart(); // Reload cart to get updated data
      
      if (window.swal) {
        window.swal(productName, "removed from cart!", "success");
      } else {
        alert(`${productName} removed from cart!`);
      }
    } catch (error) {
      console.error('Error removing from cart:', error);
      const errorMessage = error.response?.data?.error || 'Failed to remove from cart';
      
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    }
  };

  // Load cart when authentication status changes
  useEffect(() => {
    loadCart();
  }, [loadCart]);

  // Listen for cart updates from other components
  useEffect(() => {
    const handleCartUpdate = () => {
      loadCart();
    };

    // Listen for custom cart update events
    window.addEventListener('cartUpdated', handleCartUpdate);
    
    // Also listen for storage changes (in case cart is updated in another tab)
    const handleStorageChange = (e) => {
      if (e.key === 'cartUpdated') {
        loadCart();
      }
    };
    
    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('cartUpdated', handleCartUpdate);
      window.removeEventListener('storage', handleStorageChange);
    };
  }, [loadCart]);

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

  return (
      <div className="wrap-header-cart js-panel-cart">
        <div className="s-full js-hide-cart"></div>

        <div className="header-cart flex-col-l p-l-65 p-r-25">
          <div className="header-cart-title flex-w flex-sb-m p-b-8">
            <span className="mtext-103 cl2">
              Your Cart
            </span>

            <div className="fs-35 lh-10 cl2 p-lr-5 pointer hov-cl1 trans-04 js-hide-cart">
              <i className="zmdi zmdi-close"></i>
            </div>
          </div>
          
          <div className="header-cart-content flex-w js-pscroll">
            {loading ? (
              <div className="w-full p-t-20 p-b-20 txt-center">
                <i className="fa fa-spinner fa-spin" style={{fontSize: '24px', color: '#ccc'}}></i>
                <p className="stext-111 cl6 p-t-10">Loading cart...</p>
              </div>
            ) : error ? (
              <div className="w-full p-t-20 p-b-20 txt-center">
                <p className="stext-111 cl6">{error}</p>
              </div>
            ) : !isAuthenticated ? (
              <div className="w-full p-t-20 p-b-20 txt-center">
                <p className="stext-111 cl6">Please login to view your cart</p>
                <Link to="/login" className="flex-c-m stext-101 cl0 size-107 bg3 bor2 hov-btn3 p-lr-15 trans-04 m-t-10">
                  Login
                </Link>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="w-full p-t-20 p-b-20 txt-center">
                <p className="stext-111 cl6">Your cart is empty</p>
                <Link to="/" className="flex-c-m stext-101 cl0 size-107 bg3 bor2 hov-btn3 p-lr-15 trans-04 m-t-10">
                  Continue Shopping
                </Link>
              </div>
            ) : (
              <>
                <ul className="header-cart-wrapitem w-full">
                  {cartItems.map((item) => (
                    <li key={item.cart_item_id} className="header-cart-item flex-w flex-t m-b-12">
                      <div className="header-cart-item-img">
                        <img 
                          src={item.product_image || itemCart1} 
                          alt={item.product_name}
                          onError={(e) => {
                            e.target.src = itemCart1;
                          }}
                        />
                      </div>

                      <div className="header-cart-item-txt p-t-8">
                        <Link 
                          to={`/product-detail/${item.product_id}`} 
                          className="header-cart-item-name m-b-18 hov-cl1 trans-04"
                        >
                          {item.product_name}
                        </Link>

                        <span className="header-cart-item-info">
                          {item.quantity} x ${parseFloat(item.price).toFixed(2)}
                        </span>
                        
                        <div className="flex-w flex-t p-t-8">
                          <button 
                            className="stext-101 cl2 hov-cl1 trans-04 m-r-8"
                            onClick={() => updateQuantity(item.cart_item_id, Math.max(1, item.quantity - 1))}
                            disabled={item.quantity <= 1}
                          >
                            <i className="zmdi zmdi-minus"></i>
                          </button>
                          
                          <span className="stext-101 cl2">{item.quantity}</span>
                          
                          <button 
                            className="stext-101 cl2 hov-cl1 trans-04 m-l-8"
                            onClick={() => updateQuantity(item.cart_item_id, item.quantity + 1)}
                          >
                            <i className="zmdi zmdi-plus"></i>
                          </button>
                          
                          <button 
                            className="stext-101 cl2 hov-cl1 trans-04 m-l-16"
                            onClick={() => removeFromCart(item.cart_item_id, item.product_name)}
                          >
                            <i className="zmdi zmdi-delete"></i>
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
                
                <div className="w-full">
                  <div className="header-cart-total w-full p-tb-40">
                    Total: ${total.toFixed(2)}
                  </div>

                  <div className="header-cart-buttons flex-w w-full">
                    <Link to="/shoping-cart" className="flex-c-m stext-101 cl0 size-107 bg3 bor2 hov-btn3 p-lr-15 trans-04 m-r-8 m-b-10">
                      View Cart
                    </Link>

                    <Link to="/shoping-cart" className="flex-c-m stext-101 cl0 size-107 bg3 bor2 hov-btn3 p-lr-15 trans-04 m-b-10">
                      Check Out
                    </Link>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
  );
};

export default CartPanel;
