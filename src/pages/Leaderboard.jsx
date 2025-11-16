import { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Avatar,
  Chip,
  Stack,
  Tabs,
  Tab,
  Card,
  CardContent,
  Grid,
  CircularProgress,
  Fade,
  Skeleton,
} from '@mui/material';
import Headline from "../components/LandingPage/Headline"
import EmojiEventsIcon from '@mui/icons-material/EmojiEvents';
import LocalFireDepartmentIcon from '@mui/icons-material/LocalFireDepartment';
import StarIcon from '@mui/icons-material/Star';
import AssignmentTurnedInIcon from '@mui/icons-material/AssignmentTurnedIn';
import { supabase } from '../util/api';
import { useAuth } from '../util/AuthContext';

function Leaderboard() {
  const { user } = useAuth();
  const [leaderboard, setLeaderboard] = useState([]);
  const [userStats, setUserStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [switchingTab, setSwitchingTab] = useState(false);
  const [timeFilter, setTimeFilter] = useState(0); // 0 = all-time, 1 = monthly, 2 = weekly

  useEffect(() => {
    loadLeaderboard();
    if (user) {
      loadUserStats();
    }
  }, [user]);

  useEffect(() => {
    if (!loading) {
      handleTabChange(timeFilter);
    }
  }, [timeFilter]);

  const loadLeaderboard = async () => {
    try {
      setLoading(true);
      
      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .order('total_points', { ascending: false })
        .limit(100);

      if (error) throw error;

      const rankedData = data.map((entry, index) => ({
        ...entry,
        currentRank: index + 1,
      }));

      setLeaderboard(rankedData);
    } catch (error) {
      console.error('Error loading leaderboard:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadUserStats = async () => {
    try {
      const { data: userData, error: userError } = await supabase
        .from('users')
        .select('user_id')
        .eq('id', user.id)
        .single();

      if (userError) throw userError;

      const { data, error } = await supabase
        .from('leaderboard')
        .select('*')
        .eq('user_id', userData.user_id)
        .single();

      if (error && error.code !== 'PGRST116') throw error;
      
      setUserStats(data);
    } catch (error) {
      console.error('Error loading user stats:', error);
    }
  };

  const handleTabChange = (newValue) => {
    setSwitchingTab(true);
    setTimeFilter(newValue);
    
    // Sort and rank based on selected filter
    setTimeout(() => {
      let sortedData = [...leaderboard];
      
      switch (newValue) {
        case 1: // Monthly
          sortedData.sort((a, b) => (b.monthly_points || 0) - (a.monthly_points || 0));
          break;
        case 2: // Weekly
          sortedData.sort((a, b) => (b.weekly_points || 0) - (a.weekly_points || 0));
          break;
        default: // All time
          sortedData.sort((a, b) => (b.total_points || 0) - (a.total_points || 0));
      }

      const rankedData = sortedData.map((entry, index) => ({
        ...entry,
        currentRank: index + 1,
      }));

      setLeaderboard(rankedData);
      setSwitchingTab(false);
    }, 300);
  };

  const getPointsForFilter = (entry) => {
    switch (timeFilter) {
      case 1:
        return entry.monthly_points || 0;
      case 2:
        return entry.weekly_points || 0;
      default:
        return entry.total_points || 0;
    }
  };

  const getMedalIcon = (rank) => {
    if (rank === 1) return <EmojiEventsIcon sx={{ color: '#FFD700', fontSize: 32 }} />;
    if (rank === 2) return <EmojiEventsIcon sx={{ color: '#C0C0C0', fontSize: 28 }} />;
    if (rank === 3) return <EmojiEventsIcon sx={{ color: '#CD7F32', fontSize: 24 }} />;
    return null;
  };

  const getRankColor = (rank) => {
    if (rank === 1) return 'linear-gradient(135deg, #FFD700 0%, #FFA500 100%)';
    if (rank === 2) return 'linear-gradient(135deg, #C0C0C0 0%, #808080 100%)';
    if (rank === 3) return 'linear-gradient(135deg, #CD7F32 0%, #8B4513 100%)';
    return 'transparent';
  };

  const isCurrentUser = (entry) => {
    return userStats && entry.user_id === userStats.user_id;
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={4}>
        {/* Header */}
        <Box textAlign="center">
          <Headline
            text="Leaderboard"
            ></Headline>
          <Typography variant="body1" color="text.secondary">
            Compete with other learners and climb to the top!
          </Typography>
        </Box>

        {/* User Stats Cards */}
        {userStats ? (
          <Grid container spacing={3} justifyContent="center">
            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3} sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={2} alignItems="center" textAlign="center">
                    <Avatar sx={{ bgcolor: 'primary.main', width: 56, height: 56 }}>
                      <EmojiEventsIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h4" fontWeight="bold" color="primary.main">
                        #{userStats.currentRank || userStats.rank || '-'}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Your Rank
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3} sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={2} alignItems="center" textAlign="center">
                    <Avatar sx={{ bgcolor: 'success.main', width: 56, height: 56 }}>
                      <StarIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h4" fontWeight="bold" color="success.main">
                        {userStats.total_points.toLocaleString()}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Total Points
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3} sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={2} alignItems="center" textAlign="center">
                    <Avatar sx={{ bgcolor: 'warning.main', width: 56, height: 56 }}>
                      <LocalFireDepartmentIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h4" fontWeight="bold" color="warning.main">
                        {userStats.streak_days}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Day Streak
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>

            <Grid item xs={12} sm={6} md={3}>
              <Card elevation={3} sx={{ height: '100%' }}>
                <CardContent>
                  <Stack spacing={2} alignItems="center" textAlign="center">
                    <Avatar sx={{ bgcolor: 'info.main', width: 56, height: 56 }}>
                      <AssignmentTurnedInIcon sx={{ fontSize: 32 }} />
                    </Avatar>
                    <Box>
                      <Typography variant="h4" fontWeight="bold" color="info.main">
                        {userStats.total_quizzes_completed}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Quizzes Done
                      </Typography>
                    </Box>
                  </Stack>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        ) : (
          <Grid container spacing={3} justifyContent="center">
            {[1, 2, 3, 4].map((i) => (
              <Grid item xs={12} sm={6} md={3} key={i}>
                <Card elevation={3}>
                  <CardContent>
                    <Stack spacing={2} alignItems="center">
                      <Skeleton variant="circular" width={56} height={56} />
                      <Skeleton variant="text" width={80} height={40} />
                      <Skeleton variant="text" width={100} height={20} />
                    </Stack>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        )}

        {/* Time Filter Tabs */}
        <Paper elevation={3} sx={{ borderRadius: 2 }}>
          <Tabs
            value={timeFilter}
            onChange={(e, newValue) => handleTabChange(newValue)}
            centered
            variant="fullWidth"
            sx={{ 
              borderBottom: 1, 
              borderColor: 'divider',
              '& .MuiTab-root': {
                fontSize: '1rem',
                fontWeight: 600,
                py: 2,
              }
            }}
          >
            <Tab label="🌍 All Time" />
            <Tab label="📅 This Month" />
            <Tab label="⚡ This Week" />
          </Tabs>
        </Paper>

        {/* Leaderboard Table */}
        <Fade in={!switchingTab} timeout={300}>
          <TableContainer component={Paper} elevation={3} sx={{ borderRadius: 2 }}>
            {switchingTab ? (
              <Box sx={{ p: 4 }}>
                {[1, 2, 3, 4, 5].map((i) => (
                  <Stack key={i} direction="row" spacing={2} alignItems="center" sx={{ mb: 2 }}>
                    <Skeleton variant="circular" width={40} height={40} />
                    <Skeleton variant="rectangular" width="100%" height={60} />
                  </Stack>
                ))}
              </Box>
            ) : (
              <Table>
                <TableHead>
                  <TableRow sx={{ bgcolor: 'grey.100' }}>
                    <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem' }}>Rank</TableCell>
                    <TableCell sx={{ fontWeight: 'bold', fontSize: '1rem' }}>Player</TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
                      Points
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
                      Quizzes
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
                      Streak
                    </TableCell>
                    <TableCell align="center" sx={{ fontWeight: 'bold', fontSize: '1rem' }}>
                      Avg Score
                    </TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {leaderboard.map((entry) => (
                    <TableRow
                      key={entry.leaderboard_id}
                      sx={{
                        background: isCurrentUser(entry)
                          ? 'rgba(25, 118, 210, 0.08)'
                          : getRankColor(entry.currentRank),
                        '&:hover': {
                          bgcolor: isCurrentUser(entry)
                            ? 'rgba(25, 118, 210, 0.12)'
                            : 'grey.50',
                          transform: 'scale(1.01)',
                          boxShadow: 2,
                        },
                        transition: 'all 0.2s ease-in-out',
                      }}
                    >
                      <TableCell>
                        <Stack direction="row" spacing={1} alignItems="center">
                          {getMedalIcon(entry.currentRank)}
                          <Typography
                            variant="h6"
                            fontWeight="bold"
                            color={entry.currentRank <= 3 ? 'white' : 'text.primary'}
                          >
                            #{entry.currentRank}
                          </Typography>
                        </Stack>
                      </TableCell>

                      <TableCell>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              bgcolor: isCurrentUser(entry) ? 'primary.main' : 'grey.400',
                              width: 48,
                              height: 48,
                              fontSize: '1.2rem',
                              fontWeight: 'bold',
                            }}
                          >
                            {entry.display_name.charAt(0).toUpperCase()}
                          </Avatar>
                          <Box>
                            <Typography
                              variant="body1"
                              fontWeight={isCurrentUser(entry) ? 'bold' : 'normal'}
                              fontSize="1.1rem"
                            >
                              {entry.display_name}
                              {isCurrentUser(entry) && (
                                <Chip
                                  label="You"
                                  size="small"
                                  color="primary"
                                  sx={{ ml: 1 }}
                                />
                              )}
                            </Typography>
                          </Box>
                        </Stack>
                      </TableCell>

                      <TableCell align="center">
                        <Typography variant="h6" fontWeight="bold" color="primary.main">
                          {getPointsForFilter(entry).toLocaleString()}
                        </Typography>
                      </TableCell>

                      <TableCell align="center">
                        <Typography variant="body1">
                          {entry.total_quizzes_completed}
                        </Typography>
                      </TableCell>

                      <TableCell align="center">
                        <Stack direction="row" spacing={0.5} justifyContent="center" alignItems="center">
                          <LocalFireDepartmentIcon
                            sx={{ color: 'warning.main', fontSize: 24 }}
                          />
                          <Typography variant="body1" fontWeight="bold">
                            {entry.streak_days}
                          </Typography>
                        </Stack>
                      </TableCell>

                      <TableCell align="center">
                        <Typography variant="body1" fontWeight="medium">
                          {entry.average_score ? `${entry.average_score.toFixed(1)}%` : '-'}
                        </Typography>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            )}
          </TableContainer>
        </Fade>

        {!switchingTab && leaderboard.length === 0 && (
          <Box textAlign="center" py={8}>
            <Typography variant="h5" color="text.secondary" gutterBottom>
              🎯 No entries yet
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Be the first to join the leaderboard!
            </Typography>
          </Box>
        )}
      </Stack>
    </Container>
  );
}

export default Leaderboard;
