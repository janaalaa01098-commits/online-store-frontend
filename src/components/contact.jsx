/* eslint-disable jsx-a11y/anchor-is-valid, react-hooks/exhaustive-deps */
import React, { useEffect, useRef, useState, useCallback } from 'react';

import Header from './Header';
import CartPanel from './CartPanel';
import Footer from './Footer';



import contact from '../assets/images/bg-01.jpg';

import iconEmail from '../assets/images/icons/icon-email.png';

import iconStore from '../assets/images/icons/pin.png';


const ContactPage = () => {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const markerRef = useRef(null);
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [mapError, setMapError] = useState(null);
  const [isMapLoading, setIsMapLoading] = useState(true);

  // Configuration - move these to environment variables or config
  const MAP_CONFIG = {
    center: { lat: 29.326507, lng: 30.836991 }, // Al Fayyum coordinates
    zoom: 11,
    apiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'AIzaSyAKFWBqlKAGCeS1rMVoaNlwyayu0e0YRes',
    pin: iconStore,
    scrollwheel: false,
    draggable: true
  };

  // Custom map styling based on the jQuery version
  const mapStyles = [
    {
      "featureType": "water",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#e9e9e9"
        },
        {
          "lightness": 17
        }
      ]
    },
    {
      "featureType": "landscape",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#f5f5f5"
        },
        {
          "lightness": 20
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry.fill",
      "stylers": [
        {
          "color": "#ffffff"
        },
        {
          "lightness": 17
        }
      ]
    },
    {
      "featureType": "road.highway",
      "elementType": "geometry.stroke",
      "stylers": [
        {
          "color": "#ffffff"
        },
        {
          "lightness": 29
        },
        {
          "weight": 0.2
        }
      ]
    },
    {
      "featureType": "road.arterial",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#ffffff"
        },
        {
          "lightness": 18
        }
      ]
    },
    {
      "featureType": "road.local",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#ffffff"
        },
        {
          "lightness": 16
        }
      ]
    },
    {
      "featureType": "poi",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#f5f5f5"
        },
        {
          "lightness": 21
        }
      ]
    },
    {
      "featureType": "poi.park",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#dedede"
        },
        {
          "lightness": 21
        }
      ]
    },
    {
      "elementType": "labels.text.stroke",
      "stylers": [
        {
          "visibility": "on"
        },
        {
          "color": "#ffffff"
        },
        {
          "lightness": 16
        }
      ]
    },
    {
      "elementType": "labels.text.fill",
      "stylers": [
        {
          "saturation": 36
        },
        {
          "color": "#333333"
        },
        {
          "lightness": 40
        }
      ]
    },
    {
      "elementType": "labels.icon",
      "stylers": [
        {
          "visibility": "off"
        }
      ]
    },
    {
      "featureType": "transit",
      "elementType": "geometry",
      "stylers": [
        {
          "color": "#f2f2f2"
        },
        {
          "lightness": 19
        }
      ]
    },
    {
      "featureType": "administrative",
      "elementType": "geometry.fill",
      "stylers": [
        {
          "color": "#fefefe"
        },
        {
          "lightness": 20
        }
      ]
    },
    {
      "featureType": "administrative",
      "elementType": "geometry.stroke",
      "stylers": [
        {
          "color": "#fefefe"
        },
        {
          "lightness": 17
        },
        {
          "weight": 1.2
        }
      ]
    }
  ];

  const initializeMap = useCallback(() => {
    if (!window.google || !mapRef.current) return;

    try {
      const mapOptions = {
        zoom: MAP_CONFIG.zoom,
        center: MAP_CONFIG.center,
        scrollwheel: MAP_CONFIG.scrollwheel,
        draggable: MAP_CONFIG.draggable,
        zoomControl: false,
        disableDoubleClickZoom: true,
        navigationControl: true,
        mapTypeControl: false,
        scaleControl: false,
        streetViewControl: false,
        fullscreenControl: false,
        styles: mapStyles,
        mapTypeId: window.google.maps.MapTypeId.ROADMAP
      };

      // Create map instance
      mapInstanceRef.current = new window.google.maps.Map(mapRef.current, mapOptions);

      // Create marker with custom styling
      markerRef.current = new window.google.maps.Marker({
        position: MAP_CONFIG.center,
        map: mapInstanceRef.current,
        icon: MAP_CONFIG.pin,
        animation: window.google.maps.Animation.DROP
      });

      // Create info window with custom content
      const infoWindow = new window.google.maps.InfoWindow({
        content: `
          <div class="infobox" style="padding: 15px; font-family: Arial, sans-serif;">
            <h4 style="margin: 0 0 10px 0; color: #333; font-size: 16px;">Visit Our Store</h4>
            <p style="margin: 0; color: #666; font-size: 14px; line-height: 1.4;">
              Now that you visited our website, how<br>
              about checking out our office too?
            </p>
          </div>
        `
      });

      // Add click listener to marker
      markerRef.current.addListener('click', () => {
        infoWindow.open(mapInstanceRef.current, markerRef.current);
      });

      setIsMapLoading(false);
      setMapError(null);
    } catch (error) {
      console.error('Error initializing map:', error);
      setMapError('Failed to load map. Please try refreshing the page.');
      setIsMapLoading(false);
    }
  }, []);

  const loadGoogleMapsScript = useCallback(() => {
    return new Promise((resolve, reject) => {
      // Check if Google Maps is already loaded
      if (window.google && window.google.maps) {
        resolve();
        return;
      }

      // Check if script is already being loaded
      const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
      if (existingScript) {
        existingScript.addEventListener('load', resolve);
        existingScript.addEventListener('error', reject);
        return;
      }

      // Create and load script
      const script = document.createElement('script');
      script.src = `https://maps.googleapis.com/maps/api/js?key=${MAP_CONFIG.apiKey}&libraries=places`;
      script.async = true;
      script.defer = true;
      
      script.addEventListener('load', resolve);
      script.addEventListener('error', () => {
        reject(new Error('Failed to load Google Maps script'));
      });

      document.head.appendChild(script);
    });
  }, []);

  useEffect(() => {
    let isMounted = true;

    const initMap = async () => {
      try {
        setIsMapLoading(true);
        await loadGoogleMapsScript();
        
        if (isMounted) {
          initializeMap();
        }
      } catch (error) {
        console.error('Error loading Google Maps:', error);
        if (isMounted) {
          setMapError('Failed to load Google Maps. Please check your internet connection.');
          setIsMapLoading(false);
        }
      }
    };

    initMap();

    // Cleanup function
    return () => {
      isMounted = false;
      
      // Clean up map instance and markers
      if (markerRef.current) {
        markerRef.current.setMap(null);
        markerRef.current = null;
      }
      
      if (mapInstanceRef.current) {
        mapInstanceRef.current = null;
      }
    };
  }, [loadGoogleMapsScript, initializeMap]);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Basic validation
    if (!email || !message) {
      alert('Please fill in all fields');
      return;
    }

    if (!/\S+@\S+\.\S+/.test(email)) {
      alert('Please enter a valid email address');
      return;
    }

    // Handle form submission logic here
    console.log('Form submitted:', { email, message });
    
    // Reset form after successful submission
    setEmail('');
    setMessage('');
    
    // You could also show a success message here
    alert('Thank you for your message! We\'ll get back to you soon.');
  };

  return (
    <>
      <div className="animsition">
        <Header />
        <CartPanel />
        
        {/* Title page */}
        <section 
          className="bg-img1 txt-center p-lr-15 p-tb-92" 
          style={{ backgroundImage: `url(${contact})` }}
        >
          <h2 className="ltext-105 cl0 txt-center">
            Contact
          </h2>
        </section>

        {/* Content page */}
        <section className="bg0 p-t-104 p-b-116">
          <div className="container">
            <div className="flex-w flex-tr">
              <div className="size-210 bor10 p-lr-70 p-t-55 p-b-70 p-lr-15-lg w-full-md">
                <form onSubmit={handleSubmit}>
                  <h4 className="mtext-105 cl2 txt-center p-b-30">
                    Send Us A Message
                  </h4>

                  <div className="bor8 m-b-20 how-pos4-parent">
                    <input 
                      className="stext-111 cl2 plh3 size-116 p-l-62 p-r-30" 
                      type="email" 
                      name="email" 
                      placeholder="Your Email Address"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                    <img 
                      className="how-pos4 pointer-none" 
                      src={iconEmail} 
                      alt="Email Icon"
                    />
                  </div>

                  <div className="bor8 m-b-30">
                    <textarea 
                      className="stext-111 cl2 plh3 size-120 p-lr-28 p-tb-25" 
                      name="message" 
                      placeholder="How Can We Help?"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      required
                      rows="5"
                    />
                  </div>

                  <button 
                    type="submit"
                    className="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
                  >
                    Submit
                  </button>
                </form>
              </div>

              <div className="size-210 bor10 flex-w flex-col-m p-lr-93 p-tb-30 p-lr-15-lg w-full-md">
                <div className="flex-w w-full p-b-42">
                  <span className="fs-18 cl5 txt-center size-211">
                    <span className="lnr lnr-map-marker"></span>
                  </span>

                  <div className="size-212 p-t-2">
                    <span className="mtext-110 cl2">
                      Address
                    </span>

                    <p className="stext-115 cl6 size-213 p-t-18">
                      Al Fayyum, Faiyum Governorate, Egypt
                    </p>
                  </div>
                </div>

                <div className="flex-w w-full p-b-42">
                  <span className="fs-18 cl5 txt-center size-211">
                    <span className="lnr lnr-phone-handset"></span>
                  </span>

                  <div className="size-212 p-t-2">
                    <span className="mtext-110 cl2">
                      Let's Talk
                    </span>

                    <p className="stext-115 cl1 size-213 p-t-18">
                      +20 84 633 4982
                    </p>
                  </div>
                </div>

                <div className="flex-w w-full">
                  <span className="fs-18 cl5 txt-center size-211">
                    <span className="lnr lnr-envelope"></span>
                  </span>

                  <div className="size-212 p-t-2">
                    <span className="mtext-110 cl2">
                      Sale Support
                    </span>

                    <p className="stext-115 cl1 size-213 p-t-18">
                      contact@example.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Map */}
        <div className="map">
          <div className="size-303" style={{ position: 'relative' }}>
            {isMapLoading && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1000,
                background: 'rgba(255, 255, 255, 0.9)',
                padding: '20px',
                borderRadius: '8px',
                textAlign: 'center'
              }}>
                Loading map...
              </div>
            )}
            
            {mapError && (
              <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                zIndex: 1000,
                background: 'rgba(255, 0, 0, 0.1)',
                color: '#d32f2f',
                padding: '20px',
                borderRadius: '8px',
                textAlign: 'center',
                border: '1px solid #d32f2f'
              }}>
                {mapError}
              </div>
            )}
            
            <div 
              id="google_map"
              ref={mapRef}
              data-map-x={MAP_CONFIG.center.lat}
              data-map-y={MAP_CONFIG.center.lng}
              data-pin={MAP_CONFIG.pin}
              data-scrollwheel={MAP_CONFIG.scrollwheel ? "1" : "0"}
              data-draggable={MAP_CONFIG.draggable ? "1" : "0"}
              data-zoom={MAP_CONFIG.zoom}
              style={{ 
                width: '100%', 
                height: '400px',
                opacity: isMapLoading ? 0.5 : 1,
                transition: 'opacity 0.3s ease'
              }}
            />
          </div>
        </div>
        
        <Footer />
      </div>
    </>
  );
};

