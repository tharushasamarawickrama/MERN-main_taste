import React from 'react';
import { Container, Typography, Box, Grid, Card, CardContent } from '@mui/material';
import { Kitchen, Assignment, Timer } from '@mui/icons-material';

const ChefDashboard = () => {
  const activeOrders = [
    { id: 'MT20251001', table: 5, items: 3, time: '15 min', status: 'preparing' },
    { id: 'MT20251002', table: 2, items: 2, time: '8 min', status: 'confirmed' },
    { id: 'MT20251003', table: 8, items: 4, time: '22 min', status: 'preparing' },
  ];

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 600 }}>
        👨‍🍳 Chef Dashboard
      </Typography>
      
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Kitchen sx={{ color: '#667eea', mr: 2 }} />
                <Typography variant="h6">Active Orders</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#667eea' }}>
                {activeOrders.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Assignment sx={{ color: '#764ba2', mr: 2 }} />
                <Typography variant="h6">Completed Today</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#764ba2' }}>
                23
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} sm={4}>
          <Card>
            <CardContent>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
                <Timer sx={{ color: '#f093fb', mr: 2 }} />
                <Typography variant="h6">Avg Prep Time</Typography>
              </Box>
              <Typography variant="h4" sx={{ fontWeight: 700, color: '#f093fb' }}>
                18m
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
      
      <Card>
        <CardContent>
          <Typography variant="h6" gutterBottom>Current Orders</Typography>
          {activeOrders.map((order) => (
            <Box
              key={order.id}
              sx={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                p: 2,
                border: '1px solid #e0e0e0',
                borderRadius: 1,
                mb: 1,
              }}
            >
              <Box>
                <Typography variant="subtitle1" sx={{ fontWeight: 600 }}>
                  {order.id}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Table {order.table} • {order.items} items
                </Typography>
              </Box>
              <Box textAlign="right">
                <Typography variant="body2" sx={{ fontWeight: 600 }}>
                  {order.time}
                </Typography>
                <Typography
                  variant="caption"
                  sx={{
                    color: order.status === 'preparing' ? '#ff9800' : '#4caf50',
                    textTransform: 'capitalize',
                  }}
                >
                  {order.status}
                </Typography>
              </Box>
            </Box>
          ))}
        </CardContent>
      </Card>
      
      <Box textAlign="center" sx={{ mt: 4 }}>
        <Typography variant="body1" color="text.secondary">
          Complete chef interface with order management and kitchen controls.
          <br />
          <strong>Full implementation coming soon!</strong>
        </Typography>
      </Box>
    </Container>
  );
};

export default ChefDashboard;
