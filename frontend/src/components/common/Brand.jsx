import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Typography } from '@mui/material';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';

const Brand = ({ to = '/', size = 'md' }) => (
  <Box
    component={RouterLink}
    to={to}
    sx={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 1,
      color: 'primary.dark',
      textDecoration: 'none',
      '&:hover': { textDecoration: 'none' },
    }}
  >
    <EnergySavingsLeafIcon sx={{ fontSize: size === 'lg' ? 36 : 28, color: 'primary.main' }} />
    <Typography
      component="span"
      sx={{ fontFamily: 'Lora, serif', fontWeight: 600, fontSize: size === 'lg' ? '1.9rem' : '1.35rem' }}
    >
      Mindmingle
    </Typography>
  </Box>
);

export default Brand;