export default ContactPage;






















































// import React, { useEffect, useRef, useState, useCallback } from 'react';

// import Header from './Header';
// import CartPanel from './CartPanel';
// import Footer from './Footer';

// import iconStore from '../assets/images/icons/pin.png';


// const ContactPage = () => {
//   const mapRef = useRef(null);
//   const mapInstanceRef = useRef(null);
//   const markerRef = useRef(null);
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [mapError, setMapError] = useState(null);
//   const [isMapLoading, setIsMapLoading] = useState(true);

//   // Configuration - move these to environment variables or config
//   const MAP_CONFIG = {
//     center: { lat: 29.326507, lng: 30.836991 }, // Al Fayyum coordinates
//     zoom: 11,
//     apiKey: process.env.REACT_APP_GOOGLE_MAPS_API_KEY || 'AIzaSyB0fsj6BtcaVwtw0uxVqq9LrOoDzcFDkeg'
//   };

//   const initializeMap = useCallback(() => {
//     if (!window.google || !mapRef.current) return;

//     try {
//       const mapOptions = {
//         zoom: MAP_CONFIG.zoom,
//         center: MAP_CONFIG.center,
//         scrollwheel: false,
//         draggable: true,
//         mapTypeControl: true,
//         streetViewControl: true,
//         fullscreenControl: true,
//         zoomControl: true,
//         styles: [
//           // Optional: Add custom map styling here
//           {
//             featureType: 'poi',
//             elementType: 'labels',
//             stylers: [{ visibility: 'off' }]
//           }
//         ]
//       };

