import React, { useState, useEffect, useCallback } from 'react';
/* eslint-disable jsx-a11y/anchor-is-valid, react-hooks/exhaustive-deps */ 
import { wishlistAPI, cartAPI } from '../services/api';
import { useAuth } from '../services/AuthContext';
import Header from './Header';
import CartPanel from './CartPanel';
import Footer from './Footer';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const { isAuthenticated } = useAuth();
  const [wishlistItems, setWishlistItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [viewMode, setViewMode] = useState('list'); // 'list' or 'grid'
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [actionLoading, setActionLoading] = useState({});

  // Load wishlist data from API
  const loadWishlist = useCallback(async () => {
    if (!isAuthenticated) {
      setWishlistItems([]);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const wishlistData = await wishlistAPI.getUserWishlist();
      setWishlistItems(wishlistData);
    } catch (error) {
      console.error('Error loading wishlist:', error);
      setError(error.response?.data?.error || 'Failed to load wishlist');
      setWishlistItems([]);
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated]);

  // Load wishlist on component mount and when authentication changes
  useEffect(() => {
    loadWishlist();
  }, [loadWishlist]);

  // Initialize Select2 for dropdowns (matching your original code pattern)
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

  useEffect(() => {
    initSelect2();
  }, []);

  // Remove item from wishlist
  const removeFromWishlist = async (wishlistItemId, productName) => {
    setActionLoading(prev => ({ ...prev, [wishlistItemId]: true }));

    try {
      await wishlistAPI.removeFromWishlist(wishlistItemId);
      
      // Update local state
      setWishlistItems(prev => prev.filter(item => item.wishlist_item_id !== wishlistItemId));
      
      // Show success message
      if (window.swal) {
        window.swal(productName, "removed from wishlist!", "success");
      } else {
        alert(`${productName} removed from wishlist!`);
      }
    } catch (error) {
      console.error('Error removing from wishlist:', error);
      
      const errorMessage = error.response?.data?.error || 'Failed to remove from wishlist';
      
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    } finally {
      setActionLoading(prev => ({ ...prev, [wishlistItemId]: false }));
    }
  };

  // Add all items to cart
  const addAllToCart = async () => {
    if (!isAuthenticated) {
      if (window.swal) {
        window.swal("Login Required", "Please login to add items to cart", "warning");
      } else {
        alert("Please login to add items to cart");
      }
      return;
    }

    if (wishlistItems.length === 0) {
      if (window.swal) {
        window.swal("Empty Wishlist", "No items to add to cart", "info");
      } else {
        alert("No items to add to cart");
      }
      return;
    }

    try {
      // Add all items to cart
      const addPromises = wishlistItems.map(item => 
        cartAPI.addToCart(item.product_id, 1)
      );
      
      await Promise.all(addPromises);
      
      if (window.swal) {
        window.swal("Success", "All items added to cart!", "success");
      } else {
        alert("All items added to cart!");
      }
    } catch (error) {
      console.error('Error adding all to cart:', error);
      const errorMessage = error.response?.data?.error || 'Failed to add items to cart';
      
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    }
  };

  // Add to cart function
  const addToCart = async (product) => {
    if (!isAuthenticated) {
      if (window.swal) {
        window.swal("Login Required", "Please login to add items to cart", "warning");
      } else {
        alert("Please login to add items to cart");
      }
      return;
    }

    // Check if product is in stock
    if (product.stock_quantity <= 0) {
      if (window.swal) {
        window.swal("Out of Stock", "This product is currently out of stock", "warning");
      } else {
        alert("This product is currently out of stock");
      }
      return;
    }

    try {
      const numericProductId = parseInt(product.product_id, 10);
      await cartAPI.addToCart(numericProductId, 1); // Default quantity 1
      
      if (window.swal) {
        window.swal(product.name, "added to cart!", "success");
      } else {
        alert(`${product.name} added to cart!`);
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
  };

  // Clear all wishlist items
  const clearWishlist = async () => {
    if (!isAuthenticated) return;

    setLoading(true);
    
    try {
      // Remove all items one by one
      const removePromises = wishlistItems.map(item => 
        wishlistAPI.removeFromWishlist(item.wishlist_item_id)
      );
      
      await Promise.all(removePromises);
      
      setWishlistItems([]);
      setShowClearConfirm(false);
      
      if (window.swal) {
        window.swal("Success", "All items removed from wishlist!", "success");
      } else {
        alert("All items removed from wishlist!");
      }
    } catch (error) {
      console.error('Error clearing wishlist:', error);
      
      const errorMessage = error.response?.data?.error || 'Failed to clear wishlist';
      
      if (window.swal) {
        window.swal("Error", errorMessage, "error");
      } else {
        alert(errorMessage);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClearWishlist = () => {
    setShowClearConfirm(true);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  // Redirect to login if not authenticated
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
              <p className="stext-113 cl6 p-b-30">
                Please login to view your wishlist.
              </p>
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

  return (
    <div className="animsition">
      <Header />
      <CartPanel />
      
      {/* Breadcrumb */}
      <div className="container">
        <div className="bg0 p-t-75 p-b-0">
          <div className="bread-crumb flex-w p-l-25 p-r-15 p-t-30 p-lr-0-lg">
            <Link to="/" className="stext-109 cl8 hov-cl1 trans-04">
              Home
              <i className="fa fa-angle-right m-l-9 m-r-10" aria-hidden="true"></i>
            </Link>
            <span className="stext-109 cl4">
              My Wishlist
            </span>
          </div>
        </div>
      </div>

      {/* Wishlist Content */}
      <div className="bg0 p-t-50 p-b-85">
        <div className="container">
          
          {/* Clear Wishlist Confirmation Modal */}
          {showClearConfirm && (
            <div className="wrap-modal1 js-modal1 p-t-60 p-b-20" style={{display: 'block'}}>
              <div className="overlay-modal1 js-hide-modal1" onClick={() => setShowClearConfirm(false)}></div>
              <div className="container">
                <div className="bg0 p-t-60 p-b-40 p-lr-15-lg how-pos3-parent">
                  <button 
                    className="how-pos3 hov3 trans-04 js-hide-modal1"
                    onClick={() => setShowClearConfirm(false)}
                  >
                    <img src="images/icons/icon-close.png" alt="CLOSE"/>
                  </button>

                  <div className="row">
                    <div className="col-md-6 col-lg-7 p-b-30">
                      <div className="p-l-25 p-r-30 p-lr-0-lg">
                        <div className="wrap-slick3 flex-sb flex-w">
                          <div className="wrap-slick3-dots"></div>
                          <div className="wrap-slick3-arrows flex-sb-m flex-w"></div>
                          <div className="slick3 gallery-lb">
                            <div className="item-slick3" style={{textAlign: 'center', padding: '40px'}}>
                              <i className="zmdi zmdi-alert-triangle" style={{fontSize: '80px', color: '#ff6b6b'}}></i>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="col-md-6 col-lg-5 p-b-30">
                      <div className="p-r-50 p-t-5 p-lr-0-lg">
                        <h4 className="mtext-105 cl2 js-name-detail p-b-14">
                          Clear Wishlist
                        </h4>

                        <p className="stext-102 cl3 p-b-28">
                          Are you sure you want to remove all items from your wishlist? This action cannot be undone.
                        </p>

                        <div className="p-t-20">
                          <button 
                            className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer m-r-10 m-b-10"
                            onClick={clearWishlist}
                            disabled={loading}
                          >
                            {loading ? (
                              <i className="fa fa-spinner fa-spin m-r-8"></i>
                            ) : null}
                            Yes, Clear All
                          </button>
                          
                          <button 
                            className="flex-c-m stext-101 cl2 size-116 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-b-10"
                            onClick={() => setShowClearConfirm(false)}
                            disabled={loading}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="row">
            <div className="col-lg-10 col-xl-12 m-lr-auto">
              <div className="m-l-25 m-r--38 m-lr-0-xl">
                
                {/* Wishlist Header */}
                <div className="flex-w flex-sb-m p-b-52">
                  <div className="flex-w flex-l-m filter-tope-group m-tb-10">
                    <h4 className="mtext-106 cl2 p-r-30">
                      My Wishlist ({wishlistItems.length} items)
                    </h4>
                  </div>
                  
                  <div className="flex-w flex-c-m m-tb-10">
                    <div 
                      className={`flex-c-m stext-106 size-105 bor4 pointer hov-btn3 trans-04 m-r-8 m-tb-4 ${viewMode === 'grid' ? 'cl2 bg8' : 'cl6'}`}
                      onClick={() => setViewMode('grid')}
                    >
                      <i className="icon-grid m-r-8"></i>
                      Grid View
                    </div>
                    <div 
                      className={`flex-c-m stext-106 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4 ${viewMode === 'list' ? 'cl2 bg8' : 'cl6'}`}
                      onClick={() => setViewMode('list')}
                    >
                      <i className="icon-list m-r-8"></i>
                      List View
                    </div>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <div className="alert alert-danger m-b-20">
                    <p>{error}</p>
                  </div>
                )}

                {/* Loading Indicator */}
                {loading ? (
                  <div className="text-center p-t-50 p-b-50">
                    <i className="fa fa-spinner fa-spin" style={{fontSize: '40px', color: '#ccc'}}></i>
                    <p className="stext-111 cl6 p-t-20">Loading wishlist...</p>
                  </div>
                ) : wishlistItems.length === 0 ? (
                  <div className="text-center p-t-50 p-b-50">
                    <div className="m-b-25">
                      <i className="zmdi zmdi-favorite-outline" style={{fontSize: '80px', color: '#ccc'}}></i>
                    </div>
                    <h4 className="mtext-105 cl2 p-b-20">Your wishlist is empty</h4>
                    <p className="stext-113 cl6 p-b-30">
                      Start adding items to your wishlist by clicking the heart icon on products you love.
                    </p>
                    <Link to="/" className="flex-c-m stext-101 cl0 size-116 bg3 bor14 hov-btn3 p-lr-15 trans-04 pointer">
                      Continue Shopping
                    </Link>
                  </div>
                ) : viewMode === 'list' ? (
                  <div className="wrap-table-shopping-cart">
                    <table className="table-shopping-cart">
                      <tbody>
                        <tr className="table_head">
                          <th className="column-1">Product</th>
                          <th className="column-2"></th>
                          <th className="column-3">Price</th>
                          <th className="column-4">Stock</th>
                          <th className="column-5">Added</th>
                          <th className="column-6">Action</th>
                        </tr>

                        {wishlistItems.map((item) => (
                          <tr key={item.wishlist_item_id} className="table_row">
                            <td className="column-1">
                              <div className="how-itemcart1">
                                <img 
                                  src={item.product_image || 'https://via.placeholder.com/100x100?text=No+Image'} 
                                  alt={item.name} 
                                />
                              </div>
                            </td>
                            <td className="column-2">
                              <div className="p-r-15">
                                <h5 className="mtext-106 cl2 p-b-5">{item.name}</h5>
                                <div className="stext-107 cl6 p-b-5">
                                  <span className="cl8">Brand:</span> {item.brand}
                                </div>
                                {item.color && (
                                  <div className="stext-107 cl6 p-b-5">
                                    <span className="cl8">Color:</span> {item.color}
                                  </div>
                                )}
                                {item.size && (
                                  <div className="stext-107 cl6 p-b-10">
                                    <span className="cl8">Available Size:</span> {item.size.toUpperCase()}
                                  </div>
                                )}
                              </div>
                            </td>
                            <td className="column-3">
                              <span className="mtext-106 cl2">${item.price}</span>
                            </td>
                            <td className="column-4">
                              <span className={`stext-107 ${item.stock_quantity > 0 ? 'cl3' : 'cl10'}`}>
                                {item.stock_quantity > 0 ? `${item.stock_quantity} in stock` : 'Out of stock'}
                              </span>
                            </td>
                            <td className="column-5">
                              <span className="stext-107 cl6">{formatDate(item.added_at)}</span>
                            </td>
                            <td className="column-6">
                              <div className="flex-w">
                                <button 
                                  className="flex-c-m stext-101 cl0 size-107 bg3 bor2 hov-btn3 p-lr-15 trans-04 pointer m-r-8 m-tb-5"
                                  onClick={() => addToCart(item)}
                                  disabled={item.stock_quantity === 0}
                                >
                                  <i className="fa fa-shopping-cart m-r-8"></i>
                                  Add to Cart
                                </button>
                                <button 
                                  className="flex-c-m stext-101 cl6 size-107 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-tb-5"
                                  onClick={() => removeFromWishlist(item.wishlist_item_id, item.name)}
                                  disabled={actionLoading[item.wishlist_item_id]}
                                  style={{ opacity: actionLoading[item.wishlist_item_id] ? 0.6 : 1 }}
                                >
                                  {actionLoading[item.wishlist_item_id] ? (
                                    <i className="fa fa-spinner fa-spin m-r-8"></i>
                                  ) : (
                                    <i className="zmdi zmdi-close m-r-8"></i>
                                  )}
                                  Remove
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  // Grid View
                  <div className="row isotope-grid">
                    {wishlistItems.map((item) => (
                      <div key={item.wishlist_item_id} className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item">
                        <div className="block2">
                          <div className="block2-pic hov-img0">
                            <img 
                              src={item.product_image || 'https://via.placeholder.com/300x400?text=No+Image'} 
                              alt={item.name} 
                            />
                            <button 
                              className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04"
                              onClick={() => addToCart(item)}
                              disabled={item.stock_quantity === 0}
                            >
                              {item.stock_quantity === 0 ? 'Out of Stock' : 'Add to Cart'}
                            </button>
                          </div>

                          <div className="block2-txt flex-w flex-t p-t-14">
                            <div className="block2-txt-child1 flex-col-l">
                              <Link 
                                to={`/product-detail/${item.product_id}`} 
                                className="stext-101 cl2 hov-cl1 trans-04 js-name-b2 p-b-8"
                                onClick={(e) => {
                                  // Prevent event bubbling to parent elements
                                  e.stopPropagation();
                                  console.log('Navigating to product:', item.product_id);
                                }}
                              >
                                {item.name}
                              </Link>
                              <div className="stext-105 cl6 p-b-5">
                                <span className="cl8">Brand:</span> {item.brand}
                              </div>
                              {item.color && (
                                <div className="stext-105 cl6 p-b-5">
                                  <span className="cl8">Color:</span> {item.color}
                                </div>
                              )}
                              <span className="mtext-106 cl2">
                                ${item.price}
                              </span>
                              <div className="stext-107 cl6 p-t-5">
                                Added: {formatDate(item.added_at)}
                              </div>
                            </div>

                            <div className="block2-txt-child2 flex-r p-t-3">
                              <button 
                                className="btn-addwish-b2 dis-block pos-relative js-addwish-b2"
                                onClick={() => removeFromWishlist(item.wishlist_item_id, item.name)}
                                disabled={actionLoading[item.wishlist_item_id]}
                                style={{ opacity: actionLoading[item.wishlist_item_id] ? 0.6 : 1 }}
                                title="Remove from Wishlist"
                              >
                                {actionLoading[item.wishlist_item_id] ? (
                                  <i className="fa fa-spinner fa-spin"></i>
                                ) : (
                                  <i className="zmdi zmdi-favorite cl2 hov-cl1 trans-04"></i>
                                )}
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {wishlistItems.length > 0 && (
                  <div className="flex-w flex-sb-m bor15 p-t-18 p-b-15 p-lr-40 p-lr-15-sm m-t-40">
                    <div className="flex-w flex-m m-r-20 m-tb-5">
                      <button 
                        className="flex-c-m stext-101 cl2 size-118 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-tb-5"
                        onClick={addAllToCart}
                      >
                        Add All to Cart
                      </button>
                    </div>

                    <div className="flex-w flex-m m-tb-5">
                      <button 
                        className="flex-c-m stext-101 cl6 size-118 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-r-10 m-tb-5"
                        onClick={handleClearWishlist}
                      >
                        Clear Wishlist
                      </button>
                      <button className="flex-c-m stext-101 cl2 size-119 bg8 bor13 hov-btn3 p-lr-15 trans-04 pointer m-tb-5">
                        Share Wishlist
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default WishlistPage;