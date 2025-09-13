import React from 'react';
import { Typography, Container } from '@mui/material';

const HomePage: React.FC = () => {
  return (
    <Container>
      <Typography variant="h2" gutterBottom>
        Welcome to the Library Management System
      </Typography>
      <Typography variant="body1">
        Browse our collection, borrow books, and manage your account.
      </Typography>
    </Container>
  );
};

export default HomePage;
