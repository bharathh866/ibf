import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const RegisterPage = () => {
  const navigate = useNavigate();

  const availableRoles = [
    { label: 'Customer', value: 'Customer' },
    { label: 'Bank Employee', value: 'BankEmployee' },
    { label: 'Admin', value: 'Admin' },
  ];

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: '',
    phoneNumber: '',
    address: '',
    gender: '',
    dateOfBirth: '',
    roles: ['Customer'], // default role
  });

  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  // Example validation; use your existing validateField and validateAll here
  const validateField = (name, value) => {
    switch (name) {
      case 'fullName':
        if (!value.trim()) return 'Full name is required';
        break;
      case 'email':
        if (!value.trim()) return 'Email is required';
        if (!/^\S+@\S+\.\S+$/.test(value)) return 'Invalid email address';
        break;
      case 'password':
        if (!value) return 'Password is required';
        if (value.length < 8) return 'Password must be at least 8 characters';
        if (!/[A-Z]/.test(value)) return 'Password must contain at least one uppercase letter';
        if (!/[0-9]/.test(value)) return 'Password must contain at least one number';
        if (!/[\W]/.test(value)) return 'Password must contain at least one special character';
        break;
      case 'confirmPassword':
        if (!value) return 'Please confirm your password';
        if (value !== formData.password) return 'Passwords do not match';
        break;
      case 'phoneNumber':
        if (value && !/^\+?[\d\s\-]{7,15}$/.test(value)) return 'Invalid phone number';
        break;
      case 'dateOfBirth':
        if (!value) return 'Date of birth is required';
        if (new Date(value) >= new Date()) return 'Date of birth must be in the past';
        break;
      case 'roles':
        if (!value || value.length === 0) return 'At least one role must be selected';
        break;
      default:
        break;
    }
    return '';
  };

  const validateAll = () => {
    const validationErrors = {};
    for (const field in formData) {
      const err = validateField(field, formData[field]);
      if (err) validationErrors[field] = err;
    }
    setErrors(validationErrors);
    return Object.keys(validationErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, checked } = e.target;

    if (name === 'roles') {
      let updatedRoles = [...formData.roles];
      if (checked) {
        if (!updatedRoles.includes(value)) updatedRoles.push(value);
      } else {
        updatedRoles = updatedRoles.filter((r) => r !== value);
      }
      setFormData((prev) => ({ ...prev, roles: updatedRoles }));

      const errorMsg = validateField('roles', updatedRoles);
      setErrors((prev) => {
        const newErrors = { ...prev };
        if (errorMsg) newErrors['roles'] = errorMsg;
        else delete newErrors['roles'];
        return newErrors;
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));

      const errorMsg = validateField(name, value);
      setErrors((prev) => {
        const newErrors = { ...prev };
        if (errorMsg) newErrors[name] = errorMsg;
        else delete newErrors[name];
        return newErrors;
      });
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    const errorMsg = validateField(name, formData[name]);
    setErrors((prev) => {
      const newErrors = { ...prev };
      if (errorMsg) newErrors[name] = errorMsg;
      else delete newErrors[name];
      return newErrors;
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validateAll()) return;

    setSubmitting(true);
    try {
      const response = await fetch('http://localhost:5123/api/User/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          gender: formData.gender || null,
          dateOfBirth: formData.dateOfBirth,
          address: formData.address.trim() || null,
          phone: formData.phoneNumber.trim() || null,
          password: formData.password,
          roles: formData.roles,
        }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        setSubmitError(errorData.message || 'Registration failed');
        setSubmitting(false);
        return;
      }

      alert('Registration successful! Please login.');
      navigate('/login');
    } catch {
      setSubmitError('Unable to connect to server. Please try later.');
      setSubmitting(false);
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '20px',
        backgroundImage:
          'url(https://images.unsplash.com/photo-1508780709619-79562169bc64?auto=format&fit=crop&w=1350&q=80)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat',
      }}
    >
      <div
        className="bg-white shadow-lg rounded p-4 p-md-5"
        style={{ maxWidth: 700, width: '100%' }}
        aria-label="Registration form"
      >
        <h2 className="mb-4 text-center">Register</h2>

        {submitError && (
          <div className="alert alert-danger" role="alert" aria-live="assertive" style={{ marginBottom: '1rem' }}>
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate aria-describedby="form-errors">
          {/* Full Name */}
          <div className="mb-3">
            <label htmlFor="fullName" className="form-label">
              Full Name <span className="text-danger">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              className={`form-control ${errors.fullName ? 'is-invalid' : formData.fullName ? 'is-valid' : ''}`}
              placeholder="Enter your full name"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={errors.fullName ? 'true' : 'false'}
              aria-describedby={errors.fullName ? 'fullNameError' : null}
              autoComplete="name"
            />
            {errors.fullName && <div id="fullNameError" className="invalid-feedback">{errors.fullName}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label htmlFor="email" className="form-label">
              Email address <span className="text-danger">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              className={`form-control ${errors.email ? 'is-invalid' : formData.email ? 'is-valid' : ''}`}
              placeholder="example@email.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={errors.email ? 'true' : 'false'}
              aria-describedby={errors.email ? 'emailError' : null}
              autoComplete="email"
            />
            {errors.email && <div id="emailError" className="invalid-feedback">{errors.email}</div>}
          </div>

          {/* Phone Number */}
          <div className="mb-3">
            <label htmlFor="phoneNumber" className="form-label">
              Phone Number
            </label>
            <input
              type="tel"
              id="phoneNumber"
              name="phoneNumber"
              className={`form-control ${errors.phoneNumber ? 'is-invalid' : formData.phoneNumber ? 'is-valid' : ''}`}
              placeholder="+1234567890"
              value={formData.phoneNumber}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-invalid={errors.phoneNumber ? 'true' : 'false'}
              aria-describedby={errors.phoneNumber ? 'phoneError' : null}
              autoComplete="tel"
            />
            {errors.phoneNumber && <div id="phoneError" className="invalid-feedback">{errors.phoneNumber}</div>}
          </div>

          {/* Address */}
          <div className="mb-3">
            <label htmlFor="address" className="form-label">
              Address
            </label>
            <textarea
              id="address"
              name="address"
              className="form-control"
              placeholder="Enter your address"
              rows={2}
              value={formData.address}
              onChange={handleChange}
              autoComplete="street-address"
            />
          </div>

          {/* Gender */}
          <div className="mb-3">
            <label htmlFor="gender" className="form-label">
              Gender
            </label>
            <select
              id="gender"
              name="gender"
              className="form-select"
              value={formData.gender}
              onChange={handleChange}
              aria-describedby="genderHelp"
            >
              <option value="">Select gender</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
              <option value="Other">Other</option>
              <option value="PreferNotToSay">Prefer not to say</option>
            </select>
            <div id="genderHelp" className="form-text">
              Optional
            </div>
          </div>

          {/* Date of Birth */}
          <div className="mb-3">
            <label htmlFor="dateOfBirth" className="form-label">
              Date of Birth <span className="text-danger">*</span>
            </label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              className={`form-control ${errors.dateOfBirth ? 'is-invalid' : formData.dateOfBirth ? 'is-valid' : ''}`}
              value={formData.dateOfBirth}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={errors.dateOfBirth ? 'true' : 'false'}
              aria-describedby={errors.dateOfBirth ? 'dobError' : null}
              max={new Date().toISOString().split('T')[0]}
            />
            {errors.dateOfBirth && (
              <div id="dobError" className="invalid-feedback">
                {errors.dateOfBirth}
              </div>
            )}
          </div>

          {/* Roles selection checkboxes */}
          <fieldset className="mb-3">
            <legend className="col-form-label pt-0">
              Select Role(s) <span className="text-danger">*</span>
            </legend>
            {availableRoles.map((role) => (
              <div className="form-check" key={role.value}>
                <input
                  className="form-check-input"
                  type="checkbox"
                  id={`role-${role.value}`}
                  name="roles"
                  value={role.value}
                  checked={formData.roles.includes(role.value)}
                  onChange={handleChange}
                  aria-describedby={errors.roles ? 'rolesError' : null}
                />
                <label className="form-check-label" htmlFor={`role-${role.value}`}>
                  {role.label}
                </label>
              </div>
            ))}
            {errors.roles && (
              <div id="rolesError" className="text-danger mt-1" style={{ fontSize: '0.875em' }}>
                {errors.roles}
              </div>
            )}
          </fieldset>

          {/* Password */}
          <div className="mb-3">
            <label htmlFor="password" className="form-label">
              Password <span className="text-danger">*</span>
            </label>
            <input
              type="password"
              id="password"
              name="password"
              className={`form-control ${errors.password ? 'is-invalid' : formData.password ? 'is-valid' : ''}`}
              placeholder="Create a strong password"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={errors.password ? 'true' : 'false'}
              aria-describedby={errors.password ? 'passwordError' : 'passwordHelp'}
              autoComplete="new-password"
            />
            <div id="passwordHelp" className="form-text">
              Password must be at least 8 characters and include uppercase, number, and special character.
            </div>
            {errors.password && <div id="passwordError" className="invalid-feedback">{errors.password}</div>}
          </div>

          {/* Confirm Password */}
          <div className="mb-4">
            <label htmlFor="confirmPassword" className="form-label">
              Confirm Password <span className="text-danger">*</span>
            </label>
            <input
              type="password"
              id="confirmPassword"
              name="confirmPassword"
              className={`form-control ${errors.confirmPassword ? 'is-invalid' : formData.confirmPassword ? 'is-valid' : ''}`}
              placeholder="Re-enter your password"
              value={formData.confirmPassword}
              onChange={handleChange}
              onBlur={handleBlur}
              aria-required="true"
              aria-invalid={errors.confirmPassword ? 'true' : 'false'}
              aria-describedby={errors.confirmPassword ? 'confirmPasswordError' : null}
              autoComplete="new-password"
            />
            {errors.confirmPassword && <div id="confirmPasswordError" className="invalid-feedback">{errors.confirmPassword}</div>}
          </div>

          <button type="submit" className="btn btn-primary w-100" disabled={submitting} aria-disabled={submitting}>
            {submitting ? 'Registering...' : 'Register'}
          </button>
        </form>

        <div className="mt-3 text-center">
          Already have an account? <Link to="/login" className="link-primary">Login here</Link>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
