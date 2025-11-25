/* eslint-disable jsx-a11y/anchor-is-valid */
import React, { useEffect, useState } from 'react';

import "../styles/util.css";
import "../styles/main.css";

import gallery1 from "../assets/images/gallery-01.jpg";
import gallery2 from "../assets/images/gallery-02.jpg";
import gallery3 from "../assets/images/gallery-03.jpg";
import gallery4 from "../assets/images/gallery-04.jpg";
import gallery5 from "../assets/images/gallery-05.jpg";
import gallery6 from "../assets/images/gallery-06.jpg";
import gallery7 from "../assets/images/gallery-07.jpg";
import gallery8 from "../assets/images/gallery-08.jpg";
import gallery9 from "../assets/images/gallery-09.jpg";

const Sidebar = ({ showSidebar, setShowSidebar }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  
  const toggleMobileMenu = () => {
    setMobileOpen(prev => !prev);
  };

  const handleCloseSidebar = () => {
    setShowSidebar(false);
  };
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
      <aside className={`wrap-sidebar js-sidebar ${showSidebar ? 'show-sidebar' : ''}`}>
        <div className="s-full js-hide-sidebar" onClick={handleCloseSidebar}></div>

        <div className="sidebar flex-col-l p-t-22 p-b-25">
          <div className="flex-r w-full p-b-30 p-r-27">
            <div className="fs-35 lh-10 cl2 p-lr-5 pointer hov-cl1 trans-04 js-hide-sidebar" onClick={handleCloseSidebar}>
              <i className="zmdi zmdi-close"></i>
            </div>
          </div>
          
          <div className="sidebar-content flex-w w-full p-lr-65 js-pscroll">
            <ul className="sidebar-link w-full">
              <li className="p-b-13">
                <a href="/" className="stext-102 cl2 hov-cl1 trans-04">
                  Home
                </a>
              </li>

              <li className="p-b-13">
                <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
                  My Wishlist
                </a>
              </li>

              <li className="p-b-13">
                <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
                  My Account
                </a>
              </li>

              <li className="p-b-13">
                <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
                  Track Order
                </a>
              </li>

              <li className="p-b-13">
                <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
                  Refunds
                </a>
              </li>

              <li className="p-b-13">
                <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
                  Help & FAQs
                </a>
              </li>
            </ul>

            <div className="sidebar-gallery w-full p-tb-30">
              <span className="mtext-101 cl5">
                @ CozaStore
              </span>

              <div className="flex-w flex-sb p-t-36 gallery-lb">
                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery1} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery1})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery2} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery2})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery3} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery3})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery4} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery4})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery5} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery5})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery6} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery6})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery7} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery7})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery8} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery8})` }}
                  ></a>
                </div>

                {/* item gallery sidebar */}
                <div className="wrap-item-gallery m-b-10">
                  <a 
                    className="item-gallery bg-img1" 
                    href={gallery9} 
                    data-lightbox="gallery"
                    style={{ backgroundImage: `url(${gallery9})` }}
                  ></a>
                </div>
              </div>
            </div>

            <div className="sidebar-gallery w-full">
              <span className="mtext-101 cl5">
                About Us
              </span>

              <p className="stext-108 cl6 p-t-27">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur maximus vulputate hendrerit. Praesent faucibus erat vitae rutrum gravida. Vestibulum tempus mi enim, in molestie sem fermentum quis.
              </p>
            </div>
          </div>
        </div>
      </aside>
  );
};

export default Sidebar;



































// /* eslint-disable jsx-a11y/anchor-is-valid */
// import React, { useEffect, useState } from 'react';

// import "../styles/util.css";
// import "../styles/main.css";

// import gallery1 from "../assets/images/gallery-01.jpg";
// import gallery2 from "../assets/images/gallery-02.jpg";
// import gallery3 from "../assets/images/gallery-03.jpg";
// import gallery4 from "../assets/images/gallery-04.jpg";
// import gallery5 from "../assets/images/gallery-05.jpg";
// import gallery6 from "../assets/images/gallery-06.jpg";
// import gallery7 from "../assets/images/gallery-07.jpg";
// import gallery8 from "../assets/images/gallery-08.jpg";
// import gallery9 from "../assets/images/gallery-09.jpg";

// const Sidebar = () => {
//   const [mobileOpen, setMobileOpen] = useState(false);
  
//   const toggleMobileMenu = () => {
//     setMobileOpen(prev => !prev);
//   };

//   // Dynamically load legacy jQuery-based scripts once after component mounts
//   useEffect(() => {
//     // avoid duplicate injection in React 18 StrictMode (effect runs twice in dev)
//     if (document.querySelector('script[data-legacy="main"]')) return;
    
//     const scriptMain = document.createElement('script');
//     scriptMain.src = `${process.env.PUBLIC_URL}/scripts/main.js`;
//     scriptMain.async = true;
//     scriptMain.setAttribute('data-legacy','main');
//     document.body.appendChild(scriptMain);

//     const scriptSlick = document.createElement('script');
//     scriptSlick.src = `${process.env.PUBLIC_URL}/scripts/slick-custom.js`;
//     scriptSlick.async = true;
//     scriptSlick.setAttribute('data-legacy','slick-custom');
//     document.body.appendChild(scriptSlick);

//     const scriptSwal = document.createElement('script');
//     scriptSwal.src = `${process.env.PUBLIC_URL}/vendor/sweetalert/sweetalert.min.js`;
//     scriptSwal.async = true;
//     scriptSwal.setAttribute('data-legacy','sweetalert');
//     document.body.appendChild(scriptSwal);

//     // Load lightbox library for gallery functionality
//     const scriptLightbox = document.createElement('script');
//     scriptLightbox.src = `${process.env.PUBLIC_URL}/vendor/lightbox2/js/lightbox.min.js`;
//     scriptLightbox.async = true;
//     scriptLightbox.setAttribute('data-legacy','lightbox');
//     document.body.appendChild(scriptLightbox);

//     // dynamically inject hamburger menu css (for mobile button)
//     const linkHamburger = document.createElement('link');
//     linkHamburger.rel = 'stylesheet';
//     linkHamburger.href = `${process.env.PUBLIC_URL}/vendor/css-hamburgers/hamburgers.min.css`;
//     linkHamburger.setAttribute('data-legacy','hamburgers-css');
//     document.head.appendChild(linkHamburger);

//     // Load lightbox CSS for gallery functionality
//     const linkLightbox = document.createElement('link');
//     linkLightbox.rel = 'stylesheet';
//     linkLightbox.href = `${process.env.PUBLIC_URL}/vendor/lightbox2/css/lightbox.min.css`;
//     linkLightbox.setAttribute('data-legacy','lightbox-css');
//     document.head.appendChild(linkLightbox);

//     // ensure hamburger lines visible (dark color)
//     const styleHamburger = document.createElement('style');
//     styleHamburger.setAttribute('data-legacy','hamburgers-override');
//     styleHamburger.innerHTML = `
//       /* only color override */
//       .hamburger{display:inline-block;cursor:pointer;}
//       .hamburger-inner,.hamburger-inner::before,.hamburger-inner::after{background:#000 !important;}`;
//     document.head.appendChild(styleHamburger);

