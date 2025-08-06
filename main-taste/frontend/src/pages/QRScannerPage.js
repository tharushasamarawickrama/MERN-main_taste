import React, { useState } from 'react';
import {
  Container,
  Typography,
  Box,
  Card,
  CardContent,
  Grid,
  Button,
  Alert,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Divider
} from '@mui/material';
import { 
  QrCodeScanner as QrIcon,
  Restaurant as RestaurantIcon,
  ShoppingCart as CartIcon,
  EventSeat as TableIcon,
  RateReview as ReviewIcon,
  Wifi as WifiIcon,
  Event as EventIcon
} from '@mui/icons-material';

const QRScannerPage = () => {
  const [scanResult, setScanResult] = useState('');
  const [showResult, setShowResult] = useState(false);

  const qrCodeSamples = [
    {
      title: "Menu QR Code",
      description: "Scan to view our complete menu",
      icon: <RestaurantIcon />,
      url: "http://localhost:3000/menu",
      color: "primary"
    },
    {
      title: "Order QR Code", 
      description: "Scan to place an online order",
      icon: <CartIcon />,
      url: "http://localhost:3000/order",
      color: "success"
    },
    {
      title: "Table QR Codes",
      description: "Scan from your table to order",
      icon: <TableIcon />,
      url: "http://localhost:3000/table/1",
      color: "info"
    },
    {
      title: "Reservations QR Code",
      description: "Scan to make a table reservation",
      icon: <EventIcon />,
      url: "http://localhost:3000/reservations",
      color: "warning"
    },
    {
      title: "Reviews QR Code",
      description: "Scan to leave a review",
      icon: <ReviewIcon />,
      url: "http://localhost:3000/reviews",
      color: "secondary"
    },
    {
      title: "WiFi QR Code",
      description: "Scan to connect to restaurant WiFi",
      icon: <WifiIcon />,
      url: "WIFI:T:WPA;S:MainTaste_WiFi;P:taste123;H:false;",
      color: "info"
    }
  ];

  const handleSimulateScan = (url) => {
    setScanResult(url);
    setShowResult(true);
    
    // If it's a URL, try to navigate
    if (url.startsWith('http://')) {
      setTimeout(() => {
        window.open(url, '_blank');
      }, 1000);
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Box textAlign="center" sx={{ mb: 4 }}>
        <Typography variant="h3" gutterBottom>
          📱 QR Code Scanner
        </Typography>
        <Typography variant="h6" color="text.secondary">
          Scan QR codes for quick access to restaurant features
        </Typography>
      </Box>

      <Alert severity="info" sx={{ mb: 4 }}>
        <Typography variant="body1">
          <strong>QR Code Scanner Demo</strong><br />
          In a real implementation, this would use your device's camera to scan QR codes. 
          For now, click the buttons below to simulate scanning different QR codes.
        </Typography>
      </Alert>

      {showResult && (
        <Alert severity="success" sx={{ mb: 4 }}>
          <Typography variant="h6" gutterBottom>Scan Result:</Typography>
          <Typography variant="body1" sx={{ wordBreak: 'break-all' }}>
            {scanResult}
          </Typography>
        </Alert>
      )}

      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Box textAlign="center" sx={{ mb: 3 }}>
                <QrIcon sx={{ fontSize: 64, color: 'primary.main', mb: 2 }} />
                <Typography variant="h5" gutterBottom>
                  QR Code Scanner
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Point your camera at a QR code to scan
                </Typography>
              </Box>
              
              <Button
                fullWidth
                variant="contained"
                size="large"
                startIcon={<QrIcon />}
                sx={{ mb: 2 }}
              >
                Start Camera Scanner
              </Button>
              
              <Typography variant="body2" color="text.secondary" textAlign="center">
                Camera scanner functionality would be implemented here using a library like react-qr-scanner
              </Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={6}>
          <Card sx={{ height: '100%' }}>
            <CardContent>
              <Typography variant="h5" gutterBottom>
                Available QR Codes
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Try scanning these QR codes around the restaurant
              </Typography>
              
              <List>
                {qrCodeSamples.map((sample, index) => (
                  <React.Fragment key={index}>
                    <ListItem>
                      <ListItemIcon>
                        <Box color={`${sample.color}.main`}>
                          {sample.icon}
                        </Box>
                      </ListItemIcon>
                      <ListItemText
                        primary={sample.title}
                        secondary={sample.description}
                      />
                      <Button
                        variant="outlined"
                        size="small"
                        onClick={() => handleSimulateScan(sample.url)}
                      >
                        Simulate Scan
                      </Button>
                    </ListItem>
                    {index < qrCodeSamples.length - 1 && <Divider />}
                  </React.Fragment>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      <Box sx={{ mt: 4, p: 3, backgroundColor: 'background.paper', borderRadius: 2 }}>
        <Typography variant="h6" textAlign="center" gutterBottom>
          📍 QR Code Locations
        </Typography>
        <Grid container spacing={2} textAlign="center">
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" color="primary">Table QR Codes</Typography>
            <Typography variant="body2" color="text.secondary">
              Located on each table for easy ordering
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" color="success.main">Menu QR Code</Typography>
            <Typography variant="body2" color="text.secondary">
              At entrance and throughout restaurant
            </Typography>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Typography variant="subtitle1" color="info.main">WiFi QR Code</Typography>
            <Typography variant="body2" color="text.secondary">
              Near reception for easy connection
            </Typography>
          </Grid>
        </Grid>
      </Box>

      <Box sx={{ mt: 3, textAlign: 'center' }}>
        <Button
          variant="outlined"
          href="/public/qr-codes.html"
          target="_blank"
          size="large"
        >
          View All Generated QR Codes
        </Button>
      </Box>
    </Container>
  );
};

export default QRScannerPage;
