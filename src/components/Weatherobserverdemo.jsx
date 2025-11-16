import React, { useState, useEffect, useRef } from "react";
import {
  Grid,
  Container,
  Typography,
  Box,
  Paper,
  Stack,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Alert,
  Card,
  CardContent,
  Divider,
  Switch,
  FormControlLabel,
  Badge,
  Collapse,
  Button,
  LinearProgress,
} from "@mui/material";
import CloudIcon from "@mui/icons-material/Cloud";
import WbSunnyIcon from "@mui/icons-material/WbSunny";
import ThunderstormIcon from "@mui/icons-material/Thunderstorm";
import AcUnitIcon from "@mui/icons-material/AcUnit";
import DeviceThermostatIcon from "@mui/icons-material/DeviceThermostat";
import WaterDropIcon from "@mui/icons-material/WaterDrop";
import AirIcon from "@mui/icons-material/Air";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import HomeIcon from "@mui/icons-material/Home";
import PhoneAndroidIcon from "@mui/icons-material/PhoneAndroid";
import AgricultureIcon from "@mui/icons-material/Agriculture";
import CodeIcon from "@mui/icons-material/Code";
import SensorsIcon from "@mui/icons-material/Sensors";
import SpeedIcon from "@mui/icons-material/Speed";
import CompressIcon from "@mui/icons-material/Compress";

// Weather Station Component (displays current conditions)
const WeatherStationDisplay = ({ weather }) => {
  const getWeatherIcon = (condition) => {
    switch (condition) {
      case "Sunny":
        return <WbSunnyIcon sx={{ fontSize: 80, color: "#FDB813" }} />;
      case "Cloudy":
        return <CloudIcon sx={{ fontSize: 80, color: "#78909C" }} />;
      case "Rainy":
        return <ThunderstormIcon sx={{ fontSize: 80, color: "#1976D2" }} />;
      case "Snowy":
        return <AcUnitIcon sx={{ fontSize: 80, color: "#00BCD4" }} />;
      default:
        return <CloudIcon sx={{ fontSize: 80 }} />;
    }
  };

  const getBackgroundGradient = (condition) => {
    switch (condition) {
      case "Sunny":
        return "linear-gradient(135deg, #FDB813 0%, #FFD54F 100%)";
      case "Cloudy":
        return "linear-gradient(135deg, #78909C 0%, #B0BEC5 100%)";
      case "Rainy":
        return "linear-gradient(135deg, #1976D2 0%, #42A5F5 100%)";
      case "Snowy":
        return "linear-gradient(135deg, #00BCD4 0%, #80DEEA 100%)";
      default:
        return "linear-gradient(135deg, #90CAF9 0%, #64B5F6 100%)";
    }
  };

  return (
    <Paper
      elevation={6}
      sx={{
        p: 3,
        background: getBackgroundGradient(weather.condition),
        color: "white",
        borderRadius: 3,
      }}
    >
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mb: 2 }}>
        <SensorsIcon sx={{ fontSize: 28 }} />
        <Typography variant="h5" fontWeight="bold">
          Weather Station (Subject)
        </Typography>
      </Stack>

      <Box sx={{ textAlign: "center", my: 3 }}>
        {getWeatherIcon(weather.condition)}
        <Typography variant="h3" fontWeight="bold" sx={{ mt: 2 }}>
          {weather.temperature}°F
        </Typography>
        <Typography variant="h6" sx={{ opacity: 0.9 }}>
          {weather.condition}
        </Typography>
      </Box>

      <Divider sx={{ my: 2, bgcolor: "rgba(255,255,255,0.3)" }} />

      <Grid container spacing={2}>
        <Grid item xs={6}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <WaterDropIcon />
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Humidity
              </Typography>
              <Typography variant="h6">{weather.humidity}%</Typography>
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={6}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <CompressIcon />
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Pressure
              </Typography>
              <Typography variant="h6">{weather.pressure} mb</Typography>
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={6}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <AirIcon />
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                Wind Speed
              </Typography>
              <Typography variant="h6">{weather.windSpeed} mph</Typography>
            </Box>
          </Stack>
        </Grid>
        <Grid item xs={6}>
          <Stack direction="row" alignItems="center" spacing={1}>
            <SpeedIcon />
            <Box>
              <Typography variant="caption" sx={{ opacity: 0.8 }}>
                UV Index
              </Typography>
              <Typography variant="h6">{weather.uvIndex}</Typography>
            </Box>
          </Stack>
        </Grid>
      </Grid>

      <Alert
        severity="info"
        sx={{ mt: 2, bgcolor: "rgba(255,255,255,0.2)", color: "white" }}
      >
        <Typography variant="caption">
          📡 Broadcasting updates every 4 seconds to all observers
        </Typography>
      </Alert>
    </Paper>
  );
};

