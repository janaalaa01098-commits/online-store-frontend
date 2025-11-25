// import React, { useState, useEffect } from 'react';
// import { CheckCircle, Sparkles, ArrowRight, Skip, Heart, Music, Camera, BookOpen, Gamepad2, Plane, Coffee, Dumbbell, Palette, Code, ShoppingBag, Film, Headphones, MapPin, Star } from 'lucide-react';

// export default function WelcomeFlow() {
//   const [currentStep, setCurrentStep] = useState('welcome'); // 'welcome', 'interests', 'home'
//   const [selectedInterests, setSelectedInterests] = useState([]);
//   const [animationPhase, setAnimationPhase] = useState('enter');

//   // Auto-transition from welcome to interests after animation
//   useEffect(() => {
//     if (currentStep === 'welcome') {
//       const timer = setTimeout(() => {
//         setAnimationPhase('exit');
//         setTimeout(() => {
//           setCurrentStep('interests');
//           setAnimationPhase('enter');
//         }, 500);
//       }, 4000);
//       return () => clearTimeout(timer);
//     }
//   }, [currentStep]);

//   const interests = [
//     { id: 'music', label: 'Music', icon: Music, color: '#ff6b6b' },
//     { id: 'photography', label: 'Photography', icon: Camera, color: '#4ecdc4' },
//     { id: 'reading', label: 'Reading', icon: BookOpen, color: '#45b7d1' },
//     { id: 'gaming', label: 'Gaming', icon: Gamepad2, color: '#f9ca24' },
//     { id: 'travel', label: 'Travel', icon: Plane, color: '#6c5ce7' },
//     { id: 'coffee', label: 'Coffee', icon: Coffee, color: '#a0855b' },
//     { id: 'fitness', label: 'Fitness', icon: Dumbbell, color: '#26de81' },
//     { id: 'art', label: 'Art & Design', icon: Palette, color: '#fd79a8' },
//     { id: 'coding', label: 'Programming', icon: Code, color: '#00b894' },
//     { id: 'shopping', label: 'Shopping', icon: ShoppingBag, color: '#e17055' },
//     { id: 'movies', label: 'Movies', icon: Film, color: '#81ecec' },
//     { id: 'podcasts', label: 'Podcasts', icon: Headphones, color: '#fab1a0' },
//     { id: 'food', label: 'Food & Cooking', icon: MapPin, color: '#00cec9' },
//     { id: 'lifestyle', label: 'Lifestyle', icon: Star, color: '#fdcb6e' }
//   ];

//   const handleInterestToggle = (interestId) => {
//     setSelectedInterests(prev => 
//       prev.includes(interestId) 
//         ? prev.filter(id => id !== interestId)
//         : [...prev, interestId]
//     );
//   };

//   const handleContinue = () => {
//     setAnimationPhase('exit');
//     setTimeout(() => {
//       setCurrentStep('home');
//       console.log('Selected interests:', selectedInterests);
//       alert('Welcome to your personalized experience!');
//     }, 500);
//   };

//   const handleSkip = () => {
//     setAnimationPhase('exit');
//     setTimeout(() => {
//       setCurrentStep('home');
//       console.log('User skipped interests selection');
//       alert('Welcome! You can always update your interests later.');
//     }, 500);
//   };

