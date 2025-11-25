import React, { useState, useEffect, useMemo } from 'react';

import Header from '../components/Header';
import CartPanel from '../components/CartPanel';
import Footer from '../components/Footer';

import { useNavigate } from 'react-router-dom';

const SearchPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
  const [sortBy, setSortBy] = useState('relevance');
  const [viewMode, setViewMode] = useState('grid'); // grid or list
  const [isLoading, setIsLoading] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Sample product data - replace with your actual data source
  const [allProducts] = useState([
    {
      id: 1,
      name: "Classic White T-Shirt",
      price: 29.99,
      originalPrice: 39.99,
      category: "clothing",
      image: "../assets/images/product-01.jpg",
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
      image: "../assets/images/product-02.jpg",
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
      image: "../assets/images/product-03.jpg",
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
      image: "../assets/images/product-04.jpg",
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
      image: "../assets/images/product-05.jpg",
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
      image: "../assets/images/product-06.jpg",
      rating: 4.7,
      reviews: 189,
      description: "Comfortable running shoes with excellent support",
      tags: ["running", "sports", "comfort"],
      inStock: true,
      brand: "SportFit"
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

  const handlePriceRangeChange = (type, value) => {
    setPriceRange(prev => ({
      ...prev,
      [type]: parseInt(value)
    }));
    setCurrentPage(1);
  };

  const renderStars = (rating) => {
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalfStar = rating % 1 !== 0;

    for (let i = 0; i < fullStars; i++) {
      stars.push(<span key={i} className="text-yellow-400">★</span>);
    }
    if (hasHalfStar) {
      stars.push(<span key="half" className="text-yellow-400">☆</span>);
    }
    for (let i = stars.length; i < 5; i++) {
      stars.push(<span key={i} className="text-gray-300">★</span>);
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
          <div className="block2-label stext-111 cl8 bg5 p-l-15 p-r-15 p-t-2 p-b-2 m-t-20">
            Out of Stock
          </div>
        )}

        {product.originalPrice && (
          <div className="block2-label stext-111 cl0 bg1 p-l-15 p-r-15 p-t-2 p-b-2">
            Sale
          </div>
        )}

        <a href={`#product-${product.id}`} className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04">
          Quick View
        </a>
      </div>

      <div className="block2-txt flex-w flex-t p-t-14">
        <div className="block2-txt-child1 flex-col-l">
          <a href={`#product-${product.id}`} className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
            {product.name}
          </a>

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
              ${product.price}
            </span>
            {product.originalPrice && (
              <span className="stext-103 cl6 p-l-10" style={{ textDecoration: 'line-through' }}>
                ${product.originalPrice}
              </span>
            )}
          </div>

          <p className="stext-102 cl6 p-t-8">
            {product.description}
          </p>
        </div>

        <div className="block2-txt-child2 flex-r p-t-3">
          <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
            <img className="icon-heart1 dis-block trans-04" src="../assets/images/icons/icon-heart-01.png" alt="ICON" />
            <img className="icon-heart2 dis-block trans-04 ab-t-l" src="../assets/images/icons/icon-heart-02.png" alt="ICON" />
          </a>
        </div>
      </div>
    </div>
  );

  const ProductListItem = ({ product }) => (
    <div className="flex-w flex-sb-m p-b-52 border-bottom-1">
      <div className="w-size-15">
        <img src={product.image} alt={product.name} onError={(e) => {
          e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0PC90ZXh0Pjwvc3ZnPg==';
        }} />
      </div>

      <div className="w-size-16 flex-col-l p-l-30">
        <a href={`#product-${product.id}`} className="mtext-105 cl2 hov-cl1 trans-04 p-b-10">
          {product.name}
        </a>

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
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="stext-103 cl6" style={{ textDecoration: 'line-through' }}>
              ${product.originalPrice}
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
        >
          {product.inStock ? 'Add to Cart' : 'Sold Out'}
        </button>
      </div>
    </div>
  );

  return (
    <>
      <div className="animsition">
        <Header />
        <CartPanel />

        {/* Title page */}
        <section 
          className="bg-img1 txt-center p-lr-15 p-tb-92" 
          style={{ backgroundImage: "url('../assets/images/bg-02.jpg')" }}
        >
          <h2 className="ltext-105 cl0 txt-center">
            Search Products
          </h2>
        </section>

        {/* Search Section */}
        <section className="bg0 p-t-70 p-b-40">
          <div className="container">
            <form onSubmit={handleSearch}>
              <div className="flex-w flex-sb-m p-b-52">
                <div className="flex-w flex-l-m filter-tope-group m-tb-10">
                  <div className="size-202 p-r-20 p-b-10">
                    <div className="bor8 bg0 m-b-12">
                      <input 
                        className="stext-111 cl8 plh3 size-111 p-lr-15" 
                        type="text" 
                        name="search-product" 
                        placeholder="Search products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="size-203 p-r-20 p-b-10">
                    <div className="bor8 bg0 m-b-12">
                      <select 
                        className="stext-111 cl8 size-111 p-lr-15"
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

                  <button 
                    type="submit"
                    className="flex-c-m stext-101 cl0 size-103 bg1 bor1 hov-btn1 p-lr-15 trans-04"
                  >
                    Search
                  </button>
                </div>
              </div>
            </form>

            {/* Filters */}
            <div className="flex-w flex-sb-m p-b-52">
              <div className="flex-w flex-l-m filter-tope-group m-tb-10">
                <div className="size-204 p-r-30 p-b-10">
                  <span className="stext-112 cl8">
                    Price Range: ${priceRange.min} - ${priceRange.max}
                  </span>
                  <div className="flex-w p-t-10">
                    <div className="size-205 p-r-10">
                      <input 
                        type="range" 
                        min="0" 
                        max="500" 
                        value={priceRange.min}
                        onChange={(e) => handlePriceRangeChange('min', e.target.value)}
                        className="w-full"
                      />
                      <span className="stext-102 cl6">Min: ${priceRange.min}</span>
                    </div>
                    <div className="size-205">
                      <input 
                        type="range" 
                        min="0" 
                        max="1000" 
                        value={priceRange.max}
                        onChange={(e) => handlePriceRangeChange('max', e.target.value)}
                        className="w-full"
                      />
                      <span className="stext-102 cl6">Max: ${priceRange.max}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Results Header */}
            <div className="flex-w flex-sb-m p-b-52">
              <div className="flex-w flex-l-m filter-tope-group m-tb-10">
                <span className="stext-102 cl2 size-70 p-lr-15">
                  Showing {paginatedProducts.length} of {filteredProducts.length} results
                  {searchQuery && ` for "${searchQuery}"`}
                </span>
              </div>

              <div className="flex-w flex-c-m m-tb-10">
                <div className="flex-c-m stext-106 cl6 size-104 bor4 pointer hov-btn3 trans-04 m-r-8 m-tb-4">
                  <select 
                    className="stext-106 cl6 bg0"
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

                <div className="flex-c-m stext-106 cl6 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4">
                  <button 
                    className={`icon-grid p-lr-10 ${viewMode === 'grid' ? 'show-search' : ''}`}
                    onClick={() => setViewMode('grid')}
                  >
                    Grid
                  </button>
                </div>

                <div className="flex-c-m stext-106 cl6 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4">
                  <button 
                    className={`icon-list p-lr-10 ${viewMode === 'list' ? 'show-search' : ''}`}
                    onClick={() => setViewMode('list')}
                  >
                    List
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Product Results */}
        <section className="bg0 p-b-116">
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

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex-c-m flex-w w-full p-t-45">
                    {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                      <button
                        key={page}
                        className={`flex-c-m how-pagination1 trans-04 m-all-7 ${
                          currentPage === page ? 'active-pagination1' : ''
                        }`}
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </button>
                    ))}
                  </div>
                )}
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

