//     // Cleanup on unmount
//     return () => {
//       if (document.body.contains(scriptMain)) document.body.removeChild(scriptMain);
//       if (document.body.contains(scriptSlick)) document.body.removeChild(scriptSlick);
//       if (document.body.contains(scriptSwal)) document.body.removeChild(scriptSwal);
//       if (document.body.contains(scriptLightbox)) document.body.removeChild(scriptLightbox);
//       if (document.head.contains(linkHamburger)) document.head.removeChild(linkHamburger);
//       if (document.head.contains(linkLightbox)) document.head.removeChild(linkLightbox);
//       if (document.head.contains(styleHamburger)) document.head.removeChild(styleHamburger);
//     };
//   }, []);

//   return (
//     <aside className="wrap-sidebar js-sidebar">
//       <div className="s-full js-hide-sidebar"></div>

//       <div className="sidebar flex-col-l p-t-22 p-b-25">
//         <div className="flex-r w-full p-b-30 p-r-27">
//           <div className="fs-35 lh-10 cl2 p-lr-5 pointer hov-cl1 trans-04 js-hide-sidebar">
//             <i className="zmdi zmdi-close"></i>
//           </div>
//         </div>

//         <div className="sidebar-content flex-w w-full p-lr-65 js-pscroll">
//           <ul className="sidebar-link w-full">
//             <li className="p-b-13">
//               <a href="/" className="stext-102 cl2 hov-cl1 trans-04">
//                 Home
//               </a>
//             </li>

//             <li className="p-b-13">
//               <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                 My Wishlist
//               </a>
//             </li>

//             <li className="p-b-13">
//               <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                 My Account
//               </a>
//             </li>

//             <li className="p-b-13">
//               <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                 Track Order
//               </a>
//             </li>

//             <li className="p-b-13">
//               <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                 Refunds
//               </a>
//             </li>

//             <li className="p-b-13">
//               <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                 Help & FAQs
//               </a>
//             </li>
//           </ul>

//           <div className="sidebar-gallery w-full p-tb-30">
//             <span className="mtext-101 cl5">
//               @ CozaStore
//             </span>

