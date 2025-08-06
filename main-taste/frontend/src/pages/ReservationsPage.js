import React, { useState, useEffect, useContext, useCallback } from 'react';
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
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import { 
  EventSeat as EventSeatIcon,
  AccessTime as AccessTimeIcon,
  Group as GroupIcon,
  Add as AddIcon 
} from '@mui/icons-material';
import { AuthContext } from '../context/AuthContext';

const ReservationsPage = () => {
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const { user, token } = useContext(AuthContext);

  const fetchReservations = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      const response = await fetch('http://localhost:5000/api/reservations', {
        headers: {
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        }
      });

      const data = await response.json();
      
      if (data.success) {
        // Ensure we always set an array
        const reservationsData = data.data?.reservations || data.data || [];
        setReservations(Array.isArray(reservationsData) ? reservationsData : []);
      } else {
        setError(data.message || 'Failed to fetch reservations');
        setReservations([]); // Set empty array on error
      }
    } catch (error) {
      console.error('Error fetching reservations:', error);
      setError('Failed to connect to server');
      setReservations([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, [token]);

  useEffect(() => {
    if (user) {
      fetchReservations();
    }
  }, [user, fetchReservations]);

  const getStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      confirmed: 'success',
      cancelled: 'error',
      completed: 'info',
      'no-show': 'error'
    };
    return colors[status] || 'default';
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return timeString;
  };

  const isUpcoming = (reservationDate, timeSlot) => {
    const now = new Date();
    const reservationDateTime = new Date(reservationDate);
    const [hours, minutes] = timeSlot.split(':');
    reservationDateTime.setHours(parseInt(hours), parseInt(minutes));
    return reservationDateTime > now;
  };

  if (!user) {
    return (
      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Alert severity="info">
          Please log in to view your reservations.
        </Alert>
      </Container>
    );
  }

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading your reservations...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
        <Box>
          <Typography variant="h3" gutterBottom>
            📅 Your Reservations
          </Typography>
          <Typography variant="h6" color="text.secondary">
            Manage your table reservations
          </Typography>
        </Box>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => setOpenDialog(true)}
          size="large"
        >
          New Reservation
        </Button>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {reservations.length === 0 ? (
        <Box textAlign="center" sx={{ py: 8 }}>
          <EventSeatIcon sx={{ fontSize: 64, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h6" color="text.secondary">
            No reservations found
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
            Book your first table reservation with us!
          </Typography>
          <Button 
            variant="contained" 
            startIcon={<AddIcon />}
            onClick={() => setOpenDialog(true)}
          >
            Make Reservation
          </Button>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {(reservations && Array.isArray(reservations)) ? reservations.map((reservation) => (
            <Grid item xs={12} md={6} key={reservation._id}>
              <Card sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 2 }}>
                    <Typography variant="h6" gutterBottom>
                      Reservation #{reservation.reservationNumber}
                    </Typography>
                    <Chip 
                      label={reservation.status.charAt(0).toUpperCase() + reservation.status.slice(1)}
                      color={getStatusColor(reservation.status)}
                    />
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <AccessTimeIcon sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body1">
                        {formatDate(reservation.reservationDate)} at {formatTime(reservation.timeSlot)}
                      </Typography>
                    </Box>

                    <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                      <GroupIcon sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                      <Typography variant="body1">
                        Party of {reservation.partySize}
                      </Typography>
                    </Box>

                    {reservation.tableNumber && (
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <EventSeatIcon sx={{ fontSize: 18, mr: 1, color: 'text.secondary' }} />
                        <Typography variant="body1">
                          Table {reservation.tableNumber}
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Customer:</Typography>
                    <Typography variant="body1">{reservation.customerName}</Typography>
                  </Box>

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Contact:</Typography>
                    <Typography variant="body1">{reservation.customerPhone}</Typography>
                    <Typography variant="body2">{reservation.customerEmail}</Typography>
                  </Box>

                  {reservation.specialRequests && (
                    <Box sx={{ mb: 2 }}>
                      <Typography variant="body2" color="text.secondary">Special Requests:</Typography>
                      <Typography variant="body1">{reservation.specialRequests}</Typography>
                    </Box>
                  )}

                  <Box sx={{ mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">Created:</Typography>
                    <Typography variant="body2">
                      {new Date(reservation.createdAt).toLocaleDateString()}
                    </Typography>
                  </Box>

                  {isUpcoming(reservation.reservationDate, reservation.timeSlot) && reservation.status === 'confirmed' && (
                    <Box sx={{ backgroundColor: 'success.light', p: 2, borderRadius: 1, mb: 2 }}>
                      <Typography variant="body2" color="success.dark">
                        ✅ Confirmed - See you soon!
                      </Typography>
                    </Box>
                  )}

                  {reservation.status === 'pending' && (
                    <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                      <Button variant="outlined" size="small" color="error">
                        Cancel
                      </Button>
                      <Button variant="outlined" size="small">
                        Modify
                      </Button>
                    </Box>
                  )}
                </CardContent>
              </Card>
            </Grid>
          )) : (
            <Grid item xs={12}>
              <Alert severity="warning">
                Unable to load reservations. Please refresh the page.
              </Alert>
            </Grid>
          )}
        </Grid>
      )}

      {/* Statistics */}
      {(reservations && Array.isArray(reservations) && reservations.length > 0) && (
        <Box sx={{ mt: 4, p: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
          <Typography variant="h6" textAlign="center" gutterBottom>
            📊 Reservation Statistics
          </Typography>
          <Grid container spacing={2} textAlign="center">
            <Grid item xs={12} sm={4}>
              <Typography variant="h4" color="primary">{reservations.length}</Typography>
              <Typography variant="body2" color="text.secondary">Total Reservations</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="h4" color="success.main">
                {reservations.filter(r => r.status === 'confirmed').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">Confirmed</Typography>
            </Grid>
            <Grid item xs={12} sm={4}>
              <Typography variant="h4" color="warning.main">
                {reservations.filter(r => r.status === 'pending').length}
              </Typography>
              <Typography variant="body2" color="text.secondary">Pending</Typography>
            </Grid>
          </Grid>
        </Box>
      )}

      {/* New Reservation Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Make a New Reservation</DialogTitle>
        <DialogContent>
          <Alert severity="info" sx={{ mb: 2 }}>
            Reservation booking functionality coming soon! For now, please call us at (555) 123-4567.
          </Alert>
          <TextField
            fullWidth
            label="Date"
            type="date"
            sx={{ mb: 2 }}
            InputLabelProps={{ shrink: true }}
          />
          <FormControl fullWidth sx={{ mb: 2 }}>
            <InputLabel>Time</InputLabel>
            <Select label="Time">
              <MenuItem value="18:00">6:00 PM</MenuItem>
              <MenuItem value="19:00">7:00 PM</MenuItem>
              <MenuItem value="20:00">8:00 PM</MenuItem>
            </Select>
          </FormControl>
          <TextField
            fullWidth
            label="Party Size"
            type="number"
            sx={{ mb: 2 }}
          />
          <TextField
            fullWidth
            label="Special Requests"
            multiline
            rows={3}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            Request Reservation
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ReservationsPage;
