import React from 'react';
import { render, screen } from '@testing-library/react';
import { BrowserRouter as Router } from 'react-router-dom';
import Navbar from './Navbar';
import * as AuthContext from '../../contexts/AuthContext';

// Mock the useAuth hook
jest.mock('../../contexts/AuthContext');

describe('Navbar', () => {
  const mockUseAuth = AuthContext.useAuth as jest.Mock;

  it('renders login and register buttons when user is not authenticated', () => {
    mockUseAuth.mockReturnValue({ user: null });

    render(
      <Router>
        <Navbar />
      </Router>
    );

    expect(screen.getByText(/Login/i)).toBeInTheDocument();
    expect(screen.getByText(/Register/i)).toBeInTheDocument();
    expect(screen.queryByText(/Logout/i)).not.toBeInTheDocument();
  });

  it('renders dashboard and logout buttons when a member is authenticated', () => {
    mockUseAuth.mockReturnValue({ user: { role: 'member' } });

    render(
      <Router>
        <Navbar />
      </Router>
    );

    expect(screen.getByText(/My Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();
    expect(screen.queryByText(/Login/i)).not.toBeInTheDocument();
  });

  it('renders admin dashboard and logout buttons when an admin is authenticated', () => {
    mockUseAuth.mockReturnValue({ user: { role: 'admin' } });

    render(
      <Router>
        <Navbar />
      </Router>
    );

    expect(screen.getByText(/Admin Dashboard/i)).toBeInTheDocument();
    expect(screen.getByText(/Logout/i)).toBeInTheDocument();
    expect(screen.queryByText(/Login/i)).not.toBeInTheDocument();
  });
});