//             <div className="flex-w flex-sb p-t-36 gallery-lb">
//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery1} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery1})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery2} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery2})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery3} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery3})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery4} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery4})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery5} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery5})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery6} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery6})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery7} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery7})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery8} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery8})` }}
//                 ></a>
//               </div>

//               {/* item gallery sidebar */}
//               <div className="wrap-item-gallery m-b-10">
//                 <a 
//                   className="item-gallery bg-img1" 
//                   href={gallery9} 
//                   data-lightbox="gallery"
//                   style={{ backgroundImage: `url(${gallery9})` }}
//                 ></a>
//               </div>
//             </div>
//           </div>

//           <div className="sidebar-gallery w-full">
//             <span className="mtext-101 cl5">
//               About Us
//             </span>

//             <p className="stext-108 cl6 p-t-27">
//               Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur maximus vulputate hendrerit. Praesent faucibus erat vitae rutrum gravida. Vestibulum tempus mi enim, in molestie sem fermentum quis.
//             </p>
//           </div>
//         </div>
//       </div>
//     </aside>
//   );
// };

// export default Sidebar;















































// /* eslint-disable jsx-a11y/anchor-is-valid */
// import React, { useState } from 'react';

// import "../styles/util.css";
// import "../styles/main.css";

// import gallery1 from "../assets/images/gallery-01.jpg";
// import gallery2 from "../assets/images/gallery-02.jpg";
// import gallery3 from "../assets/images/gallery-03.jpg";
// import gallery4 from "../assets/images/gallery-04.jpg";
// import gallery5 from "../assets/images/gallery-05.jpg";
// import gallery6 from "../assets/images/gallery-06.jpg";
// import gallery7 from "../assets/images/gallery-07.jpg";
// import gallery8 from "../assets/images/gallery-08.jpg";
// import gallery9 from "../assets/images/gallery-09.jpg";

// const Sidebar = ({ isOpen = false, onClose }) => {
//   const [selectedImage, setSelectedImage] = useState(null);
  
//   const galleryImages = [
//     gallery1, gallery2, gallery3, gallery4, gallery5,
//     gallery6, gallery7, gallery8, gallery9
//   ];

//   const handleImageClick = (image, index) => {
//     setSelectedImage({ src: image, index });
//   };

//   const closeLightbox = () => {
//     setSelectedImage(null);
//   };

//   const navigateImage = (direction) => {
//     if (!selectedImage) return;
    
//     const currentIndex = selectedImage.index;
//     let newIndex;
    
//     if (direction === 'prev') {
//       newIndex = currentIndex > 0 ? currentIndex - 1 : galleryImages.length - 1;
//     } else {
//       newIndex = currentIndex < galleryImages.length - 1 ? currentIndex + 1 : 0;
//     }
    
//     setSelectedImage({ src: galleryImages[newIndex], index: newIndex });
//   };

//   const handleBackdropClick = (e) => {
//     if (e.target === e.currentTarget) {
//       if (onClose) onClose();
//     }
//   };

//   const handleLightboxBackdrop = (e) => {
//     if (e.target === e.currentTarget) {
//       closeLightbox();
//     }
//   };

//   return (
//     <>
//       {/* Sidebar */}
//       <aside className={`wrap-sidebar js-sidebar ${isOpen ? 'show-sidebar' : ''}`}>
//         <div 
//           className="s-full js-hide-sidebar"
//           onClick={handleBackdropClick}
//         ></div>

//         <div className="sidebar flex-col-l p-t-22 p-b-25">
//           <div className="flex-r w-full p-b-30 p-r-27">
//             <div 
//               className="fs-35 lh-10 cl2 p-lr-5 pointer hov-cl1 trans-04 js-hide-sidebar"
//               onClick={onClose}
//               style={{ cursor: 'pointer' }}
//             >
//               <i className="zmdi zmdi-close"></i>
//             </div>
//           </div>

//           <div className="sidebar-content flex-w w-full p-lr-65 js-pscroll">
//             <ul className="sidebar-link w-full">
//               <li className="p-b-13">
//                 <a href="/" className="stext-102 cl2 hov-cl1 trans-04">
//                   Home
//                 </a>
//               </li>

//               <li className="p-b-13">
//                 <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                   My Wishlist
//                 </a>
//               </li>

//               <li className="p-b-13">
//                 <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                   My Account
//                 </a>
//               </li>

//               <li className="p-b-13">
//                 <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                   Track Order
//                 </a>
//               </li>

//               <li className="p-b-13">
//                 <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                   Refunds
//                 </a>
//               </li>

//               <li className="p-b-13">
//                 <a href="#" className="stext-102 cl2 hov-cl1 trans-04">
//                   Help & FAQs
//                 </a>
//               </li>
//             </ul>

//             <div className="sidebar-gallery w-full p-tb-30">
//               <span className="mtext-101 cl5">
//                 @ CozaStore
//               </span>