//   const styles = {
//     container: {
//       minHeight: '100vh',
//       background: 'linear-gradient(135deg, #667eea 0%, #764ba2 50%, #f093fb 100%)',
//       position: 'relative',
//       overflow: 'hidden'
//     },
//     welcomeWrapper: {
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'center',
//       minHeight: '100vh',
//       padding: '2rem',
//       position: 'relative'
//     },
//     welcomeCard: {
//       backgroundColor: 'white',
//       borderRadius: '2rem',
//       padding: '3rem 2rem',
//       textAlign: 'center',
//       maxWidth: '28rem',
//       width: '100%',
//       boxShadow: '0 50px 100px rgba(0, 0, 0, 0.2)',
//       border: '1px solid rgba(255, 255, 255, 0.2)',
//       backdropFilter: 'blur(10px)',
//       transform: animationPhase === 'enter' ? 'scale(1) translateY(0)' : 'scale(0.9) translateY(-20px)',
//       opacity: animationPhase === 'enter' ? 1 : 0,
//       transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
//     },
//     successIcon: {
//       width: '5rem',
//       height: '5rem',
//       color: '#10b981',
//       margin: '0 auto 2rem',
//       animation: 'successPulse 2s ease-in-out infinite'
//     },
//     welcomeTitle: {
//       fontSize: '2.5rem',
//       fontWeight: '800',
//       color: '#111827',
//       marginBottom: '1rem',
//       background: 'linear-gradient(135deg, #667eea, #764ba2)',
//       WebkitBackgroundClip: 'text',
//       WebkitTextFillColor: 'transparent',
//       backgroundClip: 'text'
//     },
//     welcomeSubtitle: {
//       fontSize: '1.125rem',
//       color: '#6b7280',
//       marginBottom: '2rem',
//       lineHeight: '1.6'
//     },
//     sparkles: {
//       position: 'absolute',
//       animation: 'sparkle 3s ease-in-out infinite'
//     },
//     interestsWrapper: {
//       minHeight: '100vh',
//       padding: '2rem 1rem',
//       display: 'flex',
//       flexDirection: 'column',
//       fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
//       transform: animationPhase === 'enter' ? 'translateY(0)' : 'translateY(20px)',
//       opacity: animationPhase === 'enter' ? 1 : 0,
//       transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)'
//     },
//     interestsContainer: {
//       maxWidth: '48rem',
//       margin: '0 auto',
//       width: '100%'
//     },
//     interestsHeader: {
//       textAlign: 'center',
//       marginBottom: '3rem'
//     },
//     interestsTitle: {
//       fontSize: '2.5rem',
//       fontWeight: '800',
//       color: 'white',
//       marginBottom: '1rem',
//       textShadow: '0 4px 20px rgba(0, 0, 0, 0.3)'
//     },
//     interestsSubtitle: {
//       fontSize: '1.125rem',
//       color: 'rgba(255, 255, 255, 0.8)',
//       lineHeight: '1.6',
//       marginBottom: '0.5rem'
//     },
//     interestsOptional: {
//       fontSize: '0.875rem',
//       color: 'rgba(255, 255, 255, 0.6)',
//       fontStyle: 'italic'
//     },
//     interestsGrid: {
//       display: 'grid',
//       gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))',
//       gap: '1rem',
//       marginBottom: '3rem'
//     },
//     interestCard: {
//       backgroundColor: 'white',
//       borderRadius: '1rem',
//       padding: '1.5rem 1rem',
//       textAlign: 'center',
//       cursor: 'pointer',
//       transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
//       border: '2px solid transparent',
//       position: 'relative',
//       overflow: 'hidden'
//     },
//     interestCardSelected: {
//       transform: 'translateY(-8px) scale(1.05)',
//       boxShadow: '0 20px 40px rgba(0, 0, 0, 0.3)',
//       borderColor: 'white'
//     },
//     interestIcon: {
//       width: '2.5rem',
//       height: '2.5rem',
//       margin: '0 auto 0.75rem',
//       transition: 'all 0.3s ease'
//     },
//     interestLabel: {
//       fontSize: '0.875rem',
//       fontWeight: '600',
//       color: '#374151',
//       transition: 'color 0.3s ease'
//     },
//     interestLabelSelected: {
//       color: 'white'
//     },
//     actionButtons: {
//       display: 'flex',
//       gap: '1rem',
//       justifyContent: 'center',
//       flexWrap: 'wrap'
//     },
//     skipButton: {
//       padding: '0.875rem 2rem',
//       borderRadius: '50px',
//       fontSize: '1rem',
//       fontWeight: '600',
//       border: '2px solid rgba(255, 255, 255, 0.3)',
//       backgroundColor: 'transparent',
//       color: 'white',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '0.5rem'
//     },
//     continueButton: {
//       padding: '0.875rem 2rem',
//       borderRadius: '50px',
//       fontSize: '1rem',
//       fontWeight: '600',
//       border: 'none',
//       background: 'linear-gradient(135deg, #667eea, #764ba2)',
//       color: 'white',
//       cursor: 'pointer',
//       transition: 'all 0.3s ease',
//       display: 'flex',
//       alignItems: 'center',
//       gap: '0.5rem',
//       boxShadow: '0 10px 30px rgba(102, 126, 234, 0.4)'
//     },
//     continueButtonDisabled: {
//       background: 'rgba(255, 255, 255, 0.2)',
//       cursor: 'not-allowed',
//       boxShadow: 'none'
//     },
//     backgroundElements: {
//       position: 'absolute',
//       top: 0,
//       left: 0,
//       right: 0,
//       bottom: 0,
//       pointerEvents: 'none',
//       overflow: 'hidden'
//     },
//     floatingElement: {
//       position: 'absolute',
//       borderRadius: '50%',
//       background: 'rgba(255, 255, 255, 0.1)',
//       animation: 'float 6s ease-in-out infinite'
//     }
//   };

//   if (currentStep === 'welcome') {
//     return (
//       <div style={styles.container}>
//         <style>
//           {`
//             @keyframes successPulse {
//               0%, 100% { transform: scale(1); }
//               50% { transform: scale(1.1); }
//             }
            
//             @keyframes sparkle {
//               0%, 100% { opacity: 0; transform: rotate(0deg) scale(0); }
//               50% { opacity: 1; transform: rotate(180deg) scale(1); }
//             }
            
//             @keyframes float {
//               0%, 100% { transform: translateY(0px) rotate(0deg); }
//               33% { transform: translateY(-20px) rotate(120deg); }
//               66% { transform: translateY(10px) rotate(240deg); }
//             }
//           `}
//         </style>
        
//         <div style={styles.backgroundElements}>
//           <div style={{...styles.floatingElement, width: '100px', height: '100px', top: '10%', left: '10%', animationDelay: '0s'}}></div>
//           <div style={{...styles.floatingElement, width: '60px', height: '60px', top: '20%', right: '15%', animationDelay: '1s'}}></div>
//           <div style={{...styles.floatingElement, width: '80px', height: '80px', bottom: '20%', left: '20%', animationDelay: '2s'}}></div>
//           <div style={{...styles.floatingElement, width: '120px', height: '120px', bottom: '10%', right: '10%', animationDelay: '3s'}}></div>
//         </div>
        
//         <div style={styles.welcomeWrapper}>
//           <div style={styles.welcomeCard}>
//             <Sparkles style={{...styles.sparkles, top: '1rem', right: '1rem', color: '#fbbf24'}} />
//             <Sparkles style={{...styles.sparkles, bottom: '1rem', left: '1rem', color: '#f472b6', animationDelay: '1s'}} />
//             <Sparkles style={{...styles.sparkles, top: '1rem', left: '1rem', color: '#34d399', animationDelay: '2s'}} />
            
//             <CheckCircle style={styles.successIcon} />
            
//             <h1 style={styles.welcomeTitle}>Welcome Aboard!</h1>
//             <p style={styles.welcomeSubtitle}>
//               🎉 Your account has been successfully verified! 
//               <br />
//               Get ready for an amazing personalized experience.
//             </p>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   if (currentStep === 'interests') {
//     return (
//       <div style={styles.container}>
//         <style>
//           {`
//             @keyframes float {
//               0%, 100% { transform: translateY(0px) rotate(0deg); }
//               33% { transform: translateY(-20px) rotate(120deg); }
//               66% { transform: translateY(10px) rotate(240deg); }
//             }
            
//             .interest-card:hover {
//               transform: translateY(-4px) scale(1.02) !important;
//               box-shadow: 0 15px 35px rgba(0, 0, 0, 0.2) !important;
//             }
            
//             .skip-btn:hover {
//               background-color: rgba(255, 255, 255, 0.1) !important;
//               border-color: rgba(255, 255, 255, 0.6) !important;
//               transform: translateY(-2px) !important;
//             }
            
//             .continue-btn:hover:not(:disabled) {
//               background: linear-gradient(135deg, #5a67d8, #6b46c1) !important;
//               transform: translateY(-2px) !important;
//               box-shadow: 0 15px 40px rgba(102, 126, 234, 0.6) !important;
//             }
//           `}
//         </style>
        
//         <div style={styles.backgroundElements}>
//           <div style={{...styles.floatingElement, width: '100px', height: '100px', top: '10%', left: '10%', animationDelay: '0s'}}></div>
//           <div style={{...styles.floatingElement, width: '60px', height: '60px', top: '20%', right: '15%', animationDelay: '1s'}}></div>
//           <div style={{...styles.floatingElement, width: '80px', height: '80px', bottom: '20%', left: '20%', animationDelay: '2s'}}></div>
//           <div style={{...styles.floatingElement, width: '120px', height: '120px', bottom: '10%', right: '10%', animationDelay: '3s'}}></div>
//         </div>
        
//         <div style={styles.interestsWrapper}>
//           <div style={styles.interestsContainer}>
//             <div style={styles.interestsHeader}>
//               <h1 style={styles.interestsTitle}>What interests you?</h1>
//               <p style={styles.interestsSubtitle}>
//                 Help us personalize your experience by selecting your interests
//               </p>
//               <p style={styles.interestsOptional}>
//                 This step is optional - you can always update these later
//               </p>
//             </div>
            
//             <div style={styles.interestsGrid}>
//               {interests.map((interest, index) => {
//                 const isSelected = selectedInterests.includes(interest.id);
//                 const IconComponent = interest.icon;
                
//                 return (
//                   <div
//                     key={interest.id}
//                     className="interest-card"
//                     onClick={() => handleInterestToggle(interest.id)}
//                     style={{
//                       ...styles.interestCard,
//                       ...(isSelected ? styles.interestCardSelected : {}),
//                       backgroundColor: isSelected ? interest.color : 'white',
//                       animationDelay: `${index * 0.1}s`
//                     }}
//                   >
//                     <IconComponent 
//                       style={{
//                         ...styles.interestIcon,
//                         color: isSelected ? 'white' : interest.color
//                       }} 
//                     />
//                     <div style={{
//                       ...styles.interestLabel,
//                       ...(isSelected ? styles.interestLabelSelected : {})
//                     }}>
//                       {interest.label}
//                     </div>
//                   </div>
//                 );
//               })}
//             </div>
            
//             <div style={styles.actionButtons}>
//               <button
//                 onClick={handleSkip}
//                 className="skip-btn"
//                 style={styles.skipButton}
//               >
//                 <Skip style={{ width: '1.25rem', height: '1.25rem' }} />
//                 Skip for now
//               </button>
              
//               <button
//                 onClick={handleContinue}
//                 disabled={selectedInterests.length === 0}
//                 className="continue-btn"
//                 style={{
//                   ...styles.continueButton,
//                   ...(selectedInterests.length === 0 ? styles.continueButtonDisabled : {})
//                 }}
//               >
//                 Continue ({selectedInterests.length})
//                 <ArrowRight style={{ width: '1.25rem', height: '1.25rem' }} />
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div style={styles.container}>
//       <div style={styles.welcomeWrapper}>
//         <div style={styles.welcomeCard}>
//           <Heart style={{...styles.successIcon, color: '#ec4899'}} />
//           <h1 style={styles.welcomeTitle}>You're all set!</h1>
//           <p style={styles.welcomeSubtitle}>
//             Welcome to your personalized experience. 
//             <br />
//             Enjoy exploring!
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// }