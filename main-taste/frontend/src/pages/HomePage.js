import React from 'react';
import { 
  Container, 
  Typography, 
  Button, 
  Grid, 
  Card, 
  CardContent, 
  CardMedia, 
  Box,
  Chip
} from '@mui/material';
import { 
  Restaurant, 
  Schedule, 
  LocalOffer, 
  QrCodeScanner,
  TrendingUp,
  Star
} from '@mui/icons-material';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const HomePage = () => {
  const features = [
    {
      icon: <QrCodeScanner sx={{ fontSize: 40 }} />,
      title: 'QR Code Ordering',
      description: 'Scan table QR code for instant menu access and contactless ordering'
    },
    {
      icon: <Schedule sx={{ fontSize: 40 }} />,
      title: 'Real-time Tracking',
      description: 'Track your order status in real-time from kitchen to your table'
    },
    {
      icon: <LocalOffer sx={{ fontSize: 40 }} />,
      title: 'Special Offers',
      description: 'Enjoy exclusive deals and personalized recommendations'
    },
    {
      icon: <Restaurant sx={{ fontSize: 40 }} />,
      title: 'Multiple Dining Options',
      description: 'Dine-in, takeaway, and pre-order options available'
    }
  ];

  const trendingDishes = [
    {
      id: 1,
      name: 'Signature Burger',
      price: 12.99,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=300',
      category: 'Main Course',
      isSpecial: true
    },
    {
      id: 2,
      name: 'Margherita Pizza',
      price: 14.99,
      rating: 4.7,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=300',
      category: 'Main Course',
      isSpecial: false
    },
    {
      id: 3,
      name: 'Caesar Salad',
      price: 8.99,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1551248429-40975aa4de74?w=300',
      category: 'Salads',
      isSpecial: false
    }
  ];

  return (
    <Box>
      {/* Hero Section */}
      <Box
        sx={{
          background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
          color: 'white',
          py: { xs: 8, md: 12 },
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <Typography
              variant="h2"
              component="h1"
              gutterBottom
              sx={{
                fontWeight: 700,
                fontSize: { xs: '2.5rem', md: '3.5rem' },
                mb: 3,
              }}
            >
              Welcome to Main_Taste
            </Typography>
            <Typography
              variant="h5"
              sx={{
                mb: 4,
                opacity: 0.9,
                fontSize: { xs: '1.2rem', md: '1.5rem' },
              }}
            >
              Smart Restaurant Management System for the Digital Age
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
              <Button
                variant="contained"
                size="large"
                component={Link}
                to="/menu"
                sx={{
                  backgroundColor: 'white',
                  color: 'primary.main',
                  '&:hover': {
                    backgroundColor: 'grey.100',
                  },
                }}
              >
                View Menu
              </Button>
              <Button
                variant="outlined"
                size="large"
                component={Link}
                to="/qr-scanner"
                sx={{
                  borderColor: 'white',
                  color: 'white',
                  '&:hover': {
                    borderColor: 'white',
                    backgroundColor: 'rgba(255, 255, 255, 0.1)',
                  },
                }}
              >
                Scan QR Code
              </Button>
            </Box>
          </motion.div>
        </Container>
      </Box>

      {/* Features Section */}
      <Container maxWidth="lg" sx={{ py: 8 }}>
        <Typography
          variant="h3"
          component="h2"
          textAlign="center"
          gutterBottom
          sx={{ mb: 6, fontWeight: 600 }}
        >
          Why Choose Main_Taste?
        </Typography>
        
        <Grid container spacing={4}>
          {features.map((feature, index) => (
            <Grid item xs={12} sm={6} md={3} key={index}>
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Card
                  sx={{
                    height: '100%',
                    textAlign: 'center',
                    p: 3,
                    transition: 'transform 0.3s ease',
                    '&:hover': {
                      transform: 'translateY(-8px)',
                    },
                  }}
                >
                  <Box sx={{ color: 'primary.main', mb: 2 }}>
                    {feature.icon}
                  </Box>
                  <Typography variant="h6" gutterBottom sx={{ fontWeight: 600 }}>
                    {feature.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {feature.description}
                  </Typography>
                </Card>
              </motion.div>
            </Grid>
          ))}
        </Grid>
      </Container>

      {/* Trending Dishes Section */}
      <Box sx={{ backgroundColor: 'background.default', py: 8 }}>
        <Container maxWidth="lg">
          <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', mb: 6 }}>
            <TrendingUp sx={{ color: 'primary.main', mr: 1 }} />
            <Typography
              variant="h3"
              component="h2"
              textAlign="center"
              sx={{ fontWeight: 600 }}
            >
              Trending Dishes
            </Typography>
          </Box>
          
          <Grid container spacing={4}>
            {trendingDishes.map((dish) => (
              <Grid item xs={12} sm={6} md={4} key={dish.id}>
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.6 }}
                >
                  <Card
                    sx={{
                      height: '100%',
                      transition: 'transform 0.3s ease',
                      '&:hover': {
                        transform: 'scale(1.02)',
                      },
                    }}
                  >
                    <CardMedia
                      component="img"
                      height="200"
                      image={dish.image}
                      alt={dish.name}
                    />
                    <CardContent>
                      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {dish.name}
                        </Typography>
                        {dish.isSpecial && (
                          <Chip
                            label="Special"
                            color="primary"
                            size="small"
                          />
                        )}
                      </Box>
                      
                      <Box sx={{ display: 'flex', alignItems: 'center', mb: 1 }}>
                        <Star sx={{ color: '#ffc107', fontSize: 16, mr: 0.5 }} />
                        <Typography variant="body2" color="text.secondary">
                          {dish.rating} • {dish.category}
                        </Typography>
                      </Box>
                      
                      <Typography
                        variant="h6"
                        color="primary"
                        sx={{ fontWeight: 600 }}
                      >
                        ${dish.price}
                      </Typography>
                    </CardContent>
                  </Card>
                </motion.div>
              </Grid>
            ))}
          </Grid>
          
          <Box sx={{ textAlign: 'center', mt: 4 }}>
            <Button
              variant="contained"
              size="large"
              component={Link}
              to="/menu"
            >
              View Full Menu
            </Button>
          </Box>
        </Container>
      </Box>

      {/* CTA Section */}
      <Box
        sx={{
          backgroundColor: 'primary.main',
          color: 'white',
          py: 8,
          textAlign: 'center',
        }}
      >
        <Container maxWidth="md">
          <Typography
            variant="h3"
            gutterBottom
            sx={{ fontWeight: 600, mb: 3 }}
          >
            Ready to Experience the Future of Dining?
          </Typography>
          <Typography
            variant="h6"
            sx={{ mb: 4, opacity: 0.9 }}
          >
            Join thousands of satisfied customers who have revolutionized their dining experience
          </Typography>
          <Button
            variant="contained"
            size="large"
            component={Link}
            to="/register"
            sx={{
              backgroundColor: 'white',
              color: 'primary.main',
              '&:hover': {
                backgroundColor: 'grey.100',
              },
            }}
          >
            Get Started Today
          </Button>
        </Container>
      </Box>
    </Box>
  );
};

export default HomePage;