// import React, { useState, useEffect, useMemo } from 'react';
// import Header from './Header';
// import CartPanel from './CartPanel';
// import Footer from './Footer';
// import { useNavigate } from 'react-router-dom';

// import logo from '../assets/images/icons/logo-01.png';

// import searchBackground from '../assets/images/bg-01.jpg'; 

// import heart from '../assets/images/icons/icon-heart-01.png';
// import heart2 from '../assets/images/icons/icon-heart-02.png';
// import close from '../assets/images/icons/icon-close2.png';

// import product1 from '../assets/images/product-01.jpg';
// import product2 from '../assets/images/product-02.jpg';
// import product3 from '../assets/images/product-03.jpg';
// import product4 from '../assets/images/product-04.jpg';
// import product5 from '../assets/images/product-05.jpg';
// import product6 from '../assets/images/product-06.jpg';

// const SearchPage = () => {
//   const navigate = useNavigate();
//   const [searchQuery, setSearchQuery] = useState('');
//   const [selectedCategory, setSelectedCategory] = useState('all');
//   const [priceRange, setPriceRange] = useState({ min: 0, max: 1000 });
//   const [sortBy, setSortBy] = useState('relevance');
//   const [viewMode, setViewMode] = useState('grid'); // grid or list
//   const [isLoading, setIsLoading] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 12;

//   // Sample product data - replace with your actual data source
//   const [allProducts] = useState([
//     {
//       id: 1,
//       name: "Classic White T-Shirt",
//       price: 29.99,
//       originalPrice: 39.99,
//       category: "clothing",
//       image: product1,
//       rating: 4.5,
//       reviews: 128,
//       description: "Comfortable cotton t-shirt perfect for everyday wear",
//       tags: ["cotton", "casual", "basic"],
//       inStock: true,
//       brand: "Coza"
//     },
//     {
//       id: 2,
//       name: "Leather Handbag",
//       price: 89.99,
//       originalPrice: null,
//       category: "accessories",
//       image: product2,
//       rating: 4.8,
//       reviews: 89,
//       description: "Premium leather handbag with multiple compartments",
//       tags: ["leather", "handbag", "premium"],
//       inStock: true,
//       brand: "Luxury"
//     },
//     {
//       id: 3,
//       name: "Wireless Headphones",
//       price: 159.99,
//       originalPrice: 199.99,
//       category: "electronics",
//       image: product3,
//       rating: 4.3,
//       reviews: 256,
//       description: "High-quality wireless headphones with noise cancellation",
//       tags: ["wireless", "audio", "bluetooth"],
//       inStock: false,
//       brand: "SoundMax"
//     },
//     {
//       id: 4,
//       name: "Summer Dress",
//       price: 79.99,
//       originalPrice: null,
//       category: "clothing",
//       image: product4,
//       rating: 4.6,
//       reviews: 45,
//       description: "Light and breezy summer dress for warm weather",
//       tags: ["dress", "summer", "casual"],
//       inStock: true,
//       brand: "Fashion"
//     },
//     {
//       id: 5,
//       name: "Smart Watch",
//       price: 299.99,
//       originalPrice: 349.99,
//       category: "electronics",
//       image: product5,
//       rating: 4.4,
//       reviews: 312,
//       description: "Advanced smartwatch with fitness tracking",
//       tags: ["smartwatch", "fitness", "technology"],
//       inStock: true,
//       brand: "TechPro"
//     },
//     {
//       id: 6,
//       name: "Running Shoes",
//       price: 119.99,
//       originalPrice: null,
//       category: "shoes",
//       image: product6,
//       rating: 4.7,
//       reviews: 189,
//       description: "Comfortable running shoes with excellent support",
//       tags: ["running", "sports", "comfort"],
//       inStock: true,
//       brand: "SportFit"
//     },
//     {
//         id: 7,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 8,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 9,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 10,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 11,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 12,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 13,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 14,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 15,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 16,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//       {
//         id: 17,
//         name: "Smart Watch",
//         price: 299.99,
//         originalPrice: 349.99,
//         category: "electronics",
//         image: product5,
//         rating: 4.4,
//         reviews: 312,
//         description: "Advanced smartwatch with fitness tracking",
//         tags: ["smartwatch", "fitness", "technology"],
//         inStock: true,
//         brand: "TechPro"
//       },
//   ]);

//   const categories = [
//     { value: 'all', label: 'All Categories' },
//     { value: 'clothing', label: 'Clothing' },
//     { value: 'accessories', label: 'Accessories' },
//     { value: 'electronics', label: 'Electronics' },
//     { value: 'shoes', label: 'Shoes' }
//   ];

//   // Filter and search logic
//   const filteredProducts = useMemo(() => {
//     let filtered = allProducts;

//     // Text search
//     if (searchQuery.trim()) {
//       const query = searchQuery.toLowerCase();
//       filtered = filtered.filter(product =>
//         product.name.toLowerCase().includes(query) ||
//         product.description.toLowerCase().includes(query) ||
//         product.tags.some(tag => tag.toLowerCase().includes(query)) ||
//         product.brand.toLowerCase().includes(query)
//       );
//     }

//     // Category filter
//     if (selectedCategory !== 'all') {
//       filtered = filtered.filter(product => product.category === selectedCategory);
//     }

//     // Price range filter
//     filtered = filtered.filter(product =>
//       product.price >= priceRange.min && product.price <= priceRange.max
//     );

//     // Sorting
//     switch (sortBy) {
//       case 'price-low':
//         filtered.sort((a, b) => a.price - b.price);
//         break;
//       case 'price-high':
//         filtered.sort((a, b) => b.price - a.price);
//         break;
//       case 'rating':
//         filtered.sort((a, b) => b.rating - a.rating);
//         break;
//       case 'name':
//         filtered.sort((a, b) => a.name.localeCompare(b.name));
//         break;
//       default: // relevance
//         // Keep original order or implement relevance scoring
//         break;
//     }

//     return filtered;
//   }, [allProducts, searchQuery, selectedCategory, priceRange, sortBy]);

//   // Pagination
//   const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
//   const paginatedProducts = filteredProducts.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handleSearch = (e) => {
//     e.preventDefault();
//     setIsLoading(true);
//     setCurrentPage(1);
//     // Simulate API call delay
//     setTimeout(() => setIsLoading(false), 500);
//   };

//   const handlePriceRangeChange = (type, value) => {
//     setPriceRange(prev => ({
//       ...prev,
//       [type]: parseInt(value)
//     }));
//     setCurrentPage(1);
//   };

//   const renderStars = (rating) => {
//     const stars = [];
//     const fullStars = Math.floor(rating);
//     const hasHalfStar = rating % 1 !== 0;

//     for (let i = 0; i < fullStars; i++) {
//       stars.push(<span key={i} className="zmdi zmdi-star fs-18 cl11"></span>);
//     }
//     if (hasHalfStar) {
//       stars.push(<span key="half" className="zmdi zmdi-star-half fs-18 cl11"></span>);
//     }
//     for (let i = stars.length; i < 5; i++) {
//       stars.push(<span key={i} className="zmdi zmdi-star fs-18 cl11"></span>);
//     }
//     return stars;
//   };

//   const ProductCard = ({ product }) => (
//     <div className="block2">
//       <div className="block2-pic hov-img0">
//         <img src={product.image} alt={product.name} onError={(e) => {
//           e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjMwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0IEltYWdlPC90ZXh0Pjwvc3ZnPg==';
//         }} />
        
//         {!product.inStock && (
//           <div className="block2-label stext-111 cl8 bg5 p-l-15 p-r-15 p-t-2 p-b-2">
//             Out of Stock
//           </div>
//         )}

//         {product.originalPrice && (
//           <div className="block2-label stext-111 cl0 bg1 p-l-15 p-r-15 p-t-2 p-b-2">
//             Sale
//           </div>
//         )}

//         <a href={`#product-${product.id}`} className="block2-btn flex-c-m stext-103 cl2 size-102 bg0 bor2 hov-btn1 p-lr-15 trans-04">
//           Quick View
//         </a>
//       </div>