//       // Create map instance
//       mapInstanceRef.current = new window.google.maps.Map(mapRef.current, mapOptions);

//       // Create marker
//       markerRef.current = new window.google.maps.Marker({
//         position: MAP_CONFIG.center,
//         map: mapInstanceRef.current,
//         title: 'Our Location',
//         animation: window.google.maps.Animation.DROP,
//         // Use a default marker if custom icon fails
//         icon: {
//           // url: 'https://maps.google.com/mapfiles/ms/micons/orange-dot.png',
//           url: iconStore,
//           scaledSize: new window.google.maps.Size(40, 40),
//           origin: new window.google.maps.Point(0, 0),
//           anchor: new window.google.maps.Point(20, 40)
//         }
//       });

//       // Add info window
//       const infoWindow = new window.google.maps.InfoWindow({
//         content: `
//           <div style="padding: 10px;">
//             <h3 style="margin: 0 0 10px 0;">Our Store</h3>
//             <p style="margin: 0;">Visit us at our location</p>
//           </div>
//         `
//       });

//       // Add click listener to marker
//       markerRef.current.addListener('click', () => {
//         infoWindow.open(mapInstanceRef.current, markerRef.current);
//       });

//       setIsMapLoading(false);
//       setMapError(null);
//     } catch (error) {
//       console.error('Error initializing map:', error);
//       setMapError('Failed to load map. Please try refreshing the page.');
//       setIsMapLoading(false);
//     }
//   }, []);

