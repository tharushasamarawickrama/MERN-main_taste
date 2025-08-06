import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Badge, IconButton } from '@mui/material';
import { 
  ShoppingCart, 
  Restaurant, 
  Person, 
  Login, 
  Dashboard,
  QrCodeScanner 
} from '@mui/icons-material';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCart } from '../../context/CartContext';

const Navbar = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { getCartTotals, toggleCart } = useCart();
  const navigate = useNavigate();
  const { itemCount } = getCartTotals();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getDashboardLink = () => {
    if (user?.role === 'admin') return '/admin';
    if (user?.role === 'chef') return '/chef';
    return '/profile';
  };

  return (
    <AppBar position="sticky" sx={{ backgroundColor: 'white', color: 'text.primary' }}>
      <Toolbar>
        {/* Logo */}
        <Typography
          variant="h6"
          component={Link}
          to="/"
          sx={{
            flexGrow: 1,
            textDecoration: 'none',
            color: 'inherit',
            fontWeight: 700,
            fontSize: '1.5rem',
          }}
        >
          🍽️ Main_Taste
        </Typography>

        {/* Navigation Links */}
        <Box sx={{ display: { xs: 'none', md: 'flex' }, gap: 1 }}>
          <Button component={Link} to="/" color="inherit">
            Home
          </Button>
          <Button component={Link} to="/menu" color="inherit">
            Menu
          </Button>
          {isAuthenticated && (
            <>
              <Button component={Link} to="/orders" color="inherit">
                Orders
              </Button>
              <Button component={Link} to="/reservations" color="inherit">
                Reservations
              </Button>
            </>
          )}
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, ml: 2 }}>
          {/* QR Scanner */}
          <IconButton
            component={Link}
            to="/qr-scanner"
            color="inherit"
            title="Scan QR Code"
          >
            <QrCodeScanner />
          </IconButton>

          {/* Cart */}
          <IconButton onClick={toggleCart} color="inherit">
            <Badge badgeContent={itemCount} color="primary">
              <ShoppingCart />
            </Badge>
          </IconButton>

          {/* User Actions */}
          {isAuthenticated ? (
            <>
              <IconButton
                component={Link}
                to={getDashboardLink()}
                color="inherit"
                title="Dashboard"
              >
                {user?.role === 'admin' || user?.role === 'chef' ? (
                  <Dashboard />
                ) : (
                  <Person />
                )}
              </IconButton>
              <Button
                onClick={handleLogout}
                color="inherit"
                variant="outlined"
                size="small"
              >
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button
                component={Link}
                to="/login"
                color="inherit"
                startIcon={<Login />}
                variant="outlined"
                size="small"
              >
                Login
              </Button>
              <Button
                component={Link}
                to="/register"
                variant="contained"
                size="small"
              >
                Sign Up
              </Button>
            </>
          )}
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
