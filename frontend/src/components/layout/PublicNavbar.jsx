import React from 'react';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import { AppBar, Box, Button, Container, Toolbar } from '@mui/material';
import Brand from '../common/Brand';
import { useAuth } from '../../context/AuthContext';

const PublicNavbar = () => {
  const { isAuthenticated, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <AppBar position="sticky" elevation={0} sx={{ backgroundColor: 'rgba(250,247,240,0.92)', backdropFilter: 'blur(8px)', color: 'text.primary', borderBottom: '1px solid', borderColor: 'divider' }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters sx={{ minHeight: 72, justifyContent: 'space-between' }}>
          <Brand to={isAuthenticated ? '/dashboard' : '/'} />
          <Box sx={{ display: 'flex', gap: 1.5 }}>
            {isAuthenticated ? (
              <>
                <Button component={RouterLink} to="/dashboard" variant="contained">
                  Dashboard
                </Button>
                <Button onClick={handleLogout} color="primary">
                  Log Out
                </Button>
              </>
            ) : (
              <>
                <Button component={RouterLink} to="/login" variant="outlined" color="primary">
                  Log In
                </Button>
                <Button component={RouterLink} to="/signup" variant="contained">
                  Sign Up
                </Button>
              </>
            )}
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default PublicNavbar;
