import React, { useState, useEffect, useCallback } from 'react';
import {
  Container,
  Typography,
  Box,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Chip,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  CircularProgress,
  Alert
} from '@mui/material';
import { Add as AddIcon, Star as StarIcon } from '@mui/icons-material';

const MenuPage = () => {
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('');
  const [sortBy, setSortBy] = useState('name');

  // Fetch menu items
  const fetchMenuItems = useCallback(async () => {
    try {
      setLoading(true);
      setError('');
      let url = `http://localhost:5000/api/menu?isAvailable=all&sortBy=${sortBy}`;
      if (categoryFilter) {
        url += `&category=${categoryFilter}`;
      }
      if (searchTerm) {
        url += `&search=${searchTerm}`;
      }

      const response = await fetch(url);
      const data = await response.json();

      if (data.success) {
        // Ensure we always set an array
        const menuData = data.data?.menuItems || data.data || [];
        setMenuItems(Array.isArray(menuData) ? menuData : []);
      } else {
        setError('Failed to fetch menu items');
        setMenuItems([]); // Set empty array on error
      }
    } catch (error) {
      console.error('Error fetching menu:', error);
      setError('Failed to connect to server');
      setMenuItems([]); // Set empty array on error
    } finally {
      setLoading(false);
    }
  }, [categoryFilter, sortBy, searchTerm]);

  useEffect(() => {
    fetchMenuItems();
  }, [fetchMenuItems]);

  const handleSearch = () => {
    fetchMenuItems();
  };

  const formatPrice = (price) => {
    return `$${price.toFixed(2)}`;
  };

  const getDietaryChips = (dietary) => {
    const colors = {
      vegetarian: 'success',
      vegan: 'success',
      'gluten-free': 'warning',
      'dairy-free': 'info',
      'nut-free': 'secondary'
    };

    return dietary?.map((diet) => (
      <Chip 
        key={diet}
        label={diet}
        size="small"
        color={colors[diet] || 'default'}
        sx={{ mr: 0.5, mb: 0.5 }}
      />
    ));
  };

  const getSpiceLevelColor = (level) => {
    const colors = {
      mild: 'success',
      medium: 'warning',
      hot: 'error',
      'extra-hot': 'error'
    };
    return colors[level] || 'default';
  };

  if (loading) {
    return (
      <Container maxWidth="lg" sx={{ py: 4, textAlign: 'center' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ mt: 2 }}>
          Loading menu...
        </Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center" sx={{ mb: 4 }}>
        <Typography variant="h3" gutterBottom>
          🍽️ Our Menu
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Delicious dishes crafted with care
        </Typography>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      {/* Filters */}
      <Box sx={{ mb: 4 }}>
        <Grid container spacing={2} alignItems="center">
          <Grid item xs={12} sm={4}>
            <TextField
              fullWidth
              label="Search menu..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth>
              <InputLabel>Category</InputLabel>
              <Select
                value={categoryFilter}
                label="Category"
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                <MenuItem value="">All Categories</MenuItem>
                <MenuItem value="appetizers">Appetizers</MenuItem>
                <MenuItem value="main-course">Main Course</MenuItem>
                <MenuItem value="desserts">Desserts</MenuItem>
                <MenuItem value="beverages">Beverages</MenuItem>
                <MenuItem value="salads">Salads</MenuItem>
                <MenuItem value="soups">Soups</MenuItem>
                <MenuItem value="sides">Sides</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth>
              <InputLabel>Sort By</InputLabel>
              <Select
                value={sortBy}
                label="Sort By"
                onChange={(e) => setSortBy(e.target.value)}
              >
                <MenuItem value="name">Name</MenuItem>
                <MenuItem value="price">Price</MenuItem>
                <MenuItem value="category">Category</MenuItem>
                <MenuItem value="prepTime">Prep Time</MenuItem>
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={2}>
            <Button
              fullWidth
              variant="contained"
              onClick={handleSearch}
              sx={{ height: '56px' }}
            >
              Search
            </Button>
          </Grid>
        </Grid>
      </Box>

      {/* Menu Items */}
      {(menuItems && menuItems.length === 0) ? (
        <Box textAlign="center" sx={{ py: 8 }}>
          <Typography variant="h6" color="text.secondary">
            No menu items found
          </Typography>
        </Box>
      ) : (
        <Grid container spacing={3}>
          {(menuItems && Array.isArray(menuItems)) ? menuItems.map((item) => (
            <Grid item xs={12} sm={6} md={4} key={item._id}>
              <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                {item.images && item.images.length > 0 && (
                  <CardMedia
                    component="img"
                    height="200"
                    image={item.images[0].url || '/api/placeholder/400/200'}
                    alt={item.name}
                  />
                )}
                
                <CardContent sx={{ flexGrow: 1 }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                    <Typography variant="h6" component="h3">
                      {item.name}
                    </Typography>
                    {item.isSpecial && (
                      <Chip label="Special" color="error" size="small" />
                    )}
                    {item.isTrending && (
                      <Chip label="Trending" color="primary" size="small" />
                    )}
                  </Box>

                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                    {item.description}
                  </Typography>

                  <Box sx={{ mb: 2 }}>
                    {getDietaryChips(item.dietary)}
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="h6" color="primary">
                      {formatPrice(item.price)}
                    </Typography>
                    
                    {item.spiceLevel && item.spiceLevel !== 'mild' && (
                      <Chip 
                        label={`🌶️ ${item.spiceLevel}`}
                        size="small"
                        color={getSpiceLevelColor(item.spiceLevel)}
                      />
                    )}
                  </Box>

                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                    <Typography variant="body2" color="text.secondary">
                      Prep time: {item.prepTime} min
                    </Typography>
                    
                    {item.ratings && item.ratings.count > 0 && (
                      <Box sx={{ display: 'flex', alignItems: 'center' }}>
                        <StarIcon sx={{ fontSize: 16, color: 'gold' }} />
                        <Typography variant="body2" sx={{ ml: 0.5 }}>
                          {item.ratings.average.toFixed(1)} ({item.ratings.count})
                        </Typography>
                      </Box>
                    )}
                  </Box>

                  <Button
                    fullWidth
                    variant="contained"
                    startIcon={<AddIcon />}
                    disabled={!item.isAvailable}
                  >
                    {item.isAvailable ? 'Add to Cart' : 'Unavailable'}
                  </Button>
                </CardContent>
              </Card>
            </Grid>
          )) : (
            <Grid item xs={12}>
              <Alert severity="warning">
                Unable to load menu items. Please refresh the page.
              </Alert>
            </Grid>
          )}
        </Grid>
      )}

      {/* Stats */}
      <Box sx={{ mt: 4, p: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h6" textAlign="center">
          📊 Menu Statistics
        </Typography>
        <Typography variant="body2" textAlign="center" color="text.secondary">
          Showing {(menuItems && Array.isArray(menuItems)) ? menuItems.length : 0} delicious menu items
        </Typography>
      </Box>
    </Container>
  );
};

export default MenuPage;
