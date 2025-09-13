import React from 'react';
import { Typography, Container } from '@mui/material';

const AdminDashboard: React.FC = () => {
  return (
    <Container>
      <Typography variant="h4" gutterBottom>
        Admin Dashboard
      </Typography>
      <Typography variant="body1">
        Here you can manage books, users, and borrowing requests.
      </Typography>
      {/* TODO: Add components for managing books, users, etc. */}
    </Container>
  );
};

export default AdminDashboard;