//   const loadGoogleMapsScript = useCallback(() => {
//     return new Promise((resolve, reject) => {
//       // Check if Google Maps is already loaded
//       if (window.google && window.google.maps) {
//         resolve();
//         return;
//       }

//       // Check if script is already being loaded
//       const existingScript = document.querySelector('script[src*="maps.googleapis.com"]');
//       if (existingScript) {
//         existingScript.addEventListener('load', resolve);
//         existingScript.addEventListener('error', reject);
//         return;
//       }

//       // Create and load script
//       const script = document.createElement('script');
//       script.src = `https://maps.googleapis.com/maps/api/js?key=${MAP_CONFIG.apiKey}&libraries=places`;
//       script.async = true;
//       script.defer = true;
      
//       script.addEventListener('load', resolve);
//       script.addEventListener('error', () => {
//         reject(new Error('Failed to load Google Maps script'));
//       });

//       document.head.appendChild(script);
//     });
//   }, []);

//   useEffect(() => {
//     let isMounted = true;

//     const initMap = async () => {
//       try {
//         setIsMapLoading(true);
//         await loadGoogleMapsScript();
        
//         if (isMounted) {
//           initializeMap();
//         }
//       } catch (error) {
//         console.error('Error loading Google Maps:', error);
//         if (isMounted) {
//           setMapError('Failed to load Google Maps. Please check your internet connection.');
//           setIsMapLoading(false);
//         }
//       }
//     };

