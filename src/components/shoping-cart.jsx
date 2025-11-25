import React, { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { cartAPI } from '../services/api';
import { useAuth } from '../services/AuthContext';

import Header from './Header';
import CartPanel from './CartPanel';
import Footer from './Footer';

import pp from '../assets/img/shop-cart/cp-1.jpg';
import pp2 from '../assets/img/shop-cart/cp-2.jpg';

const ShoppingCart = () => {
  const { isAuthenticated } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [subtotal, setSubtotal] = useState(0);
  const [shipping, setShipping] = useState(0);
  const [total, setTotal] = useState(0);
  const [updatingItem, setUpdatingItem] = useState(null);
  const [removingItem, setRemovingItem] = useState(null);

  const [couponCode, setCouponCode] = useState('');
  const [shippingInfo, setShippingInfo] = useState({
    country: '',
    state: '',
    postcode: ''
  });

  // Load cart data
  const loadCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCartItems([]);
      setSubtotal(0);
      setTotal(0);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const cartData = await cartAPI.getUserCart();
      setCartItems(cartData);
      
      // Calculate subtotal
      const cartSubtotal = cartData.reduce((sum, item) => {
        return sum + (parseFloat(item.price) * item.quantity);
      }, 0);
      setSubtotal(cartSubtotal);
      setTotal(cartSubtotal + shipping);
    } catch (error) {
      console.error('Error loading cart:', error);
      setError(error.response?.data?.error || 'Failed to load cart');
      setCartItems([]);
      setSubtotal(0);
      setTotal(0);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, shipping]);

  // Update cart item quantity
  const updateQuantity = async (cartItemId, newQuantity) => {
    if (!isAuthenticated || newQuantity < 1) return;

    setUpdatingItem(cartItemId);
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
    } finally {
      setUpdatingItem(null);
    }
  };

  // Remove item from cart
  const removeFromCart = async (cartItemId, productName) => {
    if (!isAuthenticated) return;

    setRemovingItem(cartItemId);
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
    } finally {
      setRemovingItem(null);
    }
  };

  // Handle quantity change
  const handleQuantityChange = (cartItemId, value) => {
    const newQuantity = Math.max(1, parseInt(value) || 1);
    updateQuantity(cartItemId, newQuantity);
  };

  const incrementQuantity = (cartItemId, currentQuantity) => {
    updateQuantity(cartItemId, currentQuantity + 1);
  };

  const decrementQuantity = (cartItemId, currentQuantity) => {
    updateQuantity(cartItemId, Math.max(1, currentQuantity - 1));
  };

  const handleShippingChange = (field, value) => {
    setShippingInfo(prev => ({
      ...prev,
      [field]: value
    }));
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

  // Initialize Select2 for dropdowns in this component
  const initSelect2 = () => {
    if (window.$ && window.$.fn.select2) {
      window.$('.js-select2').each(function () {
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

  // run once on mount
  useEffect(() => {
    initSelect2();
  }, []);

  // Loading state
  if (loading && cartItems.length === 0) {
    return (
      <div className="animsition">
        <Header />
        <CartPanel />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <i className="fa fa-spinner fa-spin" style={{fontSize: '40px', color: '#ccc'}}></i>
              <p className="stext-111 cl6 p-t-20">Loading cart...</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Error state
  if (error && cartItems.length === 0) {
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
              <h4 className="mtext-105 cl2 p-b-20">Error Loading Cart</h4>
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

  // Not authenticated
  if (!isAuthenticated) {
    return (
      <div className="animsition">
        <Header />
        <CartPanel />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <div className="m-b-25">
                <i className="zmdi zmdi-lock" style={{fontSize: '80px', color: '#ccc'}}></i>
              </div>
              <h4 className="mtext-105 cl2 p-b-20">Login Required</h4>
              <p className="stext-113 cl6 p-b-30">Please login to view your shopping cart</p>
              <Link to="/login" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer">
                Login
              </Link>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  // Empty cart
  if (cartItems.length === 0) {
    return (
      <div className="animsition">
        <Header />
        <CartPanel />
        <div className="bg0 p-t-75 p-b-85">
          <div className="container">
            <div className="text-center p-t-50 p-b-50">
              <div className="m-b-25">
                <i className="zmdi zmdi-shopping-cart" style={{fontSize: '80px', color: '#ccc'}}></i>
              </div>
              <h4 className="mtext-105 cl2 p-b-20">Your Cart is Empty</h4>
              <p className="stext-113 cl6 p-b-30">Add some products to your cart to continue shopping</p>
              <Link to="/" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer">
                Continue Shopping
              </Link>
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
      <CartPanel /> 
      {/* breadcrumb */}
      <div className="container">
      <div className="bg0 p-t-75 p-b-32">
        <div className="bread-crumb flex-w p-l-25 p-r-15 p-t-30 p-lr-0-lg">
          <Link to="/" className="stext-109 cl8 hov-cl1 trans-04">
            Home
            <i className="fa fa-angle-right m-l-9 m-r-10" aria-hidden="true"></i>
          </Link>

          <span className="stext-109 cl4">
            Shopping Cart
          </span>
        </div>
      </div>
      </div>

      {/* Shopping Cart */}
      <div className="bg0 p-t-75 p-b-85">
        <div className="container">
          <div className="row">
            <div className="col-lg-10 col-xl-7 m-lr-auto m-b-50">
              <div className="m-l-25 m-r--38 m-lr-0-xl">
                <div className="wrap-table-shopping-cart">
                  <table className="table-shopping-cart">
                    <tbody>
                      <tr className="table_head">
                        <th className="column-1">Product</th>
                        <th className="column-2"></th>
                        <th className="column-3">Price</th>
                        <th className="column-4">Quantity</th>
                        <th className="column-5">Total</th>
                      </tr>

                      {cartItems.map((item) => (
                        <tr key={item.cart_item_id} className="table_row">
                          <td className="column-1">
                            <div className="how-itemcart1">
                              <img 
                                src={item.product_image || pp} 
                                alt={item.product_name}
                                onError={(e) => {
                                  e.target.src = pp;
                                }}
                              />
                            </div>
                          </td>
                          <td className="column-2">
                            <Link to={`/product-detail/${item.product_id}`} className="stext-104 cl2 hov-cl1 trans-04">
                              {item.product_name}
                            </Link>
                            {item.color && (
                              <p className="stext-105 cl6">Color: {item.color}</p>
                            )}
                            {item.size && (
                              <p className="stext-105 cl6">Size: {item.size.toUpperCase()}</p>
                            )}
                          </td>
                          <td className="column-3">${parseFloat(item.price).toFixed(2)}</td>
                          <td className="column-4">
                            <div className="wrap-num-product flex-w m-l-auto m-r-0">
                              <div 
                                className="btn-num-product-down cl8 hov-btn3 trans-04 flex-c-m"
                                onClick={() => decrementQuantity(item.cart_item_id, item.quantity)}
                                disabled={updatingItem === item.cart_item_id || item.quantity <= 1}
                              >
                                <i className="fs-16 zmdi zmdi-minus"></i>
                              </div>

                              <input 
                                className="mtext-104 cl3 txt-center num-product" 
                                type="number" 
                                name={`num-product-${item.cart_item_id}`}
                                value={item.quantity}
                                onChange={(e) => handleQuantityChange(item.cart_item_id, e.target.value)}
                                disabled={updatingItem === item.cart_item_id}
                              />

                              <div 
                                className="btn-num-product-up cl8 hov-btn3 trans-04 flex-c-m"
                                onClick={() => incrementQuantity(item.cart_item_id, item.quantity)}
                                disabled={updatingItem === item.cart_item_id}
                              >
                                <i className="fs-16 zmdi zmdi-plus"></i>
                              </div>
                            </div>
                            
                            {updatingItem === item.cart_item_id && (
                              <div className="txt-center p-t-5">
                                <i className="fa fa-spinner fa-spin" style={{fontSize: '12px', color: '#ccc'}}></i>
                              </div>
                            )}
                          </td>
                          <td className="column-5">
                            ${(parseFloat(item.price) * item.quantity).toFixed(2)}
                            <button 
                              className="stext-101 cl2 hov-cl1 trans-04 m-l-10"
                              onClick={() => removeFromCart(item.cart_item_id, item.product_name)}
                              disabled={removingItem === item.cart_item_id}
                            >
                              <i className="zmdi zmdi-delete"></i>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="flex-w flex-sb-m bor15 p-t-18 p-b-15 p-lr-40 p-lr-15-sm">
                  <div className="flex-w flex-m m-r-20 m-tb-5">
                    <input 
                      className="stext-104 cl2 plh4 size-117 bor13 p-lr-20 m-r-10 m-tb-5" 
                      type="text" 
                      name="coupon" 
                      placeholder="Coupon Code"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                    />
                      
                    <div className="flex-c-m stext-101 cl2 size-118 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-tb-5">
                      Apply coupon
                    </div>
                  </div>

                  <div className="flex-c-m stext-101 cl2 size-119 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-tb-10">
                    Update Cart
                  </div>
                </div>
              </div>
            </div>

            <div className="col-sm-10 col-lg-7 col-xl-5 m-lr-auto m-b-50">
              <div className="bor10 p-lr-40 p-t-30 p-b-40 m-l-63 m-r-40 m-lr-0-xl p-lr-15-sm">
                <h4 className="mtext-109 cl2 p-b-30">
                  Cart Totals
                </h4>

                <div className="flex-w flex-t bor12 p-b-13">
                  <div className="size-208">
                    <span className="stext-110 cl2">
                      Subtotal:
                    </span>
                  </div>

                  <div className="size-209">
                    <span className="mtext-110 cl2">
                      ${subtotal.toFixed(2)}
                    </span>
                  </div>
                </div>

                <div className="flex-w flex-t bor12 p-t-15 p-b-30">
                  <div className="size-208 w-full-ssm">
                    <span className="stext-110 cl2">
                      Shipping:
                    </span>
                  </div>

                  <div className="size-209 p-r-18 p-r-0-sm w-full-ssm">
                    <p className="stext-111 cl6 p-t-2">
                      There are no shipping methods available. Please double check your address, or contact us if you need any help.
                    </p>
                    
                    <div className="p-t-15">
                      <span className="stext-112 cl8">
                        Calculate Shipping
                      </span>

                      <div className="rs1-select2 rs2-select2 bor8 bg0 m-b-12 m-t-9">
                        <select 
                          className="js-select2" 
                          name="time"
                          value={shippingInfo.country}
                          onChange={(e) => handleShippingChange('country', e.target.value)}
                        >
                          <option value="">Select a country...</option>
                          <option value="USA">USA</option>
                          <option value="UK">UK</option>
                        </select>
                        <div className="dropDownSelect2"></div>
                      </div>

                      <div className="bor8 bg0 m-b-12">
                        <input 
                          className="stext-111 cl8 plh3 size-111 p-lr-15" 
                          type="text" 
                          name="state" 
                          placeholder="State /  country"
                          value={shippingInfo.state}
                          onChange={(e) => handleShippingChange('state', e.target.value)}
                        />
                      </div>

                      <div className="bor8 bg0 m-b-22">
                        <input 
                          className="stext-111 cl8 plh3 size-111 p-lr-15" 
                          type="text" 
                          name="postcode" 
                          placeholder="Postcode / Zip"
                          value={shippingInfo.postcode}
                          onChange={(e) => handleShippingChange('postcode', e.target.value)}
                        />
                      </div>
                      
                      <div className="flex-w">
                        <div className="flex-c-m stext-101 cl2 size-115 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer">
                          Update Totals
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex-w flex-t p-t-27 p-b-33">
                  <div className="size-208">
                    <span className="mtext-101 cl2">
                      Total:
                    </span>
                  </div>

                  <div className="size-209 p-t-1">
                    <span className="mtext-110 cl2">
                      ${total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer">
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ShoppingCart;