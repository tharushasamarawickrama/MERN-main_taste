import React, { useState, useEffect, useContext } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Button,
  CircularProgress,
  Alert,
  Divider,
  List,
  ListItem,
  ListItemText
} from '@mui/material';
import { 
  Restaurant as RestaurantIcon,
  Schedule as ScheduleIcon,
  Payment as PaymentIcon,
  Star as StarIcon 
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';

const OrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { user, token } = useContext(AuthContext);

  useEffect(() => {
    if (user) {
      fetchOrders();
    }
  }, [user, token]);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('http://localhost:5000/api/orders', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      
      if (data.success) {
        // Ensure we always set an array
        const ordersData = data.data?.orders || data.data || [];
        setOrders(Array.isArray(ordersData) ? ordersData : []);
      } else {
        setError(data.message || 'Failed to fetch orders');
        setOrders([]); // Set empty array on error
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      setError('Failed to connect to server');
      setOrders([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      confirmed: 'info',
      preparing: 'secondary',
      ready: 'success',
      served: 'success',
      'picked-up': 'success',
      completed: 'success',
      cancelled: 'error'
    };
    return colors[status] || 'default';
  };

  const getPaymentStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      paid: 'success',
      failed: 'error',
      refunded: 'info'
    };
    return colors[status] || 'default';
  };

  const formatPrice = (price) => {
    return `$${price.toFixed(2)}`;
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="info">
          Please log in to view your orders.
        </Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading your orders...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center" sx={{ mb: 4 }}>
        <Typography variant="h3" gutterBottom>
          📋 Your Orders
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Track your current orders and view order history
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {(orders && orders.length === 0) ? (
        <Box textAlign="center" sx={{ py: 8 }}>
          <RestaurantIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No orders found
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Start by browsing our menu and placing your first order!
          </Typography>
          <Button 
            variant="contained" 
            sx={{ mt: 2 }}
            href="/menu"
          >
            Browse Menu
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {(orders && Array.isArray(orders)) ? orders.map((order) => (
            <Grid item xs={12} key={order._id}>
              <Card sx={{ width: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                    <Box>
                      <Typography variant="h6" gutterBottom>
                        Order #{order.orderNumber}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        {formatDate(order.createdAt)}
                      </Typography>
                    </Box>
                    <Box sx={{ textAlign: 'right' }}>
                      <Chip 
                        label={order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                        color={getStatusColor(order.status)}
                        sx={{ mb: 1 }}
                      />
                      <br />
                      <Chip 
                        label={`Payment: ${order.paymentStatus}`}
                        color={getPaymentStatusColor(order.paymentStatus)}
                        size="small"
                      />
                    </Box>
                  </Box>

                  <Divider sx={{ my: 2 }} />

                  <Grid container spacing={3}>
                    <Grid item xs={12} md={6}>
                      <Typography variant="subtitle1" gutterBottom>
                        <RestaurantIcon sx={{ fontSize: 18, mr: 1, verticalAlign: 'text-bottom' }} />
                        Order Details
                      </Typography>
                      
                      <List dense>
                        {order.items?.map((item, index) => (
                          <ListItem key={index} sx={{ px: 0 }}>
                            <ListItemText
                              primary={`${item.quantity}x ${item.menuItem?.name || 'Menu Item'}`}
                              secondary={item.specialInstructions || ''}
                            />
                            <Typography variant="body2">
                              {formatPrice(item.price * item.quantity)}
                            </Typography>
                          </ListItem>
                        ))}
                      </List>

                      <Box sx={{ mt: 2, p: 2, backgroundColor: 'background.default', borderRadius: 1 }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="body2">Subtotal:</Typography>
                          <Typography variant="body2">{formatPrice(order.pricing?.subtotal || 0)}</Typography>
                        </Box>
                        {order.pricing?.tax > 0 && (
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="body2">Tax:</Typography>
                            <Typography variant="body2">{formatPrice(order.pricing.tax)}</Typography>
                          </Box>
                        )}
                        {order.pricing?.discount > 0 && (
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                            <Typography variant="body2" color="success.main">Discount:</Typography>
                            <Typography variant="body2" color="success.main">-{formatPrice(order.pricing.discount)}</Typography>
                          </Box>
                        )}
                        <Divider sx={{ my: 1 }} />
                        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                          <Typography variant="subtitle1" fontWeight="bold">Total:</Typography>
                          <Typography variant="subtitle1" fontWeight="bold">{formatPrice(order.pricing?.total || 0)}</Typography>
                        </Box>
                      </Box>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Typography variant="subtitle1" gutterBottom>
                        <ScheduleIcon sx={{ fontSize: 18, mr: 1, verticalAlign: 'text-bottom' }} />
                        Order Information
                      </Typography>
                      
                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">Order Type:</Typography>
                        <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                          {order.orderType?.replace('-', ' ')}
                        </Typography>
                      </Box>

                      {order.tableNumber && (
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">Table Number:</Typography>
                          <Typography variant="body1">Table {order.tableNumber}</Typography>
                        </Box>
                      )}

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">Estimated Prep Time:</Typography>
                        <Typography variant="body1">{order.estimatedPrepTime} minutes</Typography>
                      </Box>

                      {order.specialRequests && (
                        <Box sx={{ mb: 2 }}>
                          <Typography variant="body2" color="text.secondary">Special Requests:</Typography>
                          <Typography variant="body1">{order.specialRequests}</Typography>
                        </Box>
                      )}

                      <Box sx={{ mb: 2 }}>
                        <Typography variant="body2" color="text.secondary">
                          <PaymentIcon sx={{ fontSize: 16, mr: 0.5, verticalAlign: 'text-bottom' }} />
                          Payment Method:
                        </Typography>
                        <Typography variant="body1" sx={{ textTransform: 'capitalize' }}>
                          {order.paymentMethod}
                        </Typography>
                      </Box>

                      {order.rating && (
                        <Box sx={{ p: 2, backgroundColor: 'success.light', borderRadius: 1, mt: 2 }}>
                          <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                            <StarIcon sx={{ color: 'gold', mr: 1 }} />
                            <Typography variant="subtitle2">
                              Your Rating: {order.rating}/5
                            </Typography>
                          </Box>
                          {order.review && (
                            <Typography variant="body2">
                              "{order.review}"
                            </Typography>
                          )}
                        </Box>
                      )}
                    </Grid>
                  </Grid>

                  {order.status === 'completed' && !order.rating && (
                    <Box sx={{ mt: 3, textAlign: 'center' }}>
                      <Button variant="outlined" color="primary">
                        Rate this Order
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )) : (
            <Grid item xs={12}>
              <Alert severity="warning">
                Unable to load orders. Please refresh the page.
              </Alert>
            </Grid>
          )}
        </Grid>
      )}

      {/* Statistics */}
      {(orders && Array.isArray(orders) && orders.length > 0) && (
        <Box sx={{ mt: 4, p: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h6" textAlign="center" gutterBottom>
            📊 Your Order Statistics
          </Typography>
          <Grid container spacing={2} textAlign="center">
            <Grid item xs={12} sm={4}>
              <Typography variant="h4" color="primary">{orders.length}</Typography>
              <Typography variant="body2" color="text.secondary">Total Orders</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="h4" color="success.main">
                {orders.filter(o => o.status === 'completed').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">Completed</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="h4" color="info.main">
                {orders.filter(o => ['pending', 'confirmed', 'preparing'].includes(o.status)).length}
              </Typography>
              <Typography variant="body2" color="text.secondary">Active Orders</Typography>
            </Grid>
          </Grid>
        </Box>
      )}
    </Container>
  );
};

export default OrdersPage;
