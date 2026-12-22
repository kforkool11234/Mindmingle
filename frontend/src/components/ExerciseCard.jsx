import React, { useState } from 'react';
import { Card, CardContent, CardActions, Typography, Button, Collapse, Box, Chip } from '@mui/material';
import SelfImprovementIcon from '@mui/icons-material/SelfImprovementOutlined';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import ExpandLessIcon from '@mui/icons-material/ExpandLess';
import IconBadge from './common/IconBadge';
import { tones } from '../theme/palette';

const ExerciseCard = ({ exercise, tone = 'sage' }) => {
  const [expanded, setExpanded] = useState(false);
  const { id, title, description, instructions = [] } = exercise;

  return (
    <Card sx={{ display: 'flex', flexDirection: 'column', height: '100%', backgroundColor: tones[tone].bg, transition: 'transform .2s, box-shadow .2s', '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 8px 24px rgba(47,79,62,0.12)' } }}>
      <CardContent sx={{ flexGrow: 1, pb: 1 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 1.5 }}>
          <IconBadge tone={tone} size={48} sx={{ backgroundColor: 'rgba(255,255,255,0.7)' }}>
            <SelfImprovementIcon />
          </IconBadge>
          <Chip label={`${instructions.length} steps`} size="small" sx={{ backgroundColor: 'rgba(255,255,255,0.7)', color: tones[tone].fg }} />
        </Box>
        <Typography variant="h6" component="h2" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ lineHeight: 1.6 }}>
          {description}
        </Typography>
      </CardContent>

      <CardActions sx={{ px: 2, pb: 2, pt: 0, flexDirection: 'column', alignItems: 'stretch' }}>
        <Button
          fullWidth
          variant="outlined"
          color="primary"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-controls={`instructions-panel-${id}`}
          endIcon={expanded ? <ExpandLessIcon /> : <ExpandMoreIcon />}
          sx={{ backgroundColor: 'rgba(255,255,255,0.6)' }}
        >
          {expanded ? 'Hide Instructions' : 'View Instructions'}
        </Button>

        <Collapse in={expanded} timeout="auto" unmountOnExit sx={{ width: '100%' }}>
          <Box id={`instructions-panel-${id}`} sx={{ mt: 2, p: 2, backgroundColor: '#FFFFFF', borderRadius: '12px' }}>
            <Typography variant="subtitle2" sx={{ fontWeight: 700, mb: 1.5, color: 'primary.dark' }}>
              Step-by-Step Guide
            </Typography>
            <Box component="ol" sx={{ listStyle: 'none', m: 0, p: 0, display: 'grid', gap: 1.25 }}>
              {instructions.map((step, idx) => (
                <Box component="li" key={idx} sx={{ display: 'flex', gap: 1.5, alignItems: 'flex-start' }}>
                  <IconBadge tone={tone} size={24} sx={{ fontSize: 12, fontWeight: 700 }}>
                    {idx + 1}
                  </IconBadge>
                  <Typography variant="body2" sx={{ lineHeight: 1.5 }}>
                    <Box component="span" sx={{ position: 'absolute', left: -9999 }}>
                      Step {idx + 1}:{' '}
                    </Box>
                    {step}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Box>
        </Collapse>
      </CardActions>
    </Card>
  );
};

export default ExerciseCard;