//               <div className="flex-w flex-sb p-t-36 gallery-lb">
//                 {galleryImages.map((image, index) => (
//                   <div key={index} className="wrap-item-gallery m-b-10">
//                     <div
//                       className="item-gallery bg-img1 pointer"
//                       onClick={() => handleImageClick(image, index)}
//                       style={{ 
//                         backgroundImage: `url(${image})`,
//                         cursor: 'pointer',
//                         transition: 'all 0.3s ease',
//                         borderRadius: '4px'
//                       }}
//                       onMouseEnter={(e) => {
//                         e.target.style.transform = 'scale(1.05)';
//                         e.target.style.opacity = '0.8';
//                       }}
//                       onMouseLeave={(e) => {
//                         e.target.style.transform = 'scale(1)';
//                         e.target.style.opacity = '1';
//                       }}
//                     ></div>
//                   </div>
//                 ))}
//               </div>
//             </div>

//             <div className="sidebar-gallery w-full">
//               <span className="mtext-101 cl5">
//                 About Us
//               </span>

//               <p className="stext-108 cl6 p-t-27">
//                 Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur maximus vulputate hendrerit. Praesent faucibus erat vitae rutrum gravida. Vestibulum tempus mi enim, in molestie sem fermentum quis.
//               </p>
//             </div>
//           </div>
//         </div>
//       </aside>

//       {/* Custom Lightbox Modal */}
//       {selectedImage && (
//         <div 
//           className="lightbox-overlay"
//           onClick={handleLightboxBackdrop}
//           style={{
//             position: 'fixed',
//             top: 0,
//             left: 0,
//             width: '100%',
//             height: '100%',
//             backgroundColor: 'rgba(0, 0, 0, 0.9)',
//             display: 'flex',
//             justifyContent: 'center',
//             alignItems: 'center',
//             zIndex: 9999,
//             opacity: selectedImage ? 1 : 0,
//             transition: 'opacity 0.3s ease'
//           }}
//         >
//           <div className="lightbox-content" style={{ position: 'relative', maxWidth: '90%', maxHeight: '90%' }}>
//             {/* Close Button */}
//             <button
//               onClick={closeLightbox}
//               style={{
//                 position: 'absolute',
//                 top: '-40px',
//                 right: '0',
//                 background: 'none',
//                 border: 'none',
//                 color: 'white',
//                 fontSize: '30px',
//                 cursor: 'pointer',
//                 zIndex: 10000
//               }}
//             >
//               ×
//             </button>

//             {/* Previous Button */}
//             <button
//               onClick={() => navigateImage('prev')}
//               style={{
//                 position: 'absolute',
//                 left: '-50px',
//                 top: '50%',
//                 transform: 'translateY(-50%)',
//                 background: 'rgba(255, 255, 255, 0.2)',
//                 border: 'none',
//                 color: 'white',
//                 fontSize: '24px',
//                 padding: '10px 15px',
//                 cursor: 'pointer',
//                 borderRadius: '50%',
//                 transition: 'background 0.3s ease'
//               }}
//               onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.4)'}
//               onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
//             >
//               ‹
//             </button>

//             {/* Next Button */}
//             <button
//               onClick={() => navigateImage('next')}
//               style={{
//                 position: 'absolute',
//                 right: '-50px',
//                 top: '50%',
//                 transform: 'translateY(-50%)',
//                 background: 'rgba(255, 255, 255, 0.2)',
//                 border: 'none',
//                 color: 'white',
//                 fontSize: '24px',
//                 padding: '10px 15px',
//                 cursor: 'pointer',
//                 borderRadius: '50%',
//                 transition: 'background 0.3s ease'
//               }}
//               onMouseEnter={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.4)'}
//               onMouseLeave={(e) => e.target.style.background = 'rgba(255, 255, 255, 0.2)'}
//             >
//               ›
//             </button>

//             {/* Image */}
//             <img
//               src={selectedImage.src}
//               alt={`Gallery ${selectedImage.index + 1}`}
//               style={{
//                 maxWidth: '100%',
//                 maxHeight: '100%',
//                 objectFit: 'contain',
//                 borderRadius: '8px',
//                 boxShadow: '0 4px 20px rgba(0, 0, 0, 0.5)'
//               }}
//             />

//             {/* Image Counter */}
//             <div
//               style={{
//                 position: 'absolute',
//                 bottom: '-40px',
//                 left: '50%',
//                 transform: 'translateX(-50%)',
//                 color: 'white',
//                 fontSize: '14px',
//                 background: 'rgba(0, 0, 0, 0.7)',
//                 padding: '5px 15px',
//                 borderRadius: '15px'
//               }}
//             >
//               {selectedImage.index + 1} / {galleryImages.length}
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// export default Sidebar;