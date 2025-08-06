import React from 'react';
import { Container, Typography, Box } from '@mui/material';

const PlaceholderPage = ({ title, description }) => {
  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center">
        <Typography variant="h4" gutterBottom>
          {title}
        </Typography>
        <Typography variant="body1" color="text.secondary">
          {description}
          <br />
          <strong>Coming Soon!</strong>
        </Typography>
      </Box>
    </Container>
  );
};

// Export all placeholder pages
export const ProfilePage = () => (
  <PlaceholderPage 
    title="👤 Profile Page" 
    description="Manage your account settings, preferences, and personal information." 
  />
);

export const CartPage = () => (
  <PlaceholderPage 
    title="🛒 Cart Page" 
    description="Review your selected items and proceed to checkout." 
  />
);

export const OrdersPage = () => (
  <PlaceholderPage 
    title="📋 Orders Page" 
    description="Track your current orders and view order history." 
  />
);

export const ReservationsPage = () => (
  <PlaceholderPage 
    title="📅 Reservations Page" 
    description="Make new table reservations and manage existing bookings." 
  />
);

export const QRScannerPage = () => (
  <PlaceholderPage 
    title="📱 QR Scanner Page" 
    description="Scan table QR codes for instant menu access and ordering." 
  />
);

// Default exports for individual files
export default ProfilePage;
