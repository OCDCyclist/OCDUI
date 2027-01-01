import React from 'react';
import { Badge, Box, Tooltip } from '@mui/material';
import DirectionsBikeIcon from '@mui/icons-material/DirectionsBike';
import AutoAwesomeIcon from '@mui/icons-material/AutoAwesome';
import AnalyticsIcon from '@mui/icons-material/Analytics';
import PersonIcon from '@mui/icons-material/Person';
import { useRiderJobEvents, type RiderJobCategory } from '../hooks/useRiderJobEvents';
import { useAuth } from '../hooks/AuthContext';

const categoryIcons = {
  rides: DirectionsBikeIcon,
  segments: AutoAwesomeIcon,
  analytics: AnalyticsIcon,
  profile: PersonIcon,
  other: AnalyticsIcon,
} as const;

const categoryLabels: Record<RiderJobCategory, string> = {
  rides: 'Ride updates',
  segments: 'Segment updates',
  analytics: 'Calculations',
  profile: 'Profile updates',
  other: 'Background updates',
};

const RiderJobStatusIndicator: React.FC = () => {
  const { isAuthenticated } = useAuth();
  const status = useRiderJobEvents(isAuthenticated);
  const activeCategories = status?.categories.filter((category) => category.total > 0) ?? [];

  if (!status || activeCategories.length === 0) return null;

  return (
    <Box
      component="span"
      role="status"
      aria-live="polite"
      aria-label="Background updates in progress"
      sx={{
        display: 'flex',
        alignItems: 'center',
        gap: { xs: 0.25, sm: 0.75 },
        mr: { xs: 0.25, sm: 1 },
        flexShrink: 0,
      }}
    >
      {activeCategories.map((category) => {
        const Icon = categoryIcons[category.category] ?? categoryIcons.other;
        const label = `${categoryLabels[category.category]}: ${category.total} in progress`;

        return (
          <Tooltip key={category.category} title={label}>
            <Box
              component="span"
              aria-label={label}
              sx={{
                display: 'inline-flex',
                width: { xs: 30, sm: 36 },
                height: 36,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Badge
                badgeContent={category.total}
                color="warning"
                max={9}
                sx={{ '& .MuiBadge-badge': { fontSize: '0.625rem' } }}
              >
                <Icon fontSize="small" />
              </Badge>
            </Box>
          </Tooltip>
        );
      })}
    </Box>
  );
};

export default RiderJobStatusIndicator;
