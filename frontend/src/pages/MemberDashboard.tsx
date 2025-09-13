import React from 'react';
import { Typography, Container } from '@mui/material';

const MemberDashboard: React.FC = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        My Dashboard
      </Typography>
      <Typography variant="body1">
        Here you can see your borrowed books and their due dates.
      </Typography>
      {/* TODO: Add component to display borrowed books */}
    </Container>
  );
};

export default MemberDashboard;
