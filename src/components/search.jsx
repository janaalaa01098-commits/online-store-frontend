import React, { useState, useEffect, useMemo } from 'react';
import Header from './Header';
import CartPanel from './CartPanel';
import Footer from './Footer';
import { useNavigate } from 'react-router-dom';

import searchBackground from '../assets/images/bg-01.jpg'; 

import heart from '../assets/images/icons/icon-heart-01.png';
import heart2 from '../assets/images/icons/icon-heart-02.png';

import product1 from '../assets/images/product-01.jpg';
import product2 from '../assets/images/product-02.jpg';
import product3 from '../assets/images/product-03.jpg';
import product4 from '../assets/images/product-04.jpg';
import product5 from '../assets/images/product-05.jpg';
import product6 from '../assets/images/product-06.jpg';

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  // const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [priceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10; // Changed from 12 to 10

  // Enhanced sample product data with more products for better pagination testing
  const [allProducts] = useState([
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      category: "clothing",
      image: product1,
      rating: 4.5,
      reviews: 128,
      description: "Comfortable cotton t-shirt perfect for everyday wear",
      tags: ["cotton", "casual", "basic"],
      inStock: true,
      brand: "Coza"
    },
    {
      id: 2,
      name: "Leather Handbag",
      price: 89.99,
      originalPrice: null,
      category: "accessories",
      image: product2,
      rating: 4.8,
      reviews: 89,
      description: "Premium leather handbag with multiple compartments",
      tags: ["leather", "handbag", "premium"],
      inStock: true,
      brand: "Luxury"
    },
    {
      id: 3,
      name: "Wireless Headphones",
      price: 159.99,
      originalPrice: 199.99,
      category: "electronics",
      image: product3,
      rating: 4.3,
      reviews: 256,
      description: "High-quality wireless headphones with noise cancellation",
      tags: ["wireless", "audio", "bluetooth"],
      inStock: false,
      brand: "SoundMax"
    },
    {
      id: 4,
      name: "Summer Dress",
      price: 79.99,
      originalPrice: null,
      category: "clothing",
      image: product4,
      rating: 4.6,
      reviews: 45,
      description: "Light and breezy summer dress for warm weather",
      tags: ["dress", "summer", "casual"],
      inStock: true,
      brand: "Fashion"
    },
    {
      id: 5,
      name: "Smart Watch",
      price: 299.99,
      originalPrice: 349.99,
      category: "electronics",
      image: product5,
      rating: 4.4,
      reviews: 312,
      description: "Advanced smartwatch with fitness tracking",
      tags: ["smartwatch", "fitness", "technology"],
      inStock: true,
      brand: "TechPro"
    },
    {
      id: 6,
      name: "Running Shoes",
      price: 119.99,
      originalPrice: null,
      category: "shoes",
      image: product6,
      rating: 4.7,
      reviews: 189,
      description: "Comfortable running shoes with excellent support",
      tags: ["running", "sports", "comfort"],
      inStock: true,
      brand: "SportFit"
    },
    // Additional products to demonstrate pagination
    {
      id: 7,
      name: "Blue Jeans",
      price: 59.99,
      originalPrice: 79.99,
      category: "clothing",
      image: product1,
      rating: 4.2,
      reviews: 95,
      description: "Classic blue jeans with modern fit",
      tags: ["jeans", "denim", "casual"],
      inStock: true,
      brand: "Denim Co"
    },
    {
      id: 8,
      name: "Sunglasses",
      price: 149.99,
      originalPrice: null,
      category: "accessories",
      image: product2,
      rating: 4.5,
      reviews: 67,
      description: "UV protection sunglasses with polarized lenses",
      tags: ["sunglasses", "uv", "fashion"],
      inStock: true,
      brand: "SunStyle"
    },
    {
      id: 9,
      name: "Laptop Backpack",
      price: 79.99,
      originalPrice: 99.99,
      category: "accessories",
      image: product3,
      rating: 4.6,
      reviews: 134,
      description: "Durable laptop backpack with multiple compartments",
      tags: ["backpack", "laptop", "travel"],
      inStock: true,
      brand: "TechBag"
    },
    {
      id: 10,
      name: "Wireless Mouse",
      price: 39.99,
      originalPrice: null,
      category: "electronics",
      image: product4,
      rating: 4.1,
      reviews: 78,
      description: "Ergonomic wireless mouse with long battery life",
      tags: ["mouse", "wireless", "computer"],
      inStock: true,
      brand: "TechPro"
    },
    {
      id: 11,
      name: "Winter Jacket",
      price: 189.99,
      originalPrice: 229.99,
      category: "clothing",
      image: product5,
      rating: 4.8,
      reviews: 156,
      description: "Warm winter jacket with water-resistant coating",
      tags: ["jacket", "winter", "warm"],
      inStock: true,
      brand: "OutdoorGear"
    },
    {
      id: 12,
      name: "Gaming Keyboard",
      price: 129.99,
      originalPrice: null,
      category: "electronics",
      image: product6,
      rating: 4.7,
      reviews: 203,
      description: "Mechanical gaming keyboard with RGB lighting",
      tags: ["keyboard", "gaming", "rgb"],
      inStock: true,
      brand: "GameTech"
    }
  ]);

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'clothing', label: 'Clothing' },
    { value: 'accessories', label: 'Accessories' },
    { value: 'electronics', label: 'Electronics' },
    { value: 'shoes', label: 'Shoes' }
  ];

  // Filter and search logic
  const filteredProducts = useMemo(() => {
    let filtered = allProducts;

    // Text search
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(product =>
        product.name.toLowerCase().includes(query) ||
        product.description.toLowerCase().includes(query) ||
        product.tags.some(tag => tag.toLowerCase().includes(query)) ||
        product.brand.toLowerCase().includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      filtered = filtered.filter(product => product.category === selectedCategory);
    }

    // Price range filter
    filtered = filtered.filter(product =>
      product.price >= priceRange.min && product.price <= priceRange.max
    );

    // Sorting
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default: // relevance
        // Keep original order or implement relevance scoring
        break;
    }

    return filtered;
  }, [allProducts, searchQuery, selectedCategory, priceRange, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSearch = (e) => {
    e.preventDefault();
    setIsLoading(true);
    setCurrentPage(1);
    // Simulate API call delay
    setTimeout(() => setIsLoading(false), 500);
  };

  // const handlePriceRangeChange = (type, value) => {
  //   setPriceRange(prev => ({
  //     ...prev,
  //     [type]: parseInt(value)
  //   }));
  //   setCurrentPage(1);
  // };

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [selectedCategory, sortBy, searchQuery]);

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="zmdi zmdi-star fs-18 cl11" style={{ color: '#f39c12' }}></span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="zmdi zmdi-star-half fs-18 cl11" style={{ color: '#f39c12' }}></span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={`empty-${i}`} className="zmdi zmdi-star fs-18" style={{ color: '#ddd' }}></span>);
    }
    return stars;
  };

  const ProductCard = ({ product }) => (
    <div className="block2">
      <div className="block2-pic hov-img0">
        <img src={product.image} alt={product.name} onError={(e) => {
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0IEltYWdlPC90ZXh0Pjwvc3ZnPg==';
        }} />
        
        {!product.inStock && (
          <div className="block2-label stext-111 cl8 bg5 p-l-15 p-r-15 p-t-2 p-b-2">
            Out of Stock
          </div>
        )}

        {product.originalPrice && (
          <div className="block2-label stext-111 cl0 bg1 p-l-15 p-r-15 p-t-2 p-b-2">
            Sale
          </div>
        )}

        <button 
          onClick={() => navigate(`/product/${product.id}`)} 
          className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04"
        >
          Quick View
        </button>
      </div>

      <div className="block2-txt flex-w flex-t p-t-14">
        <div className="block2-txt-child1 flex-col-l">
          <button 
            onClick={() => navigate(`/product/${product.id}`)} 
            className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6"
            style={{ background: 'none', border: 'none', padding: 0, textAlign: 'left', cursor: 'pointer' }}
          >
            {product.name}
          </button>

          <div className="flex-w flex-m p-b-5">
            <div className="flex-w">
              {renderStars(product.rating)}
            </div>
            <span className="stext-102 cl3 p-l-5">
              ({product.reviews})
            </span>
          </div>

          <div className="flex-w flex-m">
            <span className="mtext-106 cl2">
              ${product.price.toFixed(2)}
            </span>
            {product.originalPrice && (
              <span className="stext-103 cl6 p-l-10" style={{ textDecoration: 'line-through' }}>
                ${product.originalPrice.toFixed(2)}
              </span>
            )}
          </div>

          <p className="stext-102 cl6 p-t-8">
            {product.description}
          </p>
        </div>

        <div className="block2-txt-child2 flex-r p-t-3">
          <button className="btn-addwish-b2 dis-block pos-relative js-addwish-b2" style={{ background: 'none', border: 'none' }}>
            <img className="icon-heart1 dis-block trans-04" src={heart} alt="Add to Wishlist" />
            <img className="icon-heart2 dis-block trans-04 ab-t-l" src={heart2} alt="Added to Wishlist" />
          </button>
        </div>
      </div>
    </div>
  );

  const ProductListItem = ({ product }) => (
    <div className="flex-w flex-sb-m p-b-52 border-bottom-1">
      <div className="itemcart1">
        <img 
          src={product.image} 
          alt={product.name} 
          className="product-image"
          onError={(e) => {
            e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0PC90ZXh0Pjwvc3ZnPg==';
          }} 
          style={{
            width: '250px',
            height: '250px',
            objectFit: 'contain',
            borderRadius: '4px'
          }}
        />
      </div>

      <div className="w-size-16 flex-col-l p-l-30">
        <button 
          onClick={() => navigate(`/product/${product.id}`)} 
          className="mtext-105 cl2 hov-cl1 trans-04 p-b-10"
          style={{ background: 'none', border: 'none', padding: '0 0 10px 0', textAlign: 'left', cursor: 'pointer' }}
        >
          {product.name}
        </button>

        <div className="flex-w flex-m p-b-10">
          <div className="flex-w">
            {renderStars(product.rating)}
          </div>
          <span className="stext-102 cl3 p-l-5">
            ({product.reviews} reviews)
          </span>
        </div>

        <p className="stext-102 cl6 p-b-15">
          {product.description}
        </p>

        <div className="flex-w flex-m">
          <span className="mtext-106 cl2 p-r-20">
            ${product.price.toFixed(2)}
          </span>
          {product.originalPrice && (
            <span className="stext-103 cl6" style={{ textDecoration: 'line-through' }}>
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
          {!product.inStock && (
            <span className="stext-102 cl8 p-l-20">
              Out of Stock
            </span>
          )}
        </div>
      </div>

      <div className="w-size-17 flex-col-r">
        <button 
          className="flex-c-m stext-101 cl0 size-119 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
          disabled={!product.inStock}
          style={{
            opacity: product.inStock ? 1 : 0.6,
            cursor: product.inStock ? 'pointer' : 'not-allowed'
          }}
        >
          {product.inStock ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </div>
  );

  // Enhanced pagination component
  const renderPagination = () => {
    if (totalPages <= 1) return null;

    const getVisiblePages = () => {
      const visiblePages = [];
      const maxVisible = 5;
      
      if (totalPages <= maxVisible) {
        for (let i = 1; i <= totalPages; i++) {
          visiblePages.push(i);
        }
      } else {
        if (currentPage <= 3) {
          for (let i = 1; i <= maxVisible; i++) {
            visiblePages.push(i);
          }
        } else if (currentPage >= totalPages - 2) {
          for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
            visiblePages.push(i);
          }
        } else {
          for (let i = currentPage - 2; i <= currentPage + 2; i++) {
            visiblePages.push(i);
          }
        }
      }
      
      return visiblePages;
    };

    const visiblePages = getVisiblePages();

    return (
      <div className="flex-c-m flex-w w-full p-t-45">
        {/* Previous button */}
        <button
          className={`flex-c-m how-pagination1 trans-04 m-all-7 ${currentPage === 1 ? 'disabled-pagination' : ''}`}
          disabled={currentPage === 1}
          onClick={() => setCurrentPage(currentPage - 1)}
          style={{
            opacity: currentPage === 1 ? 0.5 : 1,
            cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
          }}
        >
          &lt;
        </button>
        
        {/* Page numbers */}
        {visiblePages.map(pageNum => (
          <button
            key={pageNum}
            className={`flex-c-m how-pagination1 trans-04 m-all-7 ${
              currentPage === pageNum ? 'active-pagination1' : ''
            }`}
            onClick={() => setCurrentPage(pageNum)}
          >
            {pageNum}
          </button>
        ))}
        
        {/* Next button */}
        <button
          className={`flex-c-m how-pagination1 trans-04 m-all-7 ${currentPage === totalPages ? 'disabled-pagination' : ''}`}
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage(currentPage + 1)}
          style={{
            opacity: currentPage === totalPages ? 0.5 : 1,
            cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
          }}
        >
          &gt;
        </button>
      </div>
    );
  };

  return (
    <>
      <div className="animsition">
        <Header />
        <CartPanel />

        {/* Title page */}
        <section 
          className="bg-img1 txt-center p-lr-15 p-tb-92" 
          style={{ backgroundImage: `url(${searchBackground})` }}
        >
          <h2 className="ltext-105 cl0 txt-center">
            Search Products
          </h2>
        </section>

        {/* Search and Filters Section */}
        <section className="bg0 p-t-40 p-b-0">
          <div className="container">
            {/* Search Form */}
            <form onSubmit={handleSearch} className="p-b-30">
              <div className="flex-w flex-sb-m">
                <div className="flex-w flex-c-m w-full m-b-20">
                  <div className="flex-grow bor8 bg0 m-r-20 hov-box-shadow" style={{ maxWidth: '100%', minWidth: '80%' }}>
                    <input 
                      className="stext-112 cl8 plh3 size-115 p-lr-15 p-tb-10 p-lr-20-md p-tb-15-md w-full border-none focus:outline-none" 
                      type="text" 
                      name="search-product" 
                      placeholder="Search products..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      style={{
                        fontSize: '1rem',
                        height: '44px',
                        border: '1px solid #e6e6e6',
                        borderRadius: '4px'
                      }}
                    />
                  </div>
                  <button 
                    type="submit"
                    className="flex-c-m stext-102 cl0 size-115 bg1 bor1 hov-btn1 p-lr-15 p-lr-30-md trans-04"
                    style={{
                      height: '44px',
                      minWidth: '120px',
                    }}
                  >
                    <i className="fa fa-search m-r-6 m-r-8-md"></i>
                    <span className="dis-none dis-inline-block-sm">Search</span>
                  </button>
                </div>
              </div>
            </form>

            {/* Category Filter */}
            <div className="flex-w flex-sb-m p-b-32">
              <div className="flex-w flex-l-m filter-tope-group m-tb-10">
                <span className="stext-112 cl8 p-r-20">Category:</span>
                <select 
                  className="stext-106 cl6 bg0 bor4 hov-btn3 trans-04 p-lr-15 p-tb-8 pointer"
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                >
                  {categories.map(category => (
                    <option key={category.value} value={category.value}>
                      {category.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex-w flex-sb-m p-b-52">
              <div className="flex-w flex-l-m filter-tope-group m-tb-10">
                <span className="mtext-106 cl2 p-r-30">
                  Showing {paginatedProducts.length} of {filteredProducts.length} results
                  {searchQuery && ` for "${searchQuery}"`}
                </span>
              </div>

              <div className="flex-w flex-c-m m-tb-10">
                <div className="flex-c-m m-r-8 m-tb-4">
                  <select 
                    className="stext-106 cl6 bg0 bor4 hov-btn3 trans-04 p-lr-15 p-tb-8 pointer"
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                  >
                    <option value="relevance">Relevance</option>
                    <option value="name">Name</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                  </select>
                </div>

                <div className="flex-c-m m-tb-4">
                  <button 
                    className={`flex-c-m stext-106 cl6 hov-btn3 trans-04 p-lr-15 p-tb-8 m-r-4 ${
                      viewMode === 'grid' ? 'bg1 cl0' : 'bg0 bor4'
                    }`}
                    onClick={() => setViewMode('grid')}
                    style={{
                      color: viewMode === 'grid' ? 'white' : 'black',
                      border: viewMode === 'grid' ? 'none' : '1px solid #ddd'
                    }}
                  >
                    Grid
                  </button>

                  <button 
                    className={`flex-c-m stext-106 cl6 hov-btn3 trans-04 p-lr-15 p-tb-8 ${
                      viewMode === 'list' ? 'bg1 cl0' : 'bg0 bor4'
                    }`}
                    onClick={() => setViewMode('list')}
                    style={{
                      color: viewMode === 'list' ? 'white' : 'black',
                      border: viewMode === 'list' ? 'none' : '1px solid #ddd'
                    }}
                  >
                    List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Results */}
        <section className="bg0 p-t-0 p-b-70">
          <div className="container">
            {isLoading ? (
              <div className="flex-c-m p-tb-60">
                <div className="stext-105 cl2">Loading...</div>
              </div>
            ) : paginatedProducts.length === 0 ? (
              <div className="flex-c-m p-tb-60">
                <div className="txt-center">
                  <h4 className="mtext-105 cl2 p-b-30">No products found</h4>
                  <p className="stext-102 cl6">
                    Try adjusting your search criteria or browse our categories.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {viewMode === 'grid' ? (
                  <div className="row isotope-grid">
                    {paginatedProducts.map(product => (
                      <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item">
                        <ProductCard product={product} />
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-b-45">
                    {paginatedProducts.map(product => (
                      <ProductListItem key={product.id} product={product} />
                    ))}
                  </div>
                )}

                {/* Enhanced Pagination */}
                {renderPagination()}
              </>
            )}
          </div>
        </section>

        <Footer />
      </div>
    </>
  );
};

export default SearchPage;
