import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Container, Grid, Stack, Typography } from '@mui/material';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovementOutlined';
import MoodIcon from '@mui/icons-material/MoodOutlined';
import PeopleAltIcon from '@mui/icons-material/PeopleAltOutlined';
import AlarmIcon from '@mui/icons-material/AlarmOutlined';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import EnergySavingsLeafIcon from '@mui/icons-material/EnergySavingsLeaf';
import SpaIcon from '@mui/icons-material/Spa';
import { useAuth } from '../context/AuthContext';
import IconBadge from '../components/common/IconBadge';

const FEATURES = [
  { Icon: SelfImprovementIcon, tone: 'sage', title: 'Mindfulness Exercises', description: 'Curated breathing patterns, guided body scans, and grounding techniques to center your mind and relieve acute stress.' },
  { Icon: MoodIcon, tone: 'peach', title: 'Daily Mood Tracking', description: 'Record emotional states with simple emoji taps and personal reflection notes. Visualize your emotional trends over time.' },
  { Icon: PeopleAltIcon, tone: 'lavender', title: 'Anonymous Peer Support', description: 'Connect anonymously with empathetic peers in a confidential, safe environment designed for mutual encouragement and active listening.' },
  { Icon: AlarmIcon, tone: 'sage', title: 'Wellness Reminders', description: 'Set customized reminders for daily and weekly meditation sessions so your self-care practices become lasting healthy habits.' },
];

const COMMITMENTS = [
  'Zero data selling or third-party ads',
  'Completely anonymized peer support aliases',
  'Flexible, pressure-free mindfulness schedules',
  'Validated relaxation routines',
];

const HeroArt = () => (
  <Box sx={{ position: 'relative', height: { xs: 260, md: 380 }, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
    <Box sx={{ position: 'absolute', inset: 0, m: 'auto', width: { xs: 240, md: 340 }, height: { xs: 240, md: 340 }, borderRadius: '58% 42% 55% 45% / 48% 55% 45% 52%', backgroundColor: 'secondary.light', opacity: 0.55 }} />
    <Box sx={{ position: 'absolute', width: { xs: 190, md: 270 }, height: { xs: 190, md: 270 }, borderRadius: '50%', backgroundColor: '#F6D9C6', opacity: 0.8 }} />
    <SpaIcon aria-hidden sx={{ position: 'relative', fontSize: { xs: 120, md: 170 }, color: 'primary.main' }} />
    <EnergySavingsLeafIcon aria-hidden sx={{ position: 'absolute', right: { xs: 8, md: 24 }, bottom: 10, fontSize: { xs: 64, md: 96 }, color: 'primary.light', transform: 'rotate(25deg)' }} />
    <EnergySavingsLeafIcon aria-hidden sx={{ position: 'absolute', left: { xs: 8, md: 24 }, top: 10, fontSize: { xs: 56, md: 80 }, color: 'primary.main', transform: 'rotate(-35deg) scaleX(-1)', opacity: 0.8 }} />
  </Box>
);

const LandingPage = () => {
  const { isAuthenticated } = useAuth();

  return (
    <Box component="main" sx={{ width: '100%', overflowX: 'hidden' }}>
      <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
        <Grid container spacing={4} alignItems="center">
          <Grid item xs={12} md={6}>
            <Typography variant="h1" component="h1" sx={{ mb: 2 }}>
              A calmer mind,
              <br />a happier you
            </Typography>
            <Typography variant="h6" component="p" color="text.secondary" sx={{ fontFamily: 'inherit', fontWeight: 400, mb: 4, lineHeight: 1.7, maxWidth: 480 }}>
              Mindmingle helps you manage stress, track your mood and find support — all in one place.
            </Typography>
            <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
              {isAuthenticated ? (
                <Button component={RouterLink} to="/dashboard" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>
                  Go to Dashboard
                </Button>
              ) : (
                <>
                  <Button component={RouterLink} to="/signup" variant="contained" size="large" endIcon={<ArrowForwardIcon />}>
                    Get Started
                  </Button>
                  <Button component={RouterLink} to="/login" variant="outlined" color="primary" size="large">
                    Log In
                  </Button>
                </>
              )}
            </Stack>
          </Grid>
          <Grid item xs={12} md={6}>
            <HeroArt />
          </Grid>
        </Grid>
      </Container>

      <Container maxWidth="lg" sx={{ pb: { xs: 6, md: 10 } }}>
        <Typography variant="h2" component="h2" sx={{ textAlign: 'center', mb: 1 }}>
          Everything you need to feel your best
        </Typography>
        <Typography variant="body1" color="text.secondary" sx={{ textAlign: 'center', mb: 5 }}>
          Simple tools for a calmer, healthier mind.
        </Typography>
        <Grid container spacing={3}>
          {FEATURES.map(({ Icon, tone, title, description }) => (
            <Grid item xs={12} sm={6} md={3} key={title}>
              <Box sx={{ height: '100%', p: 3, borderRadius: '20px', backgroundColor: '#FFFFFF', border: '1px solid', borderColor: 'divider', textAlign: 'center' }}>
                <IconBadge tone={tone} size={64} sx={{ mb: 2 }}>
                  <Icon sx={{ fontSize: 32 }} />
                </IconBadge>
                <Typography variant="h6" component="h3" gutterBottom>
                  {title}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
                  {description}
                </Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
      </Container>

      <Box sx={{ backgroundColor: '#F3EFE5', py: { xs: 6, md: 8 } }}>
        <Container maxWidth="md">
          <Grid container spacing={4} alignItems="center">
            <Grid item xs={12} md={6}>
              <Typography variant="h3" component="h2" sx={{ mb: 2 }}>
                A Safe & Respectful Sanctuary
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 3, lineHeight: 1.6 }}>
                Your mental wellness journey is deeply personal. Mindmingle ensures privacy at every touchpoint.
              </Typography>
              <Stack spacing={1.5}>
                {COMMITMENTS.map((item) => (
                  <Box key={item} sx={{ display: 'flex', alignItems: 'center' }}>
                    <CheckCircleOutlineIcon sx={{ color: 'success.main', mr: 1.5, fontSize: 22 }} />
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>
                      {item}
                    </Typography>
                  </Box>
                ))}
              </Stack>
            </Grid>
            <Grid item xs={12} md={6}>
              <Box sx={{ p: 4, textAlign: 'center', backgroundColor: '#FFFFFF', borderRadius: '20px', border: '1px solid', borderColor: 'divider' }}>
                <Typography variant="h5" component="h3" sx={{ mb: 1 }}>
                  Ready to start your journey?
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                  Join Mindmingle today and take the first step toward sustained calm.
                </Typography>
                <Button component={RouterLink} to="/signup" variant="contained" size="large" fullWidth>
                  Create Your Free Account
                </Button>
              </Box>
            </Grid>
          </Grid>
        </Container>
      </Box>
    </Box>
  );
};

export default LandingPage;