//     initMap();

//     // Cleanup function
//     return () => {
//       isMounted = false;
      
//       // Clean up map instance and markers
//       if (markerRef.current) {
//         markerRef.current.setMap(null);
//         markerRef.current = null;
//       }
      
//       if (mapInstanceRef.current) {
//         mapInstanceRef.current = null;
//       }
//     };
//   }, [loadGoogleMapsScript, initializeMap]);

//   const handleSubmit = (e) => {
//     e.preventDefault();
    
//     // Basic validation
//     if (!email || !message) {
//       alert('Please fill in all fields');
//       return;
//     }

//     if (!/\S+@\S+\.\S+/.test(email)) {
//       alert('Please enter a valid email address');
//       return;
//     }

//     // Handle form submission logic here
//     console.log('Form submitted:', { email, message });
    
//     // Reset form after successful submission
//     setEmail('');
//     setMessage('');
    
//     // You could also show a success message here
//     alert('Thank you for your message! We\'ll get back to you soon.');
//   };

//   return (
//     <>
//       <div className="animsition">
//         <Header />
//         <CartPanel />
        
//         {/* Title page */}
//         <section 
//           className="bg-img1 txt-center p-lr-15 p-tb-92" 
//           style={{ backgroundImage: "url('../assets/images/bg-01.jpg')" }}
//         >
//           <h2 className="ltext-105 cl0 txt-center">
//             Contact
//           </h2>
//         </section>

//         {/* Content page */}
//         <section className="bg0 p-t-104 p-b-116">
//           <div className="container">
//             <div className="flex-w flex-tr">
//               <div className="size-210 bor10 p-lr-70 p-t-55 p-b-70 p-lr-15-lg w-full-md">
//                 <form onSubmit={handleSubmit}>
//                   <h4 className="mtext-105 cl2 txt-center p-b-30">
//                     Send Us A Message
//                   </h4>

//                   <div className="bor8 m-b-20 how-pos4-parent">
//                     <input 
//                       className="stext-111 cl2 plh3 size-116 p-l-62 p-r-30" 
//                       type="email" 
//                       name="email" 
//                       placeholder="Your Email Address"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                       required
//                     />
//                     <img 
//                       className="how-pos4 pointer-none" 
//                       src="../assets/images/icons/icon-email.png" 
//                       alt="Email Icon"
//                     />
//                   </div>

//                   <div className="bor8 m-b-30">
//                     <textarea 
//                       className="stext-111 cl2 plh3 size-120 p-lr-28 p-tb-25" 
//                       name="message" 
//                       placeholder="How Can We Help?"
//                       value={message}
//                       onChange={(e) => setMessage(e.target.value)}
//                       required
//                       rows="5"
//                     />
//                   </div>

//                   <button 
//                     type="submit"
//                     className="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
//                   >
//                     Submit
//                   </button>
//                 </form>
//               </div>

//               <div className="size-210 bor10 flex-w flex-col-m p-lr-93 p-tb-30 p-lr-15-lg w-full-md">
//                 <div className="flex-w w-full p-b-42">
//                   <span className="fs-18 cl5 txt-center size-211">
//                     <span className="lnr lnr-map-marker"></span>
//                   </span>

//                   <div className="size-212 p-t-2">
//                     <span className="mtext-110 cl2">
//                       Address
//                     </span>

