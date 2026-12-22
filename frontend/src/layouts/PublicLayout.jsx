import React from 'react';
import { Outlet } from 'react-router-dom';
import { Box } from '@mui/material';
import PublicNavbar from '../components/layout/PublicNavbar';
import Footer from '../components/layout/Footer';

const PublicLayout = () => (
  <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
    <PublicNavbar />
    <Box sx={{ flexGrow: 1, width: '100%' }}>
      <Outlet />
    </Box>
    <Footer />
  </Box>
);

export default PublicLayout;
