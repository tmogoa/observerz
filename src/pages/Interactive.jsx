import React from 'react';
import { 
  Container, 
  Typography, 
  Box, 
  Paper,
  Divider,
  Stack,
  Chip
} from '@mui/material';
import ShowChartIcon from '@mui/icons-material/ShowChart';
import CloudIcon from '@mui/icons-material/Cloud';
import ObserverDemo from '../components/Observerdemo.jsx';
import WeatherObserverDemo from '../components/Weatherobserverdemo.jsx';
import Headline from "../components/LandingPage/Headline";

function Interactive() {
  return (
    <Container maxWidth="xl">
      <Box sx={{ my: 4 }}>
        <Headline
          text="Observer Pattern - Interactive Demos"
          />
        <Typography variant="body1" color="text.secondary" paragraph>
          Explore the Observer Pattern through real-world examples. Each demo shows how a Subject 
          broadcasts changes to multiple Observers that react independently.
        </Typography>

        {/* Stock Market Demo */}
        <Paper elevation={3} sx={{ mt: 4, p: 3 }} id="stock-demo">
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
            <ShowChartIcon sx={{ fontSize: 32, color: 'primary.main' }} />
            <Typography variant="h4">Stock Market Dashboard</Typography>
            <Chip label="Demo 1" color="primary" />
          </Stack>
          <Divider sx={{ mb: 3 }} />
          <ObserverDemo />
        </Paper>

        {/* Weather Monitoring Demo */}
        <Paper elevation={3} sx={{ mt: 4, p: 3 }} id="weather-demo">
          <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 2 }}>
            <CloudIcon sx={{ fontSize: 32, color: 'info.main' }} />
            <Typography variant="h4">Weather Monitoring System</Typography>
            <Chip label="Demo 2" color="info" />
          </Stack>
          <Divider sx={{ mb: 3 }} />
          <WeatherObserverDemo />
        </Paper>
      </Box>
    </Container>
  );
}

export default Interactive;