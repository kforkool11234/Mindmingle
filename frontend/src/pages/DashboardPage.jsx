import React from 'react';
import { Link as RouterLink } from 'react-router-dom';
import { Box, Button, Grid, Paper, Skeleton, Stack, Typography } from '@mui/material';
import MoodIcon from '@mui/icons-material/MoodOutlined';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovementOutlined';
import PeopleAltIcon from '@mui/icons-material/PeopleAltOutlined';
import AlarmIcon from '@mui/icons-material/AlarmOutlined';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import SpaIcon from '@mui/icons-material/SpaOutlined';
import { useAuth } from '../context/AuthContext';
import useMoodHistory from '../hooks/useMoodHistory';
import useReminders from '../hooks/useReminders';
import { MOOD_EMOJIS } from '../constants/moods';
import PageHeader from '../components/common/PageHeader';
import SectionCard from '../components/common/SectionCard';
import EmptyState from '../components/common/EmptyState';
import IconBadge from '../components/common/IconBadge';
import MoodHistoryItem from '../components/MoodHistoryItem';

const DAILY_TIPS = [
  "Breathe gently. You don't have to control your thoughts; you just have to stop letting them control you.",
  'Taking a pause is not a sign of weakness; it is the source of inner restoration.',
  'Notice the physical ground supporting you right now. You are safe in this present moment.',
  "Wellness isn't about perfection; it is about self-compassion when things feel overwhelming.",
];

const QUICK_ACTIONS = [
  { label: 'Record Mood', to: '/mood', Icon: MoodIcon, tone: 'sage' },
  { label: 'View Exercises', to: '/exercises', Icon: SelfImprovementIcon, tone: 'lavender' },
  { label: 'Peer Support', to: '/peer-support', Icon: PeopleAltIcon, tone: 'peach' },
  { label: 'Set Reminder', to: '/reminders', Icon: AlarmIcon, tone: 'sage' },
];

const StatCard = ({ label, value, unit, caption, tone, loading }) => (
  <Paper elevation={1} sx={{ p: 3, height: '100%' }}>
    <Typography variant="overline" color="text.secondary" sx={{ fontWeight: 700 }}>
      {label}
    </Typography>
    {loading ? (
      <Skeleton width="40%" height={48} />
    ) : (
      <Box sx={{ display: 'flex', alignItems: 'baseline', gap: 1, mt: 0.5 }}>
        <Typography variant="h3" component="p" sx={{ color: tone }}>
          {value}
        </Typography>
        <Typography variant="body2" color="text.secondary">
          {unit}
        </Typography>
      </Box>
    )}
    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
      {caption}
    </Typography>
  </Paper>
);

const DashboardPage = () => {
  const { user } = useAuth();
  const { items: moodEntries, loading: moodLoading } = useMoodHistory();
  const { items: reminders, loading: remindersLoading } = useReminders();
  const loading = moodLoading || remindersLoading;

  const dailyTip = DAILY_TIPS[new Date().getDate() % DAILY_TIPS.length];
  const latestMood = moodEntries.length > 0 ? moodEntries[0].mood : null;

  return (
    <>
      <PageHeader
        title={`Welcome back, ${user?.name || 'Friend'}!`}
        subtitle="Here is an overview of your mental wellness journey today."
      />

      <Paper
        elevation={1}
        sx={{
          p: 3,
          mb: 4,
          display: 'flex',
          alignItems: 'flex-start',
          gap: 2,
          background: 'linear-gradient(135deg, #EEE6F9 0%, #FBEBDF 100%)',
        }}
      >
        <IconBadge tone="lavender" size={44}>
          <SpaIcon />
        </IconBadge>
        <Box>
          <Typography variant="overline" sx={{ fontWeight: 700, color: 'secondary.dark' }}>
            Daily Mindfulness Reflection
          </Typography>
          <Typography variant="body1" sx={{ fontFamily: 'Lora, serif', fontStyle: 'italic', lineHeight: 1.6 }}>
            "{dailyTip}"
          </Typography>
        </Box>
      </Paper>

      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Mood Check-ins"
            value={moodEntries.length}
            unit="total logged"
            tone="primary.dark"
            loading={loading}
            caption={latestMood ? `Latest recorded: ${latestMood} ${MOOD_EMOJIS[latestMood] || ''}` : 'No moods logged yet'}
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Active Reminders"
            value={reminders.length}
            unit="scheduled routines"
            tone="secondary.dark"
            loading={loading}
            caption="Helping you maintain consistency"
          />
        </Grid>
        <Grid item xs={12} sm={4}>
          <StatCard
            label="Wellness Practice"
            value={6}
            unit="guided practices available"
            tone="#B0633A"
            caption="Breathing, scans, & grounding"
          />
        </Grid>
      </Grid>

      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>
        Quick Actions
      </Typography>
      <Grid container spacing={2} sx={{ mb: 4 }}>
        {QUICK_ACTIONS.map(({ label, to, Icon, tone }) => (
          <Grid item xs={6} md={3} key={to}>
            <Paper
              elevation={1}
              component={RouterLink}
              to={to}
              sx={{
                p: 2.5,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 1.5,
                textAlign: 'center',
                color: 'text.primary',
                textDecoration: 'none',
                fontWeight: 700,
                transition: 'transform .2s, box-shadow .2s',
                '&:hover': { transform: 'translateY(-2px)', textDecoration: 'none', boxShadow: '0 8px 24px rgba(47,79,62,0.12)' },
              }}
            >
              <IconBadge tone={tone} size={52}>
                <Icon />
              </IconBadge>
              {label}
            </Paper>
          </Grid>
        ))}
      </Grid>

      <SectionCard
        title="Recent Mood History"
        subtitle="Last 3 emotional check-in reflections"
        action={
          <Button component={RouterLink} to="/mood" endIcon={<ArrowForwardIcon />}>
            All Moods
          </Button>
        }
      >
        {loading ? (
          <Stack spacing={2}>
            <Skeleton height={50} />
            <Skeleton height={50} />
            <Skeleton height={50} />
          </Stack>
        ) : moodEntries.length === 0 ? (
          <EmptyState
            Icon={MoodIcon}
            title="No mood check-ins recorded yet."
            description="Check in today and take note of how your body and mind are feeling."
            action={
              <Button component={RouterLink} to="/mood" variant="contained" startIcon={<AddCircleOutlineIcon />}>
                Log First Mood
              </Button>
            }
          />
        ) : (
          <Stack spacing={2}>
            {moodEntries.slice(0, 3).map((entry) => (
              <MoodHistoryItem key={entry.id} entry={entry} />
            ))}
          </Stack>
        )}
      </SectionCard>
    </>
  );
};

export default DashboardPage;
