import React, { useState } from 'react';
import { authAPI } from '../services/api';
import { Eye, EyeOff, Lock, KeyRound } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function ResetPasswordPage() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: ''
  });
  
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }
    
    return newErrors;
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }
    
    setIsSubmitting(true);

    const contactType = sessionStorage.getItem('resetContactType') || 'email';
    const contact = sessionStorage.getItem('resetContact');
    const otp = sessionStorage.getItem('resetOtp');

    try {
      const payload = {
        [contactType === 'email' ? 'email' : 'phone']: contact,
        otp,
        new_password: formData.password
      };
      if (contactType === 'email') {
        await authAPI.resetPasswordWithEmail(payload);
      } else {
        await authAPI.resetPasswordWithPhone(payload);
      }
      alert('Password reset successful!');
      // Clear session storage
      sessionStorage.removeItem('resetContactType');
      sessionStorage.removeItem('resetContact');
      sessionStorage.removeItem('resetOtp');
      navigate('/login');
    } catch (error) {
      const msg = error.response?.data?.message || 'Failed to reset password';
      alert(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const styles = {
    container: {
      minHeight: '100vh',
      background: 'linear-gradient(135deg, #f0f9ff 0%, #ffffff 50%, #faf5ff 100%)',
      padding: '2rem 1rem',
      fontFamily: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif'
    },
    wrapper: {
      maxWidth: '28rem',
      margin: '0 auto'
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
      background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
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
      margin: 0
    },
    formCard: {
      backgroundColor: 'white',
      borderRadius: '1rem',
      boxShadow: '0 25px 50px rgba(0, 0, 0, 0.1)',
      padding: '2rem',
      border: '1px solid #f3f4f6'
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
    inputContainer: {
      position: 'relative'
    },
    icon: {
      position: 'absolute',
      left: '0.75rem',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#9ca3af',
      width: '1.25rem',
      height: '1.25rem'
    },
    input: {
      width: '100%',
      paddingLeft: '2.5rem',
      paddingRight: '1rem',
      paddingTop: '0.75rem',
      paddingBottom: '0.75rem',
      border: '1px solid #d1d5db',
      borderRadius: '0.5rem',
      fontSize: '1rem',
      transition: 'all 0.2s',
      boxSizing: 'border-box',
      outline: 'none'
    },
    inputWithIcon: {
      paddingRight: '3rem'
    },
    inputError: {
      borderColor: '#ef4444',
      backgroundColor: '#fef2f2'
    },
    inputFocus: {
      borderColor: '#3b82f6',
      boxShadow: '0 0 0 3px rgba(59, 130, 246, 0.1)'
    },
    eyeButton: {
      position: 'absolute',
      right: '0.75rem',
      top: '50%',
      transform: 'translateY(-50%)',
      background: 'none',
      border: 'none',
      color: '#9ca3af',
      cursor: 'pointer',
      padding: '0.25rem',
      transition: 'color 0.2s'
    },
    error: {
      marginTop: '0.25rem',
      fontSize: '0.875rem',
      color: '#ef4444'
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
      background: 'linear-gradient(135deg, #2563eb, #7c3aed)',
      marginBottom: '1.5rem'
    },
    submitButtonHover: {
      background: 'linear-gradient(135deg, #1d4ed8, #6d28d9)',
      transform: 'translateY(-1px)',
      boxShadow: '0 10px 25px rgba(0, 0, 0, 0.1)'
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
      color: '#2563eb',
      fontWeight: '500',
      background: 'transparent',
      border: 'none',
      cursor: 'pointer',
      textDecoration: 'underline',
      transition: 'color 0.2s'
    },
    infoBox: {
      backgroundColor: '#f0f9ff',
      border: '1px solid #bfdbfe',
      borderRadius: '0.5rem',
      padding: '1rem',
      marginBottom: '1.5rem'
    },
    infoText: {
      fontSize: '0.875rem',
      color: '#1e40af',
      margin: 0,
      lineHeight: '1.5'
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
          
          .input-field:focus {
            border-color: #3b82f6 !important;
            box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.1) !important;
          }
          
          .submit-btn:hover:not(:disabled) {
            background: linear-gradient(135deg, #1d4ed8, #6d28d9) !important;
            transform: translateY(-1px) !important;
            box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1) !important;
          }
          
          .eye-btn:hover {
            color: #4b5563 !important;
          }
          
          .link-btn:hover {
            color: #1d4ed8 !important;
          }
        `}
      </style>
      
      <div style={styles.wrapper}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.iconContainer}>
            <KeyRound style={{ width: '2rem', height: '2rem', color: 'white' }} />
          </div>
          <h1 style={styles.title}>Reset Password</h1>
          <p style={styles.subtitle}>Enter your new password below</p>
        </div>

        {/* Reset Password Form */}
        <div style={styles.formCard}>
          {/* Info Box */}
          <div style={styles.infoBox}>
            <p style={styles.infoText}>
              Choose a strong password that includes a mix of letters, numbers, and special characters. 
              Your password must be at least 6 characters long.
            </p>
          </div>

          <div>
            {/* New Password Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>New Password</label>
              <div style={styles.inputContainer}>
                <Lock style={styles.icon} />
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleInputChange}
                  className="input-field"
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(errors.password ? styles.inputError : {})
                  }}
                  placeholder="Enter your new password"
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowPassword(!showPassword)}
                  style={styles.eyeButton}
                >
                  {showPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                </button>
              </div>
              {errors.password && (
                <p style={styles.error}>{errors.password}</p>
              )}
            </div>

            {/* Confirm New Password Field */}
            <div style={styles.fieldGroup}>
              <label style={styles.label}>Confirm New Password</label>
              <div style={styles.inputContainer}>
                <Lock style={styles.icon} />
                <input
                  type={showConfirmPassword ? 'text' : 'password'}
                  name="confirmPassword"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  className="input-field"
                  style={{
                    ...styles.input,
                    ...styles.inputWithIcon,
                    ...(errors.confirmPassword ? styles.inputError : {})
                  }}
                  placeholder="Confirm your new password"
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  style={styles.eyeButton}
                >
                  {showConfirmPassword ? <EyeOff style={{ width: '1.25rem', height: '1.25rem' }} /> : <Eye style={{ width: '1.25rem', height: '1.25rem' }} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p style={styles.error}>{errors.confirmPassword}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              type="button"
              onClick={handleSubmit}
              disabled={isSubmitting}
              className="submit-btn"
              style={{
                ...styles.submitButton,
                ...(isSubmitting ? styles.submitButtonDisabled : {})
              }}
            >
              {isSubmitting ? (
                <div style={styles.loadingContainer}>
                  <div style={styles.spinner}></div>
                  Resetting Password...
                </div>
              ) : (
                'Reset Password'
              )}
            </button>
          </div>

          {/* Footer */}
          <div style={styles.footer}>
            <p style={styles.footerText}>
              Remember your password?{' '}
              <button 
                type="button"
                onClick={() => navigate('/login')}
                className="link-btn"
                style={styles.linkButton}
              >
                Back to Sign In
              </button>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}