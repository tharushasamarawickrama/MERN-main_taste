import React from 'react';
import { Container, Typography, Box, Grid, Card, CardContent } from '@mui/material';
import { Dashboard, Restaurant, Inventory, Analytics } from '@mui/icons-material';

const AdminDashboard = () => {
  const stats = [
    { title: 'Total Orders', value: '156', icon: <Dashboard />, color: '#667eea' },
    { title: 'Menu Items', value: '45', icon: <Restaurant />, color: '#764ba2' },
    { title: 'Low Stock Items', value: '8', icon: <Inventory />, color: '#f093fb' },
    { title: 'Revenue Today', value: '$2,450', icon: <Analytics />, color: '#4facfe' },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        🔧 Admin Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={3} key={index}>
            <Card>
              <CardContent>
                <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                  <Box sx={{ color: stat.color, mr: 2 }}>
                    {stat.icon}
                  </Box>
                  <Typography variant="h6" sx={{ fontWeight: 600 }}>
                    {stat.title}
                  </Typography>
                </Box>
                <Typography variant="h4" sx={{ fontWeight: 700, color: stat.color }}>
                  {stat.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
      
      <Box textAlign="center" sx={{ mt: 4 }}>
        <Typography variant="body1" color="text.secondary">
          Complete admin dashboard with analytics, user management, and system controls.
          <br />
          <strong>Full implementation coming soon!</strong>
        </Typography>
      </Box>
    </Container>
  );
};

export default AdminDashboard;
