import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Container, Grid, Link, Stack, Typography } from '@mui/material';
import Brand from '../common/Brand';
import { NAV_ITEMS } from '../../constants/navigation';

const Footer = () => (
  <Box component="footer" sx={{ mt: 'auto', py: 5, backgroundColor: '#F3EFE5', borderTop: '1px solid', borderColor: 'divider' }}>
    <Container maxWidth="lg">
      <Grid container spacing={4}>
        <Grid item xs={12} md={6}>
          <Brand size="lg" />
          <Typography variant="h6" component="p" sx={{ mt: 1.5, maxWidth: 360, fontWeight: 500 }}>
            Your mental wellness journey, our priority.
          </Typography>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            Explore
          </Typography>
          <Stack spacing={0.75}>
            {NAV_ITEMS.map(({ label, path }) => (
              <Link key={path} component={RouterLink} to={path} color="text.secondary" underline="hover" variant="body2">
                {label}
              </Link>
            ))}
          </Stack>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1 }}>
            Support
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Not medical advice. In crisis? Call or text <strong>988</strong> (USA/Canada) or contact local emergency services.
          </Typography>
        </Grid>
      </Grid>
      <Typography variant="caption" color="text.secondary" sx={{ display: 'block', mt: 4 }}>
        © {new Date().getFullYear()} Mindmingle. Your mental wellness companion.
      </Typography>
    </Container>
  </Box>
);

export default Footer;
