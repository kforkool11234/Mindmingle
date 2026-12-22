import React, { useState } from 'react';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { Box, Button, Link, TextField, Typography, CircularProgress } from '@mui/material';
import { login } from '../api/auth';
import { useAuth } from '../context/AuthContext';
import AlertMessage from '../components/AlertMessage';
import AuthShell from '../components/auth/AuthShell';
import PasswordField from '../components/common/PasswordField';

const validateEmail = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

const LoginPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { login: setAuth } = useAuth();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [serverError, setServerError] = useState('');
  const [loading, setLoading] = useState(false);

  const from = location.state?.from?.pathname || '/dashboard';

  const validate = () => {
    const errs = {};
    if (!formData.email.trim()) {
      errs.email = 'Email address is required';
    } else if (!validateEmail(formData.email.trim())) {
      errs.email = 'Please enter a valid email address';
    }
    if (!formData.password) {
      errs.password = 'Password is required';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setLoading(true);
    try {
      const data = await login({ email: formData.email.trim(), password: formData.password });
      setAuth(data.user, data.token);
      navigate(from, { replace: true });
    } catch (err) {
      const responseData = err.response?.data;
      if (responseData) {
        setServerError(responseData.error || 'Invalid email or password.');
      } else {
        setServerError(err.message || 'Unable to connect to server. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthShell title="Welcome Back" subtitle="Sign in to access your personalized wellness sanctuary.">
      <AlertMessage severity="error" message={serverError} onClose={() => setServerError('')} />

      <Box component="form" onSubmit={handleSubmit} noValidate>
        <TextField
          margin="normal"
          required
          fullWidth
          id="email"
          label="Email Address"
          name="email"
          type="email"
          autoComplete="email"
          autoFocus
          value={formData.email}
          onChange={handleChange}
          error={Boolean(errors.email)}
          helperText={errors.email}
          inputProps={{ 'aria-label': 'Email Address' }}
        />
        <PasswordField
          id="password"
          name="password"
          label="Password"
          autoComplete="current-password"
          value={formData.password}
          onChange={handleChange}
          error={Boolean(errors.password)}
          helperText={errors.password}
        />

        <Button type="submit" fullWidth variant="contained" size="large" disabled={loading} sx={{ mt: 3, mb: 2, py: 1.4 }}>
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Log In'}
        </Button>

        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', mt: 2 }}>
          Don't have an account yet?{' '}
          <Link component={RouterLink} to="/signup" underline="hover" sx={{ fontWeight: 700 }}>
            Create one now
          </Link>
        </Typography>
      </Box>
    </AuthShell>
  );
};

export default LoginPage;