//       <div className="block2-txt flex-w flex-t p-t-14">
//         <div className="block2-txt-child1 flex-col-l">
//           <a href={`#product-${product.id}`} className="stext-104 cl4 hov-cl1 trans-04 js-name-b2 p-b-6">
//             {product.name}
//           </a>

//           <div className="flex-w flex-m p-b-5">
//             <div className="flex-w">
//               {renderStars(product.rating)}
//             </div>
//             <span className="stext-102 cl3 p-l-5">
//               ({product.reviews})
//             </span>
//           </div>

//           <div className="flex-w flex-m">
//             <span className="mtext-106 cl2">
//               ${product.price}
//             </span>
//             {product.originalPrice && (
//               <span className="stext-103 cl6 p-l-10" style={{ textDecoration: 'line-through' }}>
//                 ${product.originalPrice}
//               </span>
//             )}
//           </div>

//           <p className="stext-102 cl6 p-t-8">
//             {product.description}
//           </p>
//         </div>

//         <div className="block2-txt-child2 flex-r p-t-3">
//           <a href="#" className="btn-addwish-b2 dis-block pos-relative js-addwish-b2">
//             <img className="icon-heart1 dis-block trans-04" src={heart} alt="ICON" />
//             <img className="icon-heart2 dis-block trans-04 ab-t-l" src={heart2} alt="ICON" />
//           </a>
//         </div>
//       </div>
//     </div>
//   );

//   const ProductListItem = ({ product }) => (
//     <div className="flex-w flex-sb-m p-b-52 border-bottom-1">
//         <div className="how-itemcart1">
//             <img 
//             src={product.image} 
//             alt={product.name} 
//             className="product-image"
//             onError={(e) => {
//                 e.target.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTQiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj5Qcm9kdWN0PC90ZXh0Pjwvc3ZnPg==';
//             }} 
//             style={{
//                 width: '200px',
//                 height: '100%',
//                 borderRadius: '4px'
//             }}
//             />
//         </div>

//       <div className="w-size-16 flex-col-l p-l-30">
//         <a href={`#product-${product.id}`} className="mtext-105 cl2 hov-cl1 trans-04 p-b-10">
//           {product.name}
//         </a>

//         <div className="flex-w flex-m p-b-10">
//           <div className="flex-w">
//             {renderStars(product.rating)}
//           </div>
//           <span className="stext-102 cl3 p-l-5">
//             ({product.reviews} reviews)
//           </span>
//         </div>

//         <p className="stext-102 cl6 p-b-15">
//           {product.description}
//         </p>

//         <div className="flex-w flex-m">
//           <span className="mtext-106 cl2 p-r-20">
//             ${product.price}
//           </span>
//           {product.originalPrice && (
//             <span className="stext-103 cl6" style={{ textDecoration: 'line-through' }}>
//               ${product.originalPrice}
//             </span>
//           )}
//           {!product.inStock && (
//             <span className="stext-102 cl8 p-l-20">
//               Out of Stock
//             </span>
//           )}
//         </div>
//       </div>

//       <div className="w-size-17 flex-col-r">
//         <button 
//           className="flex-c-m stext-101 cl0 size-119 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
//           disabled={!product.inStock}
//         >
//           {product.inStock ? 'Add to Cart' : 'Sold Out'}
//         </button>
//       </div>
//     </div>
//   );

//   return (
//     <>
//       <div className="animsition">
//         <Header />
//         <CartPanel />

//         {/* Title page */}
//         <section 
//           className="bg-img1 txt-center p-lr-15 p-tb-92" 
//           style={{ backgroundImage: `url(${searchBackground})` }}
//         >
//           <h2 className="ltext-105 cl0 txt-center">
//             Search Products
//           </h2>
//         </section>

