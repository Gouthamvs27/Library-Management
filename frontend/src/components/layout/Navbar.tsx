import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../contexts/AuthContext'; // This will be created later

const Navbar: React.FC = () => {
  // const { user, logout } = useAuth();
  const user: any = null; // temporary placeholder
  const navigate = useNavigate();

  const handleLogout = () => {
    // logout();
    navigate('/login');
  };

  return (
    <AppBar position="static">
      <Toolbar>
        <Typography variant="h6" component={Link} to="/" sx={{ flexGrow: 1, color: 'inherit', textDecoration: 'none' }}>
          Library Management
        </Typography>
        <Box>
          <Button color="inherit" component={Link} to="/">Home</Button>
          {user ? (
            <>
              {user.role === 'admin' && (
                <Button color="inherit" component={Link} to="/admin">Admin Dashboard</Button>
              )}
              {user.role === 'member' && (
                <Button color="inherit" component={Link} to="/dashboard">My Dashboard</Button>
              )}
              <Button color="inherit" onClick={handleLogout}>Logout</Button>
            </>
          ) : (
            <>
              <Button color="inherit" component={Link} to="/login">Login</Button>
              <Button color="inherit" component={Link} to="/register">Register</Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
