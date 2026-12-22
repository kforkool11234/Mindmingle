import React from 'react';
import { Box, Grid, Typography } from '@mui/material';
import SpaIcon from '@mui/icons-material/SpaOutlined';
import StarIcon from '@mui/icons-material/StarBorderRounded';
import TrophyIcon from '@mui/icons-material/EmojiEventsOutlined';
import IconBadge from './common/IconBadge';

const ICONS = { 'mindful-beginner': SpaIcon, streak: StarIcon, 'wellness-champion': TrophyIcon };
const TONES = { 'mindful-beginner': 'sage', streak: 'peach', 'wellness-champion': 'lavender' };

const AchievementList = ({ achievements }) => (
  <Grid container spacing={2}>
    {achievements.map((a) => {
      const Icon = ICONS[a.id] || StarIcon;
      return (
        <Grid item xs={12} sm={4} key={a.id}>
          <Box
            sx={{
              p: 2,
              textAlign: 'center',
              borderRadius: '16px',
              backgroundColor: 'background.default',
              opacity: a.unlocked ? 1 : 0.5,
              filter: a.unlocked ? 'none' : 'grayscale(0.8)',
            }}
            aria-label={`${a.title}: ${a.unlocked ? 'unlocked' : 'locked'}`}
          >
            <IconBadge tone={TONES[a.id] || 'sage'} size={52} sx={{ mb: 1 }}>
              <Icon />
            </IconBadge>
            <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
              {a.title}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {a.unlocked ? 'Unlocked' : a.description}
            </Typography>
          </Box>
        </Grid>
      );
    })}
  </Grid>
);

export default AchievementList;