//         {/* Search and Filters Section */}
//         <section className="bg0 p-t-40 p-b-0">
//           <div className="container">
//             {/* Search Form */}
//             <form onSubmit={handleSearch} className="p-b-30">
//                 <div className="flex-w flex-sb-m">
//                     <div className="flex-w flex-c-m w-full m-b-20">
//                     <div className="flex-grow bor8 bg0 m-r-20 hov-box-shadow" style={{ maxWidth: '100%', minWidth: '80%' }}>
//                         <input 
//                         className="stext-112 cl8 plh3 size-115 p-lr-15 p-tb-10 p-lr-20-md p-tb-15-md w-full border-none focus:outline-none" 
//                         type="text" 
//                         name="search-product" 
//                         placeholder="Search products..."
//                         value={searchQuery}
//                         onChange={(e) => setSearchQuery(e.target.value)}
//                         style={{
//                             fontSize: '1rem', // smaller on mobile
//                             height: '44px', // smaller on mobile
//                         }}
//                         />
//                     </div>
//                     <button 
//                         type="submit"
//                         className="flex-c-m stext-102 cl0 size-115 bg1 bor1 hov-btn1 p-lr-15 p-lr-30-md trans-04"
//                         style={{
//                         height: '44px', // smaller on mobile
//                         minWidth: '120px', // smaller on mobile
//                         }}
//                     >
//                         <i className="fa fa-search m-r-6 m-r-8-md"></i>
//                         <span className="dis-none dis-inline-block-sm">Search</span>
//                         {/* <span className="mtext-101">Search</span> */}
//                     </button>
//                     </div>
//                 </div>
//             </form>

//             {/* Filters */}
//             {/* <div className="flex-w flex-sb-m p-b-52">
//               <div className="flex-w flex-l-m filter-tope-group m-tb-10">
//                 <div className="size-204 p-r-30 p-b-10">
//                   <span className="stext-112 cl8">
//                     Price Range: ${priceRange.min} - ${priceRange.max}
//                   </span>
//                   <div className="flex-w p-t-10">
//                     <div className="size-205 p-r-10">
//                       <input 
//                         type="range" 
//                         min="0" 
//                         max="500" 
//                         value={priceRange.min}
//                         onChange={(e) => handlePriceRangeChange('min', e.target.value)}
//                         className="w-full"
//                       />
//                       <span className="stext-102 cl6">Min: ${priceRange.min}</span>
//                     </div>
//                     <div className="size-205">
//                       <input 
//                         type="range" 
//                         min="0" 
//                         max="1000" 
//                         value={priceRange.max}
//                         onChange={(e) => handlePriceRangeChange('max', e.target.value)}
//                         className="w-full"
//                       />
//                       <span className="stext-102 cl6">Max: ${priceRange.max}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             </div> */}

//             {/* Results Header */}
//             <div className="flex-w flex-sb-m p-b-52">
//               <div className="flex-w flex-l-m filter-tope-group m-tb-10">
//                 <span className="mtext-106 cl2 p-r-30">
//                   Showing {paginatedProducts.length} of {filteredProducts.length} results
//                   {searchQuery && ` for "${searchQuery}"`}
//                 </span>
//               </div>

//               <div className="flex-w flex-c-m m-tb-10">
//                 <div className="flex-c-m m-r-8 m-tb-4">
//                   <select 
//                     className="stext-106 cl6 bg0 bor4 hov-btn3 trans-04 p-lr-15 p-tb-8 pointer"
//                     value={sortBy}
//                     onChange={(e) => setSortBy(e.target.value)}
//                   >
//                     <option value="relevance">Relevance</option>
//                     <option value="name">Name</option>
//                     <option value="price-low">Price: Low to High</option>
//                     <option value="price-high">Price: High to Low</option>
//                     <option value="rating">Rating</option>
//                   </select>
//                 </div>

//                 <div className="flex-c-m stext-106 cl6 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4">
//                 <button 
//                     className={`flex-c-m stext-106 cl6 hov-btn3 trans-04 p-lr-15 p-tb-10 ${
//                     viewMode === 'grid' ? 'bg1 cl0' : 'bg0'
//                     }`}
//                     onClick={() => setViewMode('grid')}
//                     style={{
//                     borderRight: '1px solid #ddd',
//                     minWidth: '100%',
//                     color: viewMode === 'grid' ? 'white' : 'black'
//                     }}
//                 >
//                     Grid
//                   </button>
//                 </div>

//                 <div className="flex-c-m stext-106 cl6 size-105 bor4 pointer hov-btn3 trans-04 m-tb-4">
//                   <button 
//                     className={`flex-c-m stext-106 cl6 hov-btn3 trans-04 p-lr-15 p-tb-10 ${
//                         viewMode === 'list' ? 'bg1 cl0' : 'bg0'
//                         }`}
//                         onClick={() => setViewMode('list')}
//                         style={{
//                         borderRight: '1px solid #ddd',
//                         minWidth: '100%',
//                         color: viewMode === 'list' ? 'white' : 'black'
//                         }}
//                   >
//                     List
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Product Results */}
//         <section className="bg0 p-t-0 p-b-70">
//           <div className="container">
//             {isLoading ? (
//               <div className="flex-c-m p-tb-60">
//                 <div className="stext-105 cl2">Loading...</div>
//               </div>
//             ) : paginatedProducts.length === 0 ? (
//               <div className="flex-c-m p-tb-60">
//                 <div className="txt-center">
//                   <h4 className="mtext-105 cl2 p-b-30">No products found</h4>
//                   <p className="stext-102 cl6">
//                     Try adjusting your search criteria or browse our categories.
//                   </p>
//                 </div>
//               </div>
//             ) : (
//               <>
//                 {viewMode === 'grid' ? (
//                   <div className="row isotope-grid">
//                     {paginatedProducts.map(product => (
//                       <div key={product.id} className="col-sm-6 col-md-4 col-lg-3 p-b-35 isotope-item">
//                         <ProductCard product={product} />
//                       </div>
//                     ))}
//                   </div>
//                 ) : (
//                   <div className="p-b-45">
//                     {paginatedProducts.map(product => (
//                       <ProductListItem key={product.id} product={product} />
//                     ))}
//                   </div>
//                 )}

//                 {/* Pagination */}
//                 {totalPages > 1 && (
//                   <div className="flex-c-m flex-w w-full p-t-45">
//                     <button
//                       className="flex-c-m how-pagination1 trans-04 m-all-7"
//                       disabled={currentPage === 1}
//                       onClick={() => setCurrentPage(currentPage - 1)}
//                     >
//                       &lt;
//                     </button>
                    
//                     {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
//                       let pageNum;
//                       if (totalPages <= 5) {
//                         pageNum = i + 1;
//                       } else if (currentPage <= 3) {
//                         pageNum = i + 1;
//                       } else if (currentPage >= totalPages - 2) {
//                         pageNum = totalPages - 4 + i;
//                       } else {
//                         pageNum = currentPage - 2 + i;
//                       }
                      
//                       return (
//                         <button
//                           key={pageNum}
//                           className={`flex-c-m how-pagination1 trans-04 m-all-7 ${
//                             currentPage === pageNum ? 'active-pagination1' : ''
//                           }`}
//                           onClick={() => setCurrentPage(pageNum)}
//                         >
//                           {pageNum}
//                         </button>
//                       );
//                     })}
                    
//                     <button
//                       className="flex-c-m how-pagination1 trans-04 m-all-7"
//                       disabled={currentPage === totalPages}
//                       onClick={() => setCurrentPage(currentPage + 1)}
//                     >
//                       &gt;
//                     </button>
//                   </div>
//                 )}
//               </>
//             )}
//           </div>
//           {/* Pagination 2 */}
//           <div className="flex-c-m flex-w w-full p-t-38">
//             <a href="#" className="flex-c-m how-pagination1 trans-04 m-all-7 active-pagination1">
//               1
//             </a>

//             <a href="#" className="flex-c-m how-pagination1 trans-04 m-all-7">
//               2
//             </a>
//           </div>
//         </section>


//         <Footer />
//       </div>
//     </>
//   );
// };

// export default SearchPage;
