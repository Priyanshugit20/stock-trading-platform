import React, { useState } from 'react';

const Signup = () => {
  const [formData, setFormData] = useState({
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
    termsAccepted: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const validateField = (name, value) => {
    switch (name) {
      case 'mobile':
        if (!value) return 'Mobile number is required';
        if (!/^\d{10}$/.test(value)) return 'Enter a valid 10-digit mobile number';
        return '';
      case 'email':
        if (!value) return 'Email address is required';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Enter a valid email address';
        return '';
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 8) return 'Password must be at least 8 characters';
        return '';
      case 'confirmPassword':
        if (!value) return 'Please confirm your password';
        if (value !== formData.password) return 'Passwords do not match';
        return '';
      case 'termsAccepted':
        if (!value) return 'You must accept the terms and conditions';
        return '';
      default:
        return '';
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    const newValue = type === 'checkbox' ? checked : value;
    
    setFormData(prev => ({
      ...prev,
      [name]: newValue
    }));

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const error = validateField(name, value);
    if (error) {
      setErrors(prev => ({
        ...prev,
        [name]: error
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const newErrors = {};
    Object.keys(formData).forEach(key => {
      const error = validateField(key, formData[key]);
      if (error) newErrors[key] = error;
    });

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      console.log('Form submitted:', {
        mobile: formData.mobile,
        email: formData.email,
        password: formData.password
      });
      setSubmitSuccess(true);
      setTimeout(() => {
        setSubmitSuccess(false);
        setFormData({
          mobile: '',
          email: '',
          password: '',
          confirmPassword: '',
          termsAccepted: false
        });
      }, 3000);
    } catch (error) {
      setErrors({ submit: 'Something went wrong. Please try again.' });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        {/* Zerodha Logo with Blue Lines */}
        <div style={styles.logoSection}>
          <div style={styles.blueLine}></div>
          <div style={styles.logoContainer}>
            <span style={styles.logoText}>Z E R O D H A</span>
          </div>
          <div style={styles.blueLine}></div>
        </div>

        <h2 style={styles.title}>Sign up to open a trading account</h2>
        <p style={styles.subtitle}>Start your investment journey with India's largest stock broker</p>

        {submitSuccess && (
          <div style={styles.successMessage}>
            ✓ Account created successfully! Please check your email for verification.
          </div>
        )}

        {errors.submit && (
          <div style={styles.errorMessage}>
            {errors.submit}
          </div>
        )}

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Mobile Number */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Mobile number <span style={styles.required}>*</span>
            </label>
            <div style={styles.inputWrapper}>
              <span style={styles.countryCode}>+91</span>
              <input
                type="tel"
                name="mobile"
                value={formData.mobile}
                onChange={handleChange}
                onBlur={handleBlur}
                placeholder="Enter your mobile number"
                style={{
                  ...styles.input,
                  ...(errors.mobile ? styles.inputError : {})
                }}
              />
            </div>
            {errors.mobile && <span style={styles.errorText}>{errors.mobile}</span>}
            <p style={styles.helperText}>You will receive OTP on this number for verification</p>
          </div>

          {/* Email */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Email address <span style={styles.required}>*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Enter your email address"
              style={{
                ...styles.input,
                ...(errors.email ? styles.inputError : {})
              }}
            />
            {errors.email && <span style={styles.errorText}>{errors.email}</span>}
          </div>

          {/* Password */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Password <span style={styles.required}>*</span>
            </label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Create a strong password"
              style={{
                ...styles.input,
                ...(errors.password ? styles.inputError : {})
              }}
            />
            {errors.password && <span style={styles.errorText}>{errors.password}</span>}
          </div>

          {/* Confirm Password */}
          <div style={styles.formGroup}>
            <label style={styles.label}>
              Confirm password <span style={styles.required}>*</span>
            </label>
            <input
              type="password"
              name="confirmPassword"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              placeholder="Confirm your password"
              style={{
                ...styles.input,
                ...(errors.confirmPassword ? styles.inputError : {})
              }}
            />
            {errors.confirmPassword && <span style={styles.errorText}>{errors.confirmPassword}</span>}
          </div>

          {/* Terms and Conditions */}
          <div style={styles.checkboxGroup}>
            <label style={styles.checkboxLabel}>
              <input
                type="checkbox"
                name="termsAccepted"
                checked={formData.termsAccepted}
                onChange={handleChange}
                style={styles.checkbox}
              />
              <span style={styles.checkboxText}>
                I accept the <a href="#" style={styles.link}>Terms & Conditions</a> and 
                <a href="#" style={styles.link}> Privacy Policy</a>
              </span>
            </label>
            {errors.termsAccepted && <span style={styles.errorText}>{errors.termsAccepted}</span>}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            style={{
              ...styles.button,
              ...(isSubmitting ? styles.buttonDisabled : {})
            }}
          >
            {isSubmitting ? 'Creating account...' : 'Sign up now'}
          </button>

          <div style={styles.loginLink}>
            Already have an account? <a href="#" style={styles.link}>Login here</a>
          </div>
        </form>

        <div style={styles.footer}>
          <p style={styles.footerText}>
            By signing up, you agree to receive updates, promotional messages, 
            and notifications from Zerodha. 
            <a href="#" style={styles.link}> Learn more</a>
          </p>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f8f9fa',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '20px',
    fontFamily: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif'
  },
  card: {
    maxWidth: '480px',
    width: '100%',
    backgroundColor: 'white',
    borderRadius: '8px',
    padding: '48px 40px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.08)'
  },
  logoSection: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginBottom: '40px'
  },
  blueLine: {
    flex: 1,
    height: '2px',
    backgroundColor: '#4a90e2',
    borderRadius: '2px'
  },
  logoContainer: {
    flexShrink: 0
  },
  logoText: {
    fontSize: '18px',
    fontWeight: '600',
    letterSpacing: '2px',
    color: '#333',
    fontFamily: 'monospace'
  },
  title: {
    fontSize: '22px',
    fontWeight: '500',
    color: '#222',
    margin: '0 0 8px 0',
    textAlign: 'center'
  },
  subtitle: {
    fontSize: '14px',
    color: '#666',
    textAlign: 'center',
    margin: '0 0 32px 0'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '13px',
    fontWeight: '500',
    color: '#333',
    marginBottom: '2px'
  },
  required: {
    color: '#e74c3c'
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    border: '1px solid #ddd',
    borderRadius: '3px',
    transition: 'border-color 0.2s',
    backgroundColor: '#fff'
  },
  countryCode: {
    padding: '0 12px',
    fontSize: '14px',
    color: '#666',
    borderRight: '1px solid #ddd',
    backgroundColor: '#fafafa',
    lineHeight: '38px'
  },
  input: {
    width: '100%',
    padding: '10px 12px',
    fontSize: '14px',
    border: '1px solid #ddd',
    borderRadius: '3px',
    outline: 'none',
    transition: 'border-color 0.2s',
    boxSizing: 'border-box',
    backgroundColor: '#fff'
  },
  inputError: {
    borderColor: '#e74c3c'
  },
  errorText: {
    fontSize: '12px',
    color: '#e74c3c',
    marginTop: '4px'
  },
  helperText: {
    fontSize: '11px',
    color: '#999',
    marginTop: '4px',
    lineHeight: '1.4'
  },
  checkboxGroup: {
    marginTop: '4px'
  },
  checkboxLabel: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '8px',
    cursor: 'pointer'
  },
  checkbox: {
    marginTop: '2px',
    cursor: 'pointer'
  },
  checkboxText: {
    fontSize: '13px',
    color: '#555',
    lineHeight: '1.4'
  },
  link: {
    color: '#4a90e2',
    textDecoration: 'none',
    marginLeft: '3px',
    marginRight: '3px'
  },
  button: {
    backgroundColor: '#4a90e2',
    color: 'white',
    border: 'none',
    padding: '12px',
    fontSize: '14px',
    fontWeight: '500',
    borderRadius: '3px',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
    marginTop: '8px'
  },
  buttonDisabled: {
    backgroundColor: '#ccc',
    cursor: 'not-allowed'
  },
  loginLink: {
    textAlign: 'center',
    fontSize: '13px',
    color: '#666',
    marginTop: '16px'
  },
  footer: {
    marginTop: '32px',
    paddingTop: '24px',
    borderTop: '1px solid #eee'
  },
  footerText: {
    fontSize: '11px',
    color: '#999',
    textAlign: 'center',
    lineHeight: '1.5'
  },
  successMessage: {
    backgroundColor: '#d4edda',
    color: '#155724',
    padding: '12px',
    borderRadius: '3px',
    marginBottom: '20px',
    fontSize: '13px',
    textAlign: 'center'
  },
  errorMessage: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '12px',
    borderRadius: '3px',
    marginBottom: '20px',
    fontSize: '13px',
    textAlign: 'center'
  }
};

// Add hover effects
const styleSheet = document.createElement("style");
styleSheet.textContent = `
  input:focus {
    border-color: #4a90e2 !important;
    outline: none;
  }
  .input-wrapper:focus-within {
    border-color: #4a90e2;
  }
  button:hover:not(:disabled) {
    background-color: #3a7bc8 !important;
  }
  a:hover {
    text-decoration: underline !important;
    color: #3a7bc8 !important;
  }
`;
document.head.appendChild(styleSheet);

export default Signup;