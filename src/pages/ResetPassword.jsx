import React, { useState, useEffect } from 'react';
import { authAPI } from '../services/api';
import { Mail, Phone, KeyRound, RefreshCw } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ForgotPasswordPage() {
  const navigate = useNavigate();
  const [verificationType, setVerificationType] = useState('email'); // 'email' or 'phone'
  const [otpCode, setOtpCode] = useState('');
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const [timer, setTimer] = useState(60); // 60 seconds countdown
  const [canResend, setCanResend] = useState(false);

  // Load stored contact details from previous step
  const storedType = sessionStorage.getItem('resetContactType') || 'email';
  const storedContact = sessionStorage.getItem('resetContact') || '';
  const [contactInfo, setContactInfo] = useState({
    email: storedType === 'email' ? storedContact : '',
    phone: storedType === 'phone' ? storedContact : ''
  });

  // Timer countdown effect
  useEffect(() => {
    let interval = null;
    if (timer > 0 && !canResend) {
      interval = setInterval(() => {
        setTimer(timer => timer - 1);
      }, 1000);
    } else if (timer === 0) {
      setCanResend(true);
    }
    
    return () => clearInterval(interval);
  }, [timer, canResend]);

  const handleInputChange = (e) => {
    const { value } = e.target;
    // Only allow numeric input and limit to 6 digits
    const numericValue = value.replace(/\D/g, '').slice(0, 6);
    setOtpCode(numericValue);
    
    // Clear error when user starts typing
    if (errors.otp) {
      setErrors(prev => ({
        ...prev,
        otp: ''
      }));
    }
  };

  const handleVerificationTypeChange = (type) => {
    setVerificationType(type);
    setOtpCode('');
    setErrors({});
    // Reset timer when switching types
    setTimer(60);
    setCanResend(false);
  };

  const validateOtp = () => {
    const newErrors = {};
    
    if (!otpCode.trim()) {
      newErrors.otp = 'OTP code is required';
    } else if (otpCode.length !== 6) {
      newErrors.otp = 'OTP code must be 6 digits';
    } else if (!/^\d{6}$/.test(otpCode)) {
      newErrors.otp = 'OTP code must contain only numbers';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validateOtp();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);

    try {
      if (verificationType === 'email') {
        await authAPI.verifyEmailOtp({ email: contactInfo.email, otp: otpCode });
      } else {
        await authAPI.verifyPhoneOtp({ phone: contactInfo.phone, otp: otpCode });
      }
      // Persist otp and contact for next step
      sessionStorage.setItem('resetOtp', otpCode);
      navigate('/reset-new-password');
    } catch (error) {
      const msg = error.response?.data?.message || 'Invalid or expired OTP';
      setErrors({ otp: msg });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResendOtp = async () => {
    setIsResending(true);
    setCanResend(false);
    setTimer(60);
    setOtpCode('');
    setErrors({});

    try {
      if (verificationType === 'email') {
        await authAPI.generateEmailOtp({ email: contactInfo.email });
      } else {
        await authAPI.generatePhoneOtp({ phone: contactInfo.phone });
      }
      alert(`A new code has been sent to your ${verificationType}.`);
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to resend code';
      alert(msg);
    } finally {
      setIsResending(false);
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const maskContact = (contact, type) => {
    if (!contact) return '';

    if (type === 'email') {
      const [local, domain] = contact.split('@');
      if (!local || !domain) return contact;
      
      // Calculate safe mask length
      const maskLength = Math.max(0, Math.min(local.length - 4, local.length - 4));
      const prefix = local.substring(0, 2);
      const suffix = local.substring(Math.max(0, local.length - 2));
      
      const maskedLocal = prefix + '*'.repeat(maskLength) + suffix;
      return `${maskedLocal}@${domain}`;
    } else {
      // Calculate safe mask length
      const maskLength = Math.max(0, Math.min(contact.length - 6, contact.length - 6));
      const prefix = contact.substring(0, 3);
      const suffix = contact.substring(Math.max(0, contact.length - 3));
      
      return prefix + '*'.repeat(maskLength) + suffix;
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #fef3c7 0%, #ffffff 50%, #f3e8ff 100%)',
      padding: '2rem 1rem',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif'
    },
    wrapper: {
      maxWidth: '28rem',
      margin: '0 auto'
    },
    backButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      color: '#6b7280',
      fontSize: '0.875rem',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      marginBottom: '2rem',
      padding: '0.5rem 0',
      transition: 'color 0.2s'
    },
    header: {
      textAlign: 'center',
      marginBottom: '2rem'
    },
    iconContainer: {
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      width: '4rem',
      height: '4rem',
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
      borderRadius: '50%',
      marginBottom: '1rem',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
    },
    title: {
      fontSize: '1.875rem',
      fontWeight: '700',
      color: '#111827',
      marginBottom: '0.5rem',
      margin: 0
    },
    subtitle: {
      color: '#6b7280',
      margin: 0,
      marginBottom: '1rem',
      lineHeight: '1.5'
    },
    statusMessage: {
      fontSize: '0.875rem',
      color: '#d97706',
      backgroundColor: '#fef3c7',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      border: '1px solid #fde68a',
      marginBottom: '1rem',
      textAlign: 'center'
    },
    formCard: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
      padding: '2rem',
      border: '1px solid #f3f4f6'
    },
    toggleContainer: {
      display: 'flex',
      marginBottom: '2rem',
      backgroundColor: '#f3f4f6',
      borderRadius: '0.5rem',
      padding: '0.25rem'
    },
    toggleButton: {
      flex: 1,
      padding: '0.75rem 1rem',
      borderRadius: '0.375rem',
      border: 'none',
      fontSize: '0.875rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '0.5rem'
    },
    toggleButtonActive: {
      backgroundColor: 'white',
      color: '#d97706',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)'
    },
    toggleButtonInactive: {
      backgroundColor: 'transparent',
      color: '#6b7280'
    },
    contactInfo: {
      backgroundColor: '#fef3c7',
      padding: '0.75rem',
      borderRadius: '0.5rem',
      marginBottom: '1.5rem',
      border: '1px solid #fde68a'
    },
    contactLabel: {
      fontSize: '0.75rem',
      fontWeight: '500',
      color: '#92400e',
      textTransform: 'uppercase',
      letterSpacing: '0.05em',
      marginBottom: '0.25rem'
    },
    contactValue: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: '#78350f'
    },
    fieldGroup: {
      marginBottom: '1.5rem'
    },
    label: {
      display: 'block',
      fontSize: '0.875rem',
      fontWeight: '500',
      color: '#374151',
      marginBottom: '0.5rem'
    },
    otpInput: {
      width: '100%',
      padding: '1rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      fontSize: '1.5rem',
      textAlign: 'center',
      letterSpacing: '0.5rem',
      transition: 'all 0.2s',
      boxSizing: 'border-box',
      outline: 'none',
      fontWeight: '600'
    },
    otpInputError: {
      borderColor: '#ef4444',
      backgroundColor: '#fef2f2'
    },
    error: {
      marginTop: '0.25rem',
      fontSize: '0.875rem',
      color: '#ef4444'
    },
    timerContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      marginBottom: '1.5rem',
      padding: '0.75rem',
      backgroundColor: '#f9fafb',
      borderRadius: '0.5rem',
      border: '1px solid #e5e7eb'
    },
    timerText: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    timerCount: {
      fontSize: '0.875rem',
      fontWeight: '600',
      color: canResend ? '#059669' : '#ef4444'
    },
    resendButton: {
      padding: '0.5rem 1rem',
      borderRadius: '0.375rem',
      fontSize: '0.875rem',
      fontWeight: '500',
      border: '1px solid #d1d5db',
      cursor: 'pointer',
      transition: 'all 0.2s',
      display: 'flex',
      alignItems: 'center',
      gap: '0.5rem',
      backgroundColor: 'white',
      color: '#374151'
    },
    resendButtonDisabled: {
      backgroundColor: '#f3f4f6',
      color: '#9ca3af',
      cursor: 'not-allowed'
    },
    submitButton: {
      width: '100%',
      padding: '0.75rem 1rem',
      borderRadius: '0.5rem',
      fontWeight: '600',
      color: 'white',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1rem',
      transition: 'all 0.2s',
      background: 'linear-gradient(135deg, #f59e0b, #d97706)',
      marginBottom: '1.5rem'
    },
    submitButtonDisabled: {
      backgroundColor: '#9ca3af',
      cursor: 'not-allowed',
      transform: 'none'
    },
    loadingContainer: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    },
    spinner: {
      width: '1.25rem',
      height: '1.25rem',
      border: '2px solid transparent',
      borderTop: '2px solid white',
      borderRadius: '50%',
      animation: 'spin 1s linear infinite',
      marginRight: '0.5rem'
    },
    footer: {
      marginTop: '1.5rem',
      textAlign: 'center'
    },
    footerText: {
      fontSize: '0.875rem',
      color: '#6b7280'
    },
    linkButton: {
      color: '#d97706',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'underline',
      transition: 'color 0.2s'
    }
  };

  return (
    <div style={styles.container}>
      <style>
        {`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
          
          .otp-input:focus {
            border-color: #f59e0b !important;
            box-shadow: 0 0 0 3px rgba(245, 158, 11, 0.1) !important;
          }
          
          .submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #d97706, #b45309) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
          }
          
          .resend-btn:hover:not(:disabled) {
            border-color: #d97706 !important;
            color: #d97706 !important;
            transform: translateY(-1px) !important;
          }
          
          .link-btn:hover {
            color: #b45309 !important;
          }
          
          .toggle-btn:hover {
            background-color: rgba(245, 158, 11, 0.05) !important;
          }
          
          .back-btn:hover {
            color: #d97706 !important;
          }
        `}
      </style>
      
      <div style={styles.wrapper}>
        {/* Back Button */}
        {/* <button style={styles.backButton} className="back-btn">
          <ArrowLeft style={{ width: '1rem', height: '1rem' }} />
          Back to Login
        </button> */}

        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <KeyRound style={{ width: '2rem', height: '2rem', color: 'white' }} />
          </div>
          <h1 style={styles.title}>Reset Password</h1>
          <p style={styles.subtitle}>
            We've sent a verification code to reset your password.<br />
            Choose your preferred method and enter the 6-digit code.
          </p>
          <div style={styles.statusMessage}>
            Password reset code has been sent via email and phone
          </div>
        </div>

        {/* Password Reset Form */}
        <div style={styles.formCard}>
          <div>
            {/* Verification Type Toggle */}
            <div style={styles.toggleContainer}>
              <button
                type="button"
                onClick={() => handleVerificationTypeChange('email')}
                className="toggle-btn"
                style={{
                  ...styles.toggleButton,
                  ...(verificationType === 'email' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                }}
              >
                <Mail style={{ width: '1rem', height: '1rem' }} />
                Email
              </button>
              <button
                type="button"
                onClick={() => handleVerificationTypeChange('phone')}
                className="toggle-btn"
                style={{
                  ...styles.toggleButton,
                  ...(verificationType === 'phone' ? styles.toggleButtonActive : styles.toggleButtonInactive)
                }}
              >
                <Phone style={{ width: '1rem', height: '1rem' }} />
                Phone
              </button>
            </div>

            {/* Contact Information Display */}
            <div style={styles.contactInfo}>
              <div style={styles.contactLabel}>
                Code sent to your {verificationType}
              </div>
              <div style={styles.contactValue}>
                {maskContact(contactInfo[verificationType], verificationType)}
              </div>
            </div>

            {/* OTP Input Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>
                Enter Verification Code
              </label>
              <input
                type="text"
                value={otpCode}
                onChange={handleInputChange}
                className="otp-input"
                style={{
                  ...styles.otpInput,
                  ...(errors.otp ? styles.otpInputError : {})
                }}
                placeholder="000000"
                maxLength="6"
              />
              {errors.otp && (
                <p style={styles.error}>{errors.otp}</p>
              )}
            </div>

            {/* Timer and Resend */}
            <div style={styles.timerContainer}>
              <div>
                <span style={styles.timerText}>
                  {canResend ? 'You can now resend code' : 'Resend code in: '}
                </span>
                {!canResend && (
                  <span style={styles.timerCount}>
                    {formatTime(timer)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={handleResendOtp}
                disabled={!canResend || isResending}
                className="resend-btn"
                style={{
                  ...styles.resendButton,
                  ...(!canResend || isResending ? styles.resendButtonDisabled : {})
                }}
              >
                {isResending ? (
                  <>
                    <div style={styles.spinner}></div>
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw style={{ width: '1rem', height: '1rem' }} />
                    Resend Code
                  </>
                )}
              </button>
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting || otpCode.length !== 6}
              className="submit-btn"
              style={{
                ...styles.submitButton,
                ...(isSubmitting || otpCode.length !== 6 ? styles.submitButtonDisabled : {})
              }}
            >
              {isSubmitting ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Verifying...
                </div>
              ) : (
                'Verify & Continue'
              )}
            </button>
          </div>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Having trouble?{' '}
              <button 
                type="button"
                className="link-btn"
                style={styles.linkButton}
                onClick={() => navigate('/help-faq')}
              >
                Contact Support
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}