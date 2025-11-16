import React, { useState, useEffect, useRef, memo } from "react";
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
  IconButton,
  Divider,
  Switch,
  FormControlLabel,
  Badge,
  Collapse,
  Button,
} from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import NewspaperIcon from "@mui/icons-material/Newspaper";
import CodeIcon from "@mui/icons-material/Code";
import AttachMoneyIcon from "@mui/icons-material/AttachMoney";

// TradingView Chart Component - FIXED
const TradingViewChart = memo(({ symbol }) => {
  const containerRef = useRef(null);
  const widgetContainerId = useRef(`tradingview-widget-${Date.now()}`);
  const scriptLoadedRef = useRef(false);

  useEffect(() => {
    // Cleanup previous widget
    if (containerRef.current) {
      containerRef.current.innerHTML = "";
    }
    scriptLoadedRef.current = false;

    // Create the target div for TradingView
    const widgetDiv = document.createElement("div");
    widgetDiv.className = "tradingview-widget-container__widget";
    widgetDiv.id = widgetContainerId.current;
    widgetDiv.style.height = "100%";
    widgetDiv.style.width = "100%";

    // Append to container
    if (containerRef.current) {
      containerRef.current.appendChild(widgetDiv);
    }

    // CRITICAL FIX: Wait for the div to be in the DOM before loading script
    // Use setTimeout to ensure the div is rendered
    const timeoutId = setTimeout(() => {
      // Double-check the element exists in the DOM
      const targetElement = document.getElementById(widgetContainerId.current);

      if (targetElement && !scriptLoadedRef.current) {
        scriptLoadedRef.current = true;

        const script = document.createElement("script");
        script.src =
          "https://s3.tradingview.com/external-embedding/embed-widget-advanced-chart.js";
        script.type = "text/javascript";
        script.async = true;

        const config = {
          autosize: true,
          symbol: symbol,
          interval: "D",
          timezone: "Etc/UTC",
          theme: "dark",
          style: "1",
          locale: "en",
          toolbar_bg: "rgba(242, 242, 242, 0.06)",
          enable_publishing: false,
          hide_side_toolbar: false,
          allow_symbol_change: true,
          container_id: widgetContainerId.current,
          show_popup_button: false,
          popup_width: "1000",
          popup_height: "650",
        };

        script.innerHTML = JSON.stringify(config);

        if (containerRef.current) {
          containerRef.current.appendChild(script);
        }
      }
    }, 100); // Small delay to ensure DOM is ready

    return () => {
      clearTimeout(timeoutId);
      if (containerRef.current) {
        containerRef.current.innerHTML = "";
      }
    };
  }, [symbol]);

  return (
    <div
      ref={containerRef}
      className="tradingview-widget-container"
      // THIS IS THE FIX: Changed height from "400px" to "100%"
      style={{ height: "100%", width: "100%" }}
    />
  );
});

// Main Component
function StockMarketObserverDemo() {
  const [selectedStock, setSelectedStock] = useState("NASDAQ:AAPL");
  const [showCode, setShowCode] = useState(false);

  // Simulated real-time data
  const [stockData, setStockData] = useState({
    "NASDAQ:AAPL": { price: 178.5, change: 2.35, percentChange: 1.33 },
    "NASDAQ:GOOGL": { price: 142.3, change: -1.2, percentChange: -0.84 },
    "NASDAQ:MSFT": { price: 378.85, change: 3.15, percentChange: 0.84 },
    "NYSE:TSLA": { price: 245.6, change: 5.4, percentChange: 2.25 },
  });

  // Observer states
  const [observers, setObservers] = useState({
    priceAlerts: true,
    portfolio: true,
    newsAnalysis: true,
    technicalIndicators: true,
  });

  // Notifications/Alerts
  const [alerts, setAlerts] = useState([]);
  const [portfolioValue, setPortfolioValue] = useState(10000);
  const [news, setNews] = useState([
    {
      stock: "AAPL",
      headline: "Apple announces new AI features",
      sentiment: "positive",
    },
    {
      stock: "TSLA",
      headline: "Tesla production numbers beat estimates",
      sentiment: "positive",
    },
  ]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setStockData((prev) => {
        const newData = { ...prev };
        Object.keys(newData).forEach((symbol) => {
          const randomChange = (Math.random() - 0.5) * 4;
          const oldPrice = newData[symbol].price;
          const newPrice = oldPrice + randomChange;
          const change = newPrice - oldPrice;
          const percentChange = (change / oldPrice) * 100;

          newData[symbol] = {
            price: newPrice,
            change: newData[symbol].change + change,
            percentChange: newData[symbol].percentChange + percentChange,
          };

          // Notify price alert observer
          if (observers.priceAlerts && Math.abs(percentChange) > 0.5) {
            const newAlert = {
              id: `${Date.now()}-${Math.random()}`,
              symbol: symbol.split(":")[1],
              message: `${percentChange > 0 ? "📈" : "📉"} ${Math.abs(
                percentChange
              ).toFixed(2)}% move`,
              time: new Date().toLocaleTimeString(),
              type: percentChange > 0 ? "positive" : "negative",
            };
            setAlerts((prev) => [newAlert, ...prev].slice(0, 5));
          }
        });
        return newData;
      });

      // Update portfolio value if observer is active
      if (observers.portfolio) {
        setPortfolioValue((prev) => prev + (Math.random() - 0.5) * 100);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [observers]);

  const stocks = [
    { symbol: "NASDAQ:AAPL", name: "Apple Inc."},
    { symbol: "NASDAQ:GOOGL", name: "Alphabet Inc."},
    { symbol: "NASDAQ:MSFT", name: "Microsoft Corp."},
    { symbol: "NYSE:TSLA", name: "Tesla Inc."},
  ];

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
          <ShowChartIcon sx={{ fontSize: 40, color: "primary.main" }} />
          <Typography variant="h2">Real-Time Stock Market Dashboard</Typography>
        </Stack>
        <Typography variant="body1" color="text.secondary" paragraph>
          See the Observer Pattern in action with live market data. Stock prices
          are the <strong>Subject</strong>, and multiple components{" "}
          <strong>observe</strong> and react to price changes automatically!
        </Typography>

        {/* Main Grid Container - holds all rows */}
        <Grid container spacing={2}>
          {/* --- ROW 1: Top Panels (Market Data + Chart) --- */}
          {/* This Grid item takes the full width and holds the nested grid */}
          <Grid item xs={12}>
            {/* Nested Grid for the two columns */}
            <Grid container spacing={2}>
              {/* Left Panel: Stock Selector & Observer Controls */}
              <Grid item xs={12} md={6}>
                <Paper elevation={3} sx={{ p: 2, height: "100%" }}>
                  <Typography variant="h6" gutterBottom>
                    Market Data (Subject)
                  </Typography>

                  {/* Stock List */}
                  <List sx={{ mb: 3 }}>
                    {stocks.map((stock) => {
                      const data = stockData[stock.symbol];
                      const isPositive = data.change >= 0;

                      return (
                        <ListItem
                          key={stock.symbol}
                          onClick={() => setSelectedStock(stock.symbol)}
                          sx={{
                            borderRadius: 1,
                            mb: 1,
                            cursor: "pointer",
                            bgcolor:
                              selectedStock === stock.symbol
                                ? "action.selected"
                                : "transparent",
                            "&:hover": {
                              bgcolor: "action.hover",
                            },
                          }}
                        >
                          <ListItemIcon sx={{ minWidth: 40 }}>
                            <Typography variant="h6">{stock.icon}</Typography>
                          </ListItemIcon>
                          <ListItemText
                            primary={
                              <Typography variant="subtitle2" fontWeight="bold">
                                {stock.symbol.split(":")[1]}
                              </Typography>
                            }
                            secondary={
                              <Box>
                                <Typography
                                  variant="caption"
                                  color="text.secondary"
                                >
                                  {stock.name}
                                </Typography>
                                <Stack
                                  direction="row"
                                  alignItems="center"
                                  spacing={0.5}
                                >
                                  <Typography variant="h6">
                                    ${data.price.toFixed(2)}
                                  </Typography>
                                  {isPositive ? (
                                    <TrendingUpIcon
                                      color="success"
                                      fontSize="small"
                                    />
                                  ) : (
                                    <TrendingDownIcon
                                      color="error"
                                      fontSize="small"
                                    />
                                  )}
                                  <Typography
                                    variant="caption"
                                    color={
                                      isPositive ? "success.main" : "error.main"
                                    }
                                  >
                                    {isPositive ? "+" : ""}
                                    {data.percentChange.toFixed(2)}%
                                  </Typography>
                                </Stack>
                              </Box>
                            }
                          />
                        </ListItem>
                      );
                    })}
                  </List>

                  <Divider sx={{ mb: 2 }} />

                  {/* Observer Controls */}
                  <Typography variant="subtitle2" gutterBottom>
                    Active Observers:
                  </Typography>
                  <Stack spacing={1} row>
                    <FormControlLabel
                      control={
                        <Switch
                          checked={observers.priceAlerts}
                          onChange={() => toggleObserver("priceAlerts")}
                        />
                      }
                      label={
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <NotificationsActiveIcon fontSize="small" />
                          <Typography variant="body2">Price Alerts</Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={observers.portfolio}
                          onChange={() => toggleObserver("portfolio")}
                        />
                      }
                      label={
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <AttachMoneyIcon fontSize="small" />
                          <Typography variant="body2">
                            Portfolio Value
                          </Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={observers.newsAnalysis}
                          onChange={() => toggleObserver("newsAnalysis")}
                        />
                      }
                      label={
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <NewspaperIcon fontSize="small" />
                          <Typography variant="body2">News Analysis</Typography>
                        </Stack>
                      }
                    />
                    <FormControlLabel
                      control={
                        <Switch
                          checked={observers.technicalIndicators}
                          onChange={() => toggleObserver("technicalIndicators")}
                        />
                      }
                      label={
                        <Stack direction="row" alignItems="center" spacing={1}>
                          <AnalyticsIcon fontSize="small" />
                          <Typography variant="body2">
                            Technical Analysis
                          </Typography>
                        </Stack>
                      }
                    />
                  </Stack>

                  <Alert severity="info" sx={{ mt: 2 }}>
                    <Typography variant="caption">
                      Toggle observers on/off to see how they subscribe and
                      unsubscribe from market updates!
                    </Typography>
                  </Alert>
                </Paper>
              </Grid>

              {/* Center: Main Chart */}
              <Grid item xs={12} md={6}>
                <Paper
                  elevation={3}
                  sx={{
                    p: 2,
                    height: "100%",
                    width: "610px",
                    display: "flex",
                    flexGrow: 1,
                    flexDirection: "column",
                  }}
                >
                  <Stack
                    direction="row"
                    alignItems="center"
                    spacing={2}
                    sx={{ mb: 2 }}
                  >
                    <ShowChartIcon color="primary" />
                    <Typography variant="h6">
                      Live Chart (Primary Observer)
                    </Typography>
                    {observers.technicalIndicators && (
                      <Chip label="RSI Active" size="small" color="success" />
                    )}
                  </Stack>
                  <Box sx={{ width: "100%", flexGrow: 1 }}>
                    <TradingViewChart
                      symbol={selectedStock}
                      // No sx prop needed here, fix is in the component itself
                    />
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Grid>
          {/* --- END OF ROW 1 --- */}

          {/* --- ROW 2: Observer Cards --- */}
          {/* This Grid item is both an item (for row spacing) and a container (for its children) */}
          <Grid item xs={12} container spacing={2}>
            <Grid item xs={12} md={4}>
              <Collapse in={observers.priceAlerts}>
                <Card sx={{ height: "100%" }}>
                  {" "}
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      sx={{ mb: 1 }}
                    >
                      <Badge badgeContent={alerts.length} color="error">
                        <NotificationsActiveIcon color="primary" />
                      </Badge>
                      <Typography variant="subtitle2" fontWeight="bold">
                        Price Alert Observer
                      </Typography>
                    </Stack>
                    <List dense>
                      {alerts.map((alert) => (
                        <ListItem key={alert.id} sx={{ px: 0 }}>
                          <ListItemText
                            primary={
                              <Stack
                                direction="row"
                                alignItems="center"
                                spacing={1}
                              >
                                <Typography variant="caption" fontWeight="bold">
                                  {alert.symbol}
                                </Typography>
                                <Typography
                                  variant="caption"
                                  color={
                                    alert.type === "positive"
                                      ? "success.main"
                                      : "error.main"
                                  }
                                >
                                  {alert.message}
                                </Typography>
                              </Stack>
                            }
                            secondary={alert.time}
                          />
                        </ListItem>
                      ))}
                      {alerts.length === 0 && (
                        <Typography variant="caption" color="text.secondary">
                          Waiting for price movements...
                        </Typography>
                      )}
                    </List>
                  </CardContent>
                </Card>
              </Collapse>
            </Grid>

            {/* Portfolio Observer */}
            <Grid item xs={12} md={4}>
              <Collapse in={observers.portfolio}>
                <Card sx={{ height: "100%" }}>
                  {" "}
                  {/* Added height 100% for consistency */}
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      sx={{ mb: 1 }}
                    >
                      <AttachMoneyIcon color="secondary" />
                      <Typography variant="subtitle2" fontWeight="bold">
                        Portfolio Observer
                      </Typography>
                    </Stack>
                    <Typography variant="h4" color="primary">
                      ${portfolioValue.toFixed(2)}
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                      Updates with market changes
                    </Typography>
                  </CardContent>
                </Card>
              </Collapse>
            </Grid>

            {/* News Observer */}
            <Grid item xs={12} md={4}>
              <Collapse in={observers.newsAnalysis}>
                <Card sx={{ height: "100%" }}>
                  {" "}
                  {/* Added height 100% for consistency */}
                  <CardContent>
                    <Stack
                      direction="row"
                      alignItems="center"
                      spacing={1}
                      sx={{ mb: 1 }}
                    >
                      <NewspaperIcon color="info" />
                      <Typography variant="subtitle2" fontWeight="bold">
                        News Sentiment Observer
                      </Typography>
                    </Stack>
                    {news.map((item, index) => (
                      <Box key={index} sx={{ mb: 1 }}>
                        <Typography variant="caption" fontWeight="bold">
                          {item.stock}:
                        </Typography>
                        <Typography variant="caption" display="block">
                          {item.headline}
                        </Typography>
                        <Chip
                          label={item.sentiment}
                          size="small"
                          color={
                            item.sentiment === "positive" ? "success" : "error"
                          }
                          sx={{ mt: 0.5 }}
                        />
                      </Box>
                    ))}
                  </CardContent>
                </Card>
              </Collapse>
            </Grid>
          </Grid>

          <Grid item xs={12}>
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
                    Observer Pattern in This Stock Market Dashboard
                  </Typography>

                  <Grid container spacing={3} sx={{ mt: 1 }}>
                    {/* Pattern Components */}
                    <Grid item xs={12} md={6}>
                      <Card sx={{ height: "100%" }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom color="primary">
                            The Subject: Market Data
                          </Typography>
                          <Typography variant="body2" paragraph>
                            In our demo, the <strong>stock prices</strong> are
                            the Subject. They change every 3 seconds, simulating
                            real market movements.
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
                            {`// The Subject (Market Data)
class StockMarketSubject {
  constructor() {
    this.observers = [];
    this.stockPrices = {};
  }
  
  // Add observer
  subscribe(observer) {
    this.observers.push(observer);
  }
  
  // Remove observer
  unsubscribe(observer) {
    this.observers = this.observers
      .filter(obs => obs !== observer);
  }
  
  // Notify all active observers
  notifyObservers(data) {
    this.observers.forEach(observer => {
      observer.update(data);
    });
  }
  
  // Price changes trigger notifications
  updatePrices(newPrices) {
    this.stockPrices = newPrices;
    this.notifyObservers(this.stockPrices);
  }
}`}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12} md={6}>
                      <Card sx={{ height: "100%" }}>
                        <CardContent>
                          <Typography
                            variant="h6"
                            gutterBottom
                            color="secondary"
                          >
                            The Observers: Dashboard Components
                          </Typography>
                          <Typography variant="body2" paragraph>
                            Each component (Chart, Alerts, Portfolio, News) is
                            an Observer that updates automatically when stock
                            prices change.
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
class PriceAlertObserver {
  update(stockData) {
    // Check for significant price moves
    Object.entries(stockData).forEach(([symbol, data]) => {
      if (Math.abs(data.percentChange) > 0.5) {
        this.createAlert(symbol, data);
      }
    });
  }
}

class PortfolioObserver {
  update(stockData) {
    // Recalculate portfolio value
    this.value = this.calculateValue(stockData);
    this.render();
  }
}

class ChartObserver {
  update(stockData) {
    // Update chart with new prices
    this.chart.updateData(stockData);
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
                                 Price Updates (Subject Notifying)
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
                                {`// Every 3 seconds, prices update
useEffect(() => {
  const interval = setInterval(() => {
    setStockData(prev => {
      // Update prices
      const newData = updatePrices(prev);
      
      // Notify observers (conditional)
      if (observers.priceAlerts) {
        checkPriceAlerts(newData);
      }
      if (observers.portfolio) {
        updatePortfolioValue(newData);
      }
      
      return newData;
    });
  }, 3000);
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
const toggleObserver = (observerName) => {
  setObservers(prev => ({
    ...prev,
    [observerName]: !prev[observerName]
  }));
};

// In the UI, only active observers render
<Collapse in={observers.priceAlerts}>
  <PriceAlertComponent />
</Collapse>`}
                              </Box>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>

                    <Grid item xs={12}>
                      <Alert severity="success">
                        <Typography variant="subtitle2" gutterBottom>
                          Why Observer Pattern is Perfect for Trading Apps:
                        </Typography>
                        <Stack spacing={1} sx={{ mt: 1 }}>
                          <Typography variant="body2">
                            • <strong>Loose Coupling:</strong> Chart, alerts,
                            and portfolio don't know about each other
                          </Typography>
                          <Typography variant="body2">
                            • <strong>Dynamic Subscription:</strong> Users can
                            toggle features on/off in real-time
                          </Typography>
                          <Typography variant="body2">
                            • <strong>Scalability:</strong> Easy to add new
                            observers (e.g., trading signals, risk metrics)
                          </Typography>
                          <Typography variant="body2">
                            • <strong>Performance:</strong> Only active
                            observers consume resources
                          </Typography>
                        </Stack>
                      </Alert>
                    </Grid>
                  </Grid>
                </Paper>
              </Collapse>
            </Box>
          </Grid>
        </Grid>
      </Box>
    </Container>
  );
}

export default StockMarketObserverDemo;
