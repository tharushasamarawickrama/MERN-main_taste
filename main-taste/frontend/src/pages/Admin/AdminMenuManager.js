import React from 'react';
import { Container, Typography, Box } from '@mui/material';

// Admin placeholder pages
export const AdminMenuManager = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>🍽️ Menu Manager</Typography>
      <Typography variant="body1" color="text.secondary">
        Add, edit, and manage menu items with pricing and categories.<br />
        <strong>Coming Soon!</strong>
      </Typography>
    </Box>
  </Container>
);

export const AdminOrderManager = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>📋 Order Manager</Typography>
      <Typography variant="body1" color="text.secondary">
        View and manage all restaurant orders in real-time.<br />
        <strong>Coming Soon!</strong>
      </Typography>
    </Box>
  </Container>
);

export const AdminReservationManager = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>📅 Reservation Manager</Typography>
      <Typography variant="body1" color="text.secondary">
        Manage table reservations and seating arrangements.<br />
        <strong>Coming Soon!</strong>
      </Typography>
    </Box>
  </Container>
);

export const AdminInventoryManager = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>📦 Inventory Manager</Typography>
      <Typography variant="body1" color="text.secondary">
        Track stock levels, manage suppliers, and monitor usage.<br />
        <strong>Coming Soon!</strong>
      </Typography>
    </Box>
  </Container>
);

export const AdminAnalytics = () => (
  <Container maxWidth="lg" sx={{ py: 4 }}>
    <Box textAlign="center">
      <Typography variant="h4" gutterBottom>📊 Analytics Dashboard</Typography>
      <Typography variant="body1" color="text.secondary">
        View business insights, sales reports, and performance metrics.<br />
        <strong>Coming Soon!</strong>
      </Typography>
    </Box>
  </Container>
);

export default AdminMenuManager;
