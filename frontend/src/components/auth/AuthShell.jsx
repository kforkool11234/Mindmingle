import React from 'react';
import { Box, Paper, Typography } from '@mui/material';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import Brand from '../common/Brand';

// Centered card used by the login and sign-up pages.
const AuthShell = ({ title, subtitle, children }) => (
  <Box
    component="main"
    sx={{
      position: 'relative',
      overflow: 'hidden',
      minHeight: 'calc(100vh - 72px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      py: { xs: 4, sm: 6 },
      px: 2,
    }}
  >
    <EnergySavingsLeafIcon
      aria-hidden
      sx={{ position: 'absolute', top: -40, left: -30, fontSize: 260, color: 'primary.light', opacity: 0.25, transform: 'rotate(-20deg)' }}
    />
    <EnergySavingsLeafIcon
      aria-hidden
      sx={{ position: 'absolute', bottom: -60, right: -40, fontSize: 300, color: 'secondary.light', opacity: 0.35, transform: 'rotate(30deg)' }}
    />
    <Paper elevation={1} sx={{ position: 'relative', width: '100%', maxWidth: 460, p: { xs: 3, sm: 5 } }}>
      <Box sx={{ textAlign: 'center', mb: 3 }}>
        <Box sx={{ mb: 2 }}>
          <Brand />
        </Box>
        <Typography variant="h4" component="h1">
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
          {subtitle}
        </Typography>
      </Box>
      {children}
    </Paper>
  </Box>
);

export default AuthShell;
