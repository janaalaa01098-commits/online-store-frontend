import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './services/AuthContext';
import PrivateRoute from './services/PrivateRoute';

// Pages
import Home from './components/Home';
import Home02 from './components/home-02';
import Home03 from './components/home-03';
import Product from './components/product';
import ProductDetail from './components/product-detail';
import ShoppingCart from './components/shoping-cart';
import Blog from './components/blog';
import BlogDetail from './components/blog-detail';
import About from './components/about';
import Contact from './components/contact';
import UserProfile from './components/userprofile';
import Search from './components/search';
import Wishlist from './components/wishlist';
import Login from './pages/login';
import Registration from './pages/registration';
import VerificationOTP from './pages/VerificationOTP';
import ForgotPassword from './pages/ForgotPassword';
import ResetPassword from './pages/ResetPassword';
import ResetNewPassword from './pages/ResetNewPassword';
import HelpFAQ from './pages/Help&FAQ';
import TermsPrivacyPage from './pages/TermsService & PrivacyPolicy';
import Welcome from './pages/Welcome';
import CartPanel from './components/CartPanel';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/home-02" element={<Home02 />} />
          <Route path="/home-03" element={<Home03 />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog-detail" element={<BlogDetail />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registration" element={<Registration />} />
          <Route path="/verification-otp" element={<VerificationOTP />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/reset-new-password" element={<ResetNewPassword />} />
          <Route path="/help-faq" element={<HelpFAQ />} />
          <Route path="/terms-privacy" element={<TermsPrivacyPage />} />
          <Route path="/welcome" element={<Welcome />} />

          {/* Private Routes - Protected by Authentication */}
          <Route path="/product" element={
            <PrivateRoute>
              <Product />
            </PrivateRoute>
          } />
          <Route path="/product-detail/:productId" element={
            <PrivateRoute>
              <ProductDetail />
            </PrivateRoute>
          } />
          <Route path="/shoping-cart" element={
            <PrivateRoute>
              <ShoppingCart />
            </PrivateRoute>
          } />
          <Route path="/user-profile" element={
            <PrivateRoute>
              <UserProfile />
            </PrivateRoute>
          } />
          <Route path="/search" element={
            <PrivateRoute>
              <Search />
            </PrivateRoute>
          } />
          <Route path="/wishlist" element={
            <PrivateRoute>
              <Wishlist />
            </PrivateRoute>
          } />
          <Route path="/cart" element={
            <PrivateRoute>
              <CartPanel />
            </PrivateRoute>
          } />
          {/* <Route path="/welcome" element={
            <PrivateRoute>
              <Welcome />
            </PrivateRoute>
          } /> */}
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;






























// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';


// // Pages
// import Home from './components/Home';
// import Home02 from './components/home-02';
// import Home03 from './components/home-03';
// import Product from './components/product';
// import ProductDetail from './components/product-detail';
// import ShoppingCart from './components/shoping-cart';
// import Blog from './components/blog';
// import BlogDetail from './components/blog-detail';
// import About from './components/about';
// import Contact from './components/contact';
// import UserProfile from './components/userprofile';
// import Search from './components/search';
// import Wishlist from './components/wishlist';
// import Login from './pages/login';
// import Registration from './pages/registration';
// import VerificationOTP from './pages/VerificationOTP';
// import ForgotPassword from './pages/ForgotPassword';
// import ResetPassword from './pages/ResetPassword';
// import ResetNewPassword from './pages/ResetNewPassword';
// import HelpFAQ from './pages/Help&FAQ';
// import TermsPrivacyPage from './pages/TermsService & PrivacyPolicy';
// import Welcome from './pages/Welcome';


// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Public Routes */}
//         <Route path="/" element={<Home />} />
//         <Route path="/home-02" element={<Home02 />} />
//         <Route path="/home-03" element={<Home03 />} />
//         <Route path="/product" element={<Product />} />
//         <Route path="/product-detail" element={<ProductDetail />} />
//         <Route path="/shoping-cart" element={<ShoppingCart />} />
//         <Route path="/blog" element={<Blog />} />
//         <Route path="/blog-detail" element={<BlogDetail />} />
//         <Route path="/about" element={<About />} />
//         <Route path="/contact" element={<Contact />} />
//         <Route path="/user-profile" element={<UserProfile />} />
//         <Route path="/search" element={<Search />} />
//         <Route path="/wishlist" element={<Wishlist />} />
//         <Route path="/login" element={<Login />} />
//         <Route path="/registration" element={<Registration />} />
//         <Route path="/verification-otp" element={<VerificationOTP />} />
//         <Route path="/forgot-password" element={<ForgotPassword />} />
//         <Route path="/reset-password" element={<ResetPassword />} />
//         <Route path="/reset-new-password" element={<ResetNewPassword />} />
//         <Route path="/help-faq" element={<HelpFAQ />} />
//         <Route path="/terms-privacy" element={<TermsPrivacyPage />} />
//         <Route path="/welcome" element={<Welcome />} />
//       </Routes>
//     </Router>
//   );
// }

// export default App;