//                     <p className="stext-115 cl6 size-213 p-t-18">
//                       Al Fayyum, Faiyum Governorate, Egypt
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex-w w-full p-b-42">
//                   <span className="fs-18 cl5 txt-center size-211">
//                     <span className="lnr lnr-phone-handset"></span>
//                   </span>

//                   <div className="size-212 p-t-2">
//                     <span className="mtext-110 cl2">
//                       Let's Talk
//                     </span>

//                     <p className="stext-115 cl1 size-213 p-t-18">
//                       +20 84 633 4982
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex-w w-full">
//                   <span className="fs-18 cl5 txt-center size-211">
//                     <span className="lnr lnr-envelope"></span>
//                   </span>

//                   <div className="size-212 p-t-2">
//                     <span className="mtext-110 cl2">
//                       Sale Support
//                     </span>

//                     <p className="stext-115 cl1 size-213 p-t-18">
//                       contact@example.com
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Map */}
//         <div className="map">
//           <div className="size-303" style={{ position: 'relative' }}>
//             {isMapLoading && (
//               <div style={{
//                 position: 'absolute',
//                 top: '50%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 zIndex: 1000,
//                 background: 'rgba(255, 255, 255, 0.9)',
//                 padding: '20px',
//                 borderRadius: '8px',
//                 textAlign: 'center'
//               }}>
//                 Loading map...
//               </div>
//             )}
            
//             {mapError && (
//               <div style={{
//                 position: 'absolute',
//                 top: '50%',
//                 left: '50%',
//                 transform: 'translate(-50%, -50%)',
//                 zIndex: 1000,
//                 background: 'rgba(255, 0, 0, 0.1)',
//                 color: '#d32f2f',
//                 padding: '20px',
//                 borderRadius: '8px',
//                 textAlign: 'center',
//                 border: '1px solid #d32f2f'
//               }}>
//                 {mapError}
//               </div>
//             )}
            
//             <div 
//               ref={mapRef}
//               style={{ 
//                 width: '100%', 
//                 height: '400px',
//                 opacity: isMapLoading ? 0.5 : 1,
//                 transition: 'opacity 0.3s ease'
//               }}
//             />
//           </div>
//         </div>
        
//         <Footer />
//       </div>
//     </>
//   );
// };

// export default ContactPage;









/////////////////////////////////////code//////////////////////////////////////////////


















// import React, { useEffect, useRef, useState } from 'react';


// import Header from './Header';
// import CartPanel from './CartPanel';
// import Footer from './Footer';


// const ContactPage = () => {
//   const mapRef = useRef(null);
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');

//   useEffect(() => {
//     // Initialize Google Maps
//     const initMap = () => {
//       if (window.google && mapRef.current) {
//         const mapOptions = {
//           zoom: 11,
//           center: { lat: 29.326507, lng: 30.836991 },
//           // center: { lat: 40.691446, lng: -73.886787 },
//           scrollwheel: false,
//           draggable: true
//         };
        
//         const map = new window.google.maps.Map(mapRef.current, mapOptions);
        
//         new window.google.maps.Marker({
//           position: { lat: 29.326507, lng: 30.836991 },
//           map: map,
//           icon: '../assets/images/icons/pin.png'
//         });
//       }
//     };

//     // Load Google Maps API if not already loaded
//     if (!window.google) {
//       const script = document.createElement('script');
//       script.src = 'https://maps.googleapis.com/maps/api/js?key=AIzaSyAKFWBqlKAGCeS1rMVoaNlwyayu0e0YRes';
//       script.async = true;
//       script.defer = true;
//       script.onload = initMap;
//       document.head.appendChild(script);
//     } else {
//       initMap();
//     }

//   }, []);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     // Handle form submission logic here
//     console.log('Form submitted:', { email, message });
//   };

//   return (
//     <>
//       {/* External CSS links would be imported in the main app or index.html */}
//       <div className="animsition">
//         <Header />
//         <CartPanel />
//         {/* Title page */}
//         <section 
//           className="bg-img1 txt-center p-lr-15 p-tb-92" 
//           style={{ backgroundImage: "url('../assets/images/bg-01.jpg')" }}
//         >
//           <h2 className="ltext-105 cl0 txt-center">
//             Contact
//           </h2>
//         </section>

//         {/* Content page */}
//         <section className="bg0 p-t-104 p-b-116">
//           <div className="container">
//             <div className="flex-w flex-tr">
//               <div className="size-210 bor10 p-lr-70 p-t-55 p-b-70 p-lr-15-lg w-full-md">
//                 <div>
//                   <h4 className="mtext-105 cl2 txt-center p-b-30">
//                     Send Us A Message
//                   </h4>

//                   <div className="bor8 m-b-20 how-pos4-parent">
//                     <input 
//                       className="stext-111 cl2 plh3 size-116 p-l-62 p-r-30" 
//                       type="text" 
//                       name="email" 
//                       placeholder="Your Email Address"
//                       value={email}
//                       onChange={(e) => setEmail(e.target.value)}
//                     />
//                     <img 
//                       className="how-pos4 pointer-none" 
//                       src="../assets/images/icons/icon-email.png" 
//                       alt="ICON"
//                     />
//                   </div>

//                   <div className="bor8 m-b-30">
//                     <textarea 
//                       className="stext-111 cl2 plh3 size-120 p-lr-28 p-tb-25" 
//                       name="msg" 
//                       placeholder="How Can We Help?"
//                       value={message}
//                       onChange={(e) => setMessage(e.target.value)}
//                     />
//                   </div>

//                   <button 
//                     className="flex-c-m stext-101 cl0 size-121 bg3 bor1 hov-btn3 p-lr-15 trans-04 pointer"
//                     onClick={handleSubmit}
//                   >
//                     Submit
//                   </button>
//                 </div>
//               </div>

//               <div className="size-210 bor10 flex-w flex-col-m p-lr-93 p-tb-30 p-lr-15-lg w-full-md">
//                 <div className="flex-w w-full p-b-42">
//                   <span className="fs-18 cl5 txt-center size-211">
//                     <span className="lnr lnr-map-marker"></span>
//                   </span>

//                   <div className="size-212 p-t-2">
//                     <span className="mtext-110 cl2">
//                       Address
//                     </span>

//                     <p className="stext-115 cl6 size-213 p-t-18">
//                       Coza Store Center 8th floor, 379 Hudson St, New York, NY 10018 US
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex-w w-full p-b-42">
//                   <span className="fs-18 cl5 txt-center size-211">
//                     <span className="lnr lnr-phone-handset"></span>
//                   </span>

//                   <div className="size-212 p-t-2">
//                     <span className="mtext-110 cl2">
//                       Lets Talk
//                     </span>

//                     <p className="stext-115 cl1 size-213 p-t-18">
//                       +1 800 1236879
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex-w w-full">
//                   <span className="fs-18 cl5 txt-center size-211">
//                     <span className="lnr lnr-envelope"></span>
//                   </span>

//                   <div className="size-212 p-t-2">
//                     <span className="mtext-110 cl2">
//                       Sale Support
//                     </span>

//                     <p className="stext-115 cl1 size-213 p-t-18">
//                       contact@example.com
//                     </p>
//                   </div>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </section>

//         {/* Map */}
//         <div className="map">
//           <div 
//             className="size-303" 
//             ref={mapRef}
//             data-map-x="29.326507" 
//             data-map-y="30.836991" 
//             data-pin="../assets/images/icons/pin.png" 
//             data-scrollwheel="0" 
//             data-draggable="1" 
//             data-zoom="11"
//           />
//         </div>
//         <Footer />
//       </div>
//     </>
//   );
// };

// export default ContactPage;