// Main Component
function WeatherObserverDemo() {
  const [showCode, setShowCode] = useState(false);

  // Weather Station Data (Subject)
  const [weather, setWeather] = useState({
    temperature: 72,
    humidity: 65,
    pressure: 1013,
    windSpeed: 8,
    uvIndex: 5,
    condition: "Sunny",
  });

  // Observer states
  const [observers, setObservers] = useState({
    phoneDisplay: true,
    smartHome: true,
    farmerAlerts: true,
    weatherApp: true,
  });

  // Observer-specific data
  const [phoneNotifications, setPhoneNotifications] = useState([]);
  const [smartHomeActions, setSmartHomeActions] = useState([]);
  const [farmerAlerts, setFarmerAlerts] = useState([]);
  const [weatherForecast, setWeatherForecast] = useState("Stable conditions");

  // Simulate weather changes
  useEffect(() => {
    const interval = setInterval(() => {
      setWeather((prev) => {
        // Random weather changes
        const tempChange = (Math.random() - 0.5) * 4;
        const humidityChange = (Math.random() - 0.5) * 6;
        const pressureChange = (Math.random() - 0.5) * 3;
        const windChange = (Math.random() - 0.5) * 3;

        const newTemp = Math.max(
          40,
          Math.min(95, prev.temperature + tempChange)
        );
        const newHumidity = Math.max(
          20,
          Math.min(100, prev.humidity + humidityChange)
        );
        const newPressure = Math.max(
          990,
          Math.min(1030, prev.pressure + pressureChange)
        );
        const newWind = Math.max(0, Math.min(30, prev.windSpeed + windChange));

        // Determine condition based on readings
        let newCondition = prev.condition;
        if (newHumidity > 80 && newPressure < 1000) {
          newCondition = "Rainy";
        } else if (newTemp < 45) {
          newCondition = "Snowy";
        } else if (newHumidity < 40 && newTemp > 75) {
          newCondition = "Sunny";
        } else if (newHumidity > 60) {
          newCondition = "Cloudy";
        }

        const newWeather = {
          temperature: parseFloat(newTemp.toFixed(1)),
          humidity: Math.round(newHumidity),
          pressure: Math.round(newPressure),
          windSpeed: parseFloat(newWind.toFixed(1)),
          uvIndex:
            newCondition === "Sunny"
              ? Math.max(
                  1,
                  Math.min(11, prev.uvIndex + (Math.random() - 0.5) * 2)
                )
              : Math.max(1, prev.uvIndex - 1),
          condition: newCondition,
        };

        // Notify Phone Display Observer
        if (observers.phoneDisplay) {
          const notification = {
            id: Date.now(),
            message: `Weather Update: ${newCondition}, ${newWeather.temperature}°F`,
            time: new Date().toLocaleTimeString(),
            icon:
              newCondition === "Rainy"
                ? "🌧️"
                : newCondition === "Sunny"
                ? "☀️"
                : newCondition === "Snowy"
                ? "❄️"
                : "☁️",
          };
          setPhoneNotifications((prev) => [notification, ...prev].slice(0, 4));
        }

        // Notify Smart Home Observer
        if (observers.smartHome) {
          const actions = [];
          if (newWeather.temperature > 78) {
            actions.push({
              action: "AC turned ON",
              icon: "❄️",
              time: new Date().toLocaleTimeString(),
            });
          } else if (newWeather.temperature < 68) {
            actions.push({
              action: "Heating turned ON",
              icon: "🔥",
              time: new Date().toLocaleTimeString(),
            });
          }
          if (newWeather.condition === "Rainy" && Math.random() > 0.7) {
            actions.push({
              action: "Windows closed",
              icon: "🪟",
              time: new Date().toLocaleTimeString(),
            });
          }
          if (actions.length > 0) {
            setSmartHomeActions((prev) => [...actions, ...prev].slice(0, 5));
          }
        }

        // Notify Farmer Alert Observer
        if (observers.farmerAlerts) {
          const alerts = [];
          if (newWeather.condition === "Rainy") {
            alerts.push({
              alert: "Irrigation system paused",
              severity: "info",
              icon: "💧",
              time: new Date().toLocaleTimeString(),
            });
          }
          if (newWeather.temperature > 85) {
            alerts.push({
              alert: "Heat warning - check livestock",
              severity: "warning",
              icon: "🌡️",
              time: new Date().toLocaleTimeString(),
            });
          }
          if (newWeather.windSpeed > 20) {
            alerts.push({
              alert: "Strong winds - secure equipment",
              severity: "error",
              icon: "💨",
              time: new Date().toLocaleTimeString(),
            });
          }
          if (alerts.length > 0) {
            setFarmerAlerts((prev) => [...alerts, ...prev].slice(0, 5));
          }
        }

        // Notify Weather App Observer
        if (observers.weatherApp) {
          if (newWeather.pressure < 1000 && newWeather.humidity > 75) {
            setWeatherForecast("Storm approaching - expect heavy rain");
          } else if (newWeather.pressure > 1020 && newWeather.humidity < 50) {
            setWeatherForecast("Clear skies ahead - perfect weather");
          } else if (newWeather.temperature < 50) {
            setWeatherForecast("Cold front moving in - dress warmly");
          } else {
            setWeatherForecast("Stable conditions expected");
          }
        }

        return newWeather;
      });
    }, 4000);

    return () => clearInterval(interval);
  }, [observers]);

  const toggleObserver = (observerName) => {
    setObservers((prev) => ({
      ...prev,
      [observerName]: !prev[observerName],
    }));
  };

  return (
    <Container maxWidth="xl">
      <Box sx={{ my: 4 }}>
        {/* Header */}
        <Stack direction="row" alignItems="center" spacing={2} sx={{ mb: 3 }}>
          <CloudIcon sx={{ fontSize: 40, color: "primary.main" }} />
          <Typography variant="h2">
            Real-Time Weather Monitoring System
          </Typography>
        </Stack>
        <Typography variant="body1" color="text.secondary" paragraph>
          See the Observer Pattern in action with live weather data. The Weather
          Station is the <strong>Subject</strong>, broadcasting changes to
          multiple <strong>Observers</strong> (Phone, Smart Home, Farmer Alerts,
          Weather App) automatically!
        </Typography>

        <Grid container spacing={3}>
          {/* Left Panel: Weather Station & Observer Controls */}
          <Grid item xs={12} container spacing={2}>
            <Grid item xs={6}>
              <WeatherStationDisplay weather={weather} />
            </Grid>

            <Grid item xs={6}>
              <Paper elevation={3} sx={{ p: 2, mt: 2 }}>
                <Typography variant="h6" gutterBottom>
                  Active Observers
                </Typography>
                <Typography variant="caption" color="text.secondary" paragraph>
                  Toggle observers to subscribe/unsubscribe from weather updates
                </Typography>

                <Stack spacing={1.5}>
                  <FormControlLabel
                    control={
                      <Switch
                        checked={observers.phoneDisplay}
                        onChange={() => toggleObserver("phoneDisplay")}
                        color="primary"
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <PhoneAndroidIcon fontSize="small" color="primary" />
                        <Typography variant="body2">
                          Phone Display Observer
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={observers.smartHome}
                        onChange={() => toggleObserver("smartHome")}
                        color="secondary"
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <HomeIcon fontSize="small" color="secondary" />
                        <Typography variant="body2">
                          Smart Home Observer
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={observers.farmerAlerts}
                        onChange={() => toggleObserver("farmerAlerts")}
                        color="success"
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <AgricultureIcon fontSize="small" color="success" />
                        <Typography variant="body2">
                          Farmer Alert Observer
                        </Typography>
                      </Stack>
                    }
                  />
                  <FormControlLabel
                    control={
                      <Switch
                        checked={observers.weatherApp}
                        onChange={() => toggleObserver("weatherApp")}
                        color="info"
                      />
                    }
                    label={
                      <Stack direction="row" alignItems="center" spacing={1}>
                        <CloudIcon fontSize="small" color="info" />
                        <Typography variant="body2">
                          Weather App Observer
                        </Typography>
                      </Stack>
                    }
                  />
                </Stack>

                <Alert severity="warning" sx={{ mt: 2 }}>
                  <Typography variant="caption">
                    When you toggle OFF an observer, it stops receiving updates
                    and consuming resources!
                  </Typography>
                </Alert>
              </Paper>
            </Grid>
          </Grid>

          {/* Right Panel: Observer Components */}
          <Grid item xs={12} lg={8}>
            <Grid container spacing={2}>
              {/* Phone Display Observer */}
              <Grid item xs={12} md={6}>
                <Collapse in={observers.phoneDisplay}>
                  <Card
                    sx={{
                      height: "300px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, overflow: "auto" }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                      >
                        <Badge
                          badgeContent={phoneNotifications.length}
                          color="primary"
                        >
                          <PhoneAndroidIcon color="primary" />
                        </Badge>
                        <Typography variant="subtitle2" fontWeight="bold">
                           Phone Display Observer
                        </Typography>
                      </Stack>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        paragraph
                      >
                        Receives push notifications on weather changes
                      </Typography>
                      <List dense>
                        {phoneNotifications.map((notif) => (
                          <ListItem key={notif.id} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 30 }}>
                              <Typography>{notif.icon}</Typography>
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography variant="caption">
                                  {notif.message}
                                </Typography>
                              }
                              secondary={
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {notif.time}
                                </Typography>
                              }
                            />
                          </ListItem>
                        ))}
                        {phoneNotifications.length === 0 && (
                          <Typography variant="caption" color="text.secondary">
                            Waiting for weather updates...
                          </Typography>
                        )}
                      </List>
                    </CardContent>
                  </Card>
                </Collapse>
              </Grid>

              {/* Smart Home Observer */}
              <Grid item xs={12} md={6}>
                <Collapse in={observers.smartHome}>
                  <Card
                    sx={{
                      height: "300px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, overflow: "auto" }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                      >
                        <HomeIcon color="secondary" />
                        <Typography variant="subtitle2" fontWeight="bold">
                          Smart Home Observer
                        </Typography>
                      </Stack>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        paragraph
                      >
                        Automatically adjusts home systems based on weather
                      </Typography>
                      <List dense>
                        {smartHomeActions.map((action, index) => (
                          <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 30 }}>
                              <Typography>{action.icon}</Typography>
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Typography
                                  variant="caption"
                                  fontWeight="medium"
                                >
                                  {action.action}
                                </Typography>
                              }
                              secondary={
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {action.time}
                                </Typography>
                              }
                            />
                          </ListItem>
                        ))}
                        {smartHomeActions.length === 0 && (
                          <Typography variant="caption" color="text.secondary">
                            Monitoring for automation triggers...
                          </Typography>
                        )}
                      </List>
                    </CardContent>
                  </Card>
                </Collapse>
              </Grid>

              {/* Farmer Alert Observer */}
              <Grid item xs={12} md={6}>
                <Collapse in={observers.farmerAlerts}>
                  <Card
                    sx={{
                      height: "300px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1, overflow: "auto" }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                      >
                        <AgricultureIcon color="success" />
                        <Typography variant="subtitle2" fontWeight="bold">
                           Farmer Alert Observer
                        </Typography>
                      </Stack>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        paragraph
                      >
                        Critical weather alerts for agricultural operations
                      </Typography>
                      <List dense>
                        {farmerAlerts.map((alert, index) => (
                          <ListItem key={index} sx={{ px: 0, py: 0.5 }}>
                            <ListItemIcon sx={{ minWidth: 30 }}>
                              <Typography>{alert.icon}</Typography>
                            </ListItemIcon>
                            <ListItemText
                              primary={
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={1}
                                >
                                  <Chip
                                    label={alert.severity}
                                    size="small"
                                    color={
                                      alert.severity === "error"
                                        ? "error"
                                        : alert.severity === "warning"
                                        ? "warning"
                                        : "info"
                                    }
                                    sx={{ height: 18, fontSize: "0.65rem" }}
                                  />
                                  <Typography variant="caption">
                                    {alert.alert}
                                  </Typography>
                                </Stack>
                              }
                              secondary={
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {alert.time}
                                </Typography>
                              }
                            />
                          </ListItem>
                        ))}
                        {farmerAlerts.length === 0 && (
                          <Typography variant="caption" color="text.secondary">
                            No critical alerts - conditions normal
                          </Typography>
                        )}
                      </List>
                    </CardContent>
                  </Card>
                </Collapse>
              </Grid>

              {/* Weather App Observer */}
              <Grid item xs={12} md={6}>
                <Collapse in={observers.weatherApp}>
                  <Card
                    sx={{
                      height: "300px",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <CardContent sx={{ flexGrow: 1 }}>
                      <Stack
                        direction="row"
                        alignItems="center"
                        spacing={1}
                        sx={{ mb: 2 }}
                      >
                        <CloudIcon color="info" />
                        <Typography variant="subtitle2" fontWeight="bold">
                          Weather App Observer
                        </Typography>
                      </Stack>
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        paragraph
                      >
                        Analyzes trends and provides forecasts
                      </Typography>

                      <Box sx={{ my: 3 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          gutterBottom
                        >
                          Forecast Analysis:
                        </Typography>
                        <Paper
                          elevation={0}
                          sx={{ p: 2, bgcolor: "info.lighter", mt: 1 }}
                        >
                          <Typography variant="body2" color="info.dark">
                            {weatherForecast}
                          </Typography>
                        </Paper>
                      </Box>

                      <Box sx={{ my: 2 }}>
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          gutterBottom
                        >
                          Current Readings:
                        </Typography>
                        <Stack spacing={1} sx={{ mt: 1 }}>
                          <Box>
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                            >
                              <Typography variant="caption">
                                Temperature
                              </Typography>
                              <Typography variant="caption" fontWeight="bold">
                                {weather.temperature}°F
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={(weather.temperature - 40) / 0.55}
                              sx={{ height: 6, borderRadius: 1 }}
                            />
                          </Box>
                          <Box>
                            <Stack
                              direction="row"
                              justifyContent="space-between"
                            >
                              <Typography variant="caption">
                                Humidity
                              </Typography>
                              <Typography variant="caption" fontWeight="bold">
                                {weather.humidity}%
                              </Typography>
                            </Stack>
                            <LinearProgress
                              variant="determinate"
                              value={weather.humidity}
                              color="secondary"
                              sx={{ height: 6, borderRadius: 1 }}
                            />
                          </Box>
                        </Stack>
                      </Box>
                    </CardContent>
                  </Card>
                </Collapse>
              </Grid>
            </Grid>
          </Grid>
        </Grid>

        {/* Code Implementation Section */}
        <Box sx={{ mt: 4 }}>
          <Button
            variant="outlined"
            startIcon={<CodeIcon />}
            onClick={() => setShowCode(!showCode)}
            fullWidth
          >
            {showCode ? "Hide" : "Show"} How This Demo Implements Observer
            Pattern
          </Button>

          <Collapse in={showCode}>
            <Paper elevation={3} sx={{ mt: 2, p: 3, bgcolor: "grey.50" }}>
              <Typography variant="h5" gutterBottom color="primary">
                Observer Pattern in This Weather System
              </Typography>

              <Grid container spacing={3} sx={{ mt: 1 }}>
                {/* Pattern Components */}
                <Grid item xs={12} md={6}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom color="primary">
                        The Subject: Weather Station
                      </Typography>
                      <Typography variant="body2" paragraph>
                        In our demo, the <strong>Weather Station</strong> is the
                        Subject. It continuously monitors atmospheric conditions
                        and broadcasts changes every 4 seconds.
                      </Typography>
                      <Box
                        component="pre"
                        sx={{
                          bgcolor: "#1e1e1e",
                          color: "#d4d4d4",
                          p: 2,
                          borderRadius: 1,
                          fontSize: "0.75rem",
                          overflow: "auto",
                        }}
                      >
                        {`// The Subject (Weather Station)
class WeatherStation {
  constructor() {
    this.observers = [];
    this.weatherData = {
      temperature: 72,
      humidity: 65,
      pressure: 1013,
      condition: 'Sunny'
    };
  }
  
  // Add observer (subscribe)
  registerObserver(observer) {
    this.observers.push(observer);
  }
  
  // Remove observer (unsubscribe)
  removeObserver(observer) {
    this.observers = this.observers
      .filter(obs => obs !== observer);
  }
  
  // Notify all observers
  notifyObservers() {
    this.observers.forEach(observer => {
      observer.update(this.weatherData);
    });
  }
  
  // Weather changes trigger notifications
  setMeasurements(temp, humidity, pressure) {
    this.weatherData = { temp, humidity, pressure };
    this.notifyObservers();
  }
}`}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                <Grid item xs={12} md={6}>
                  <Card sx={{ height: "100%" }}>
                    <CardContent>
                      <Typography variant="h6" gutterBottom color="secondary">
                        The Observers: Display Systems
                      </Typography>
                      <Typography variant="body2" paragraph>
                        Each observer (Phone, Smart Home, Farmer Alerts, Weather
                        App) implements an update() method and reacts
                        differently to the same data.
                      </Typography>
                      <Box
                        component="pre"
                        sx={{
                          bgcolor: "#1e1e1e",
                          color: "#d4d4d4",
                          p: 2,
                          borderRadius: 1,
                          fontSize: "0.75rem",
                          overflow: "auto",
                        }}
                      >
                        {`// Observer implementations
class PhoneDisplayObserver {
  update(weatherData) {
    // Show notification
    this.displayNotification(
      \`\${weatherData.condition}, \${weatherData.temperature}°F\`
    );
  }
}

class SmartHomeObserver {
  update(weatherData) {
    // Automate home systems
    if (weatherData.temperature > 78) {
      this.turnOnAC();
    }
    if (weatherData.condition === 'Rainy') {
      this.closeWindows();
    }
  }
}

class FarmerAlertObserver {
  update(weatherData) {
    // Check for critical conditions
    if (weatherData.windSpeed > 20) {
      this.sendAlert('High winds - secure equipment');
    }
  }
}`}
                      </Box>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Real Implementation */}
                <Grid item xs={12}>
                  <Card>
                    <CardContent>
                      <Typography
                        variant="h6"
                        gutterBottom
                        color="success.main"
                      >
                        How It Works in React
                      </Typography>
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Typography variant="subtitle2" gutterBottom>
                             Weather Updates (Subject Broadcasting)
                          </Typography>
                          <Box
                            component="pre"
                            sx={{
                              bgcolor: "#1e1e1e",
                              color: "#d4d4d4",
                              p: 1.5,
                              borderRadius: 1,
                              fontSize: "0.7rem",
                              overflow: "auto",
                            }}
                          >
                            {`// Every 4 seconds, weather updates
useEffect(() => {
  const interval = setInterval(() => {
    setWeather(prev => {
      const newWeather = calculateNewWeather(prev);
      
      // Conditionally notify observers
      if (observers.phoneDisplay) {
        sendPhoneNotification(newWeather);
      }
      if (observers.smartHome) {
        automateHomeSystem(newWeather);
      }
      if (observers.farmerAlerts) {
        checkCriticalConditions(newWeather);
      }
      
      return newWeather;
    });
  }, 4000);
}, [observers]);`}
                          </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                          <Typography variant="subtitle2" gutterBottom>
                             Observer Toggle (Subscribe/Unsubscribe)
                          </Typography>
                          <Box
                            component="pre"
                            sx={{
                              bgcolor: "#1e1e1e",
                              color: "#d4d4d4",
                              p: 1.5,
                              borderRadius: 1,
                              fontSize: "0.7rem",
                              overflow: "auto",
                            }}
                          >
                            {`// Toggle observers on/off
const toggleObserver = (name) => {
  setObservers(prev => ({
    ...prev,
    [name]: !prev[name]
  }));
};

// Only active observers get updates
<Collapse in={observers.phoneDisplay}>
  <PhoneDisplayComponent />
</Collapse>`}
                          </Box>
                        </Grid>
                      </Grid>
                    </CardContent>
                  </Card>
                </Grid>

                {/* Key Benefits */}
                <Grid item xs={12}>
                  <Alert severity="success">
                    <Typography variant="subtitle2" gutterBottom>
                       Why Observer Pattern is Perfect for Weather Systems:
                    </Typography>
                    <Stack spacing={1} sx={{ mt: 1 }}>
                      <Typography variant="body2">
                        • <strong>Loose Coupling:</strong> Weather station
                        doesn't know about specific observers (phone, home,
                        farm)
                      </Typography>
                      <Typography variant="body2">
                        • <strong>Dynamic Subscription:</strong> Observers can
                        subscribe/unsubscribe at runtime without affecting
                        others
                      </Typography>
                      <Typography variant="body2">
                        • <strong>Scalability:</strong> Easy to add new
                        observers (e.g., traffic systems, airport alerts)
                        without changing the station
                      </Typography>
                      <Typography variant="body2">
                        • <strong>One-to-Many:</strong> Single weather station
                        broadcasts to unlimited observers simultaneously
                      </Typography>
                      <Typography variant="body2">
                        • <strong>Efficiency:</strong> Inactive observers don't
                        consume resources or receive updates
                      </Typography>
                    </Stack>
                  </Alert>
                </Grid>

                {/* Real-World Applications */}
                <Grid item xs={12}>
                  <Alert severity="info">
                    <Typography variant="subtitle2" gutterBottom>
                       Real-World Weather Observer Applications:
                    </Typography>
                    <Stack spacing={0.5} sx={{ mt: 1 }}>
                      <Typography variant="body2">
                        • Airport systems monitoring conditions for flight
                        decisions
                      </Typography>
                      <Typography variant="body2">
                        • Traffic management systems adjusting speed limits
                        based on weather
                      </Typography>
                      <Typography variant="body2">
                        • Agricultural IoT systems controlling irrigation and
                        crop protection
                      </Typography>
                      <Typography variant="body2">
                        • Energy grids predicting demand based on temperature
                        forecasts
                      </Typography>
                      <Typography variant="body2">
                        • Emergency services preparing for severe weather events
                      </Typography>
                    </Stack>
                  </Alert>
                </Grid>
              </Grid>
            </Paper>
          </Collapse>
        </Box>
      </Box>
    </Container>
  );
}

export default WeatherObserverDemo;
