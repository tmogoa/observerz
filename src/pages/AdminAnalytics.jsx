import React, { useEffect, useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Grid,
  Card,
  CardContent,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tabs,
  Tab,
  Button,
  Chip,
  Stack,
  CircularProgress,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  AlertTitle,
} from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';
import AssessmentIcon from '@mui/icons-material/Assessment';
import QuizIcon from '@mui/icons-material/Quiz';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import BarChartIcon from '@mui/icons-material/BarChart';
import { supabase } from '../util/api';
import Headline from "../components/LandingPage/Headline";

function AdminAnalytics() {
  const [loading, setLoading] = useState(true);
  const [tab, setTab] = useState(0);
  const [selectedTopic, setSelectedTopic] = useState('all');
  
  // Analytics data
  const [overviewStats, setOverviewStats] = useState({
    totalAttempts: 0,
    totalUsers: 0,
    averageScore: 0,
    totalQuestions: 0,
  });
  const [topicStats, setTopicStats] = useState([]);
  const [questionStats, setQuestionStats] = useState([]);
  const [allAttempts, setAllAttempts] = useState([]);
  const [topics, setTopics] = useState([]);

  useEffect(() => {
    loadAnalytics();
  }, [selectedTopic]);

  const loadAnalytics = async () => {
    setLoading(true);
    try {
      await Promise.all([
        loadOverviewStats(),
        loadTopicStats(),
        loadQuestionStats(),
        loadAllAttempts(),
        loadTopics(),
      ]);
    } catch (error) {
      console.error('Error loading analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadOverviewStats = async () => {
    // Get total attempts
    const { count: attemptCount } = await supabase
      .from('quiz_attempts')
      .select('*', { count: 'exact', head: true });

    // Get unique users who took assessments
    const { data: uniqueUsers } = await supabase
      .from('quiz_attempts')
      .select('user_id');
    const uniqueUserCount = new Set(uniqueUsers?.map(u => u.user_id)).size;

    // Get average score
    const { data: attempts } = await supabase
      .from('quiz_attempts')
      .select('percentage');
    const avgScore = attempts?.length > 0 
      ? attempts.reduce((sum, a) => sum + (a.percentage || 0), 0) / attempts.length 
      : 0;

    // Get total questions
    const { count: questionCount } = await supabase
      .from('questions')
      .select('*', { count: 'exact', head: true });

    setOverviewStats({
      totalAttempts: attemptCount || 0,
      totalUsers: uniqueUserCount || 0,
      averageScore: avgScore?.toFixed(1) || 0,
      totalQuestions: questionCount || 0,
    });
  };

  const loadTopics = async () => {
    const { data } = await supabase
      .from('topics')
      .select('*')
      .order('topic_name');
    setTopics(data || []);
  };

  const loadTopicStats = async () => {
    let query = supabase
      .from('quiz_attempts')
      .select(`
        topic_id,
        difficulty,
        percentage,
        score,
        max_score,
        time_spent_seconds,
        topics (topic_name)
      `);

    if (selectedTopic !== 'all') {
      query = query.eq('topic_id', selectedTopic);
    }

    const { data } = await query;

    if (!data || data.length === 0) {
      setTopicStats([]);
      return;
    }

    // Group by topic
    const topicMap = {};
    data.forEach(attempt => {
      const topicName = attempt.topics?.topic_name || 'Unknown';
      if (!topicMap[topicName]) {
        topicMap[topicName] = {
          topicName,
          attempts: 0,
          totalScore: 0,
          totalMaxScore: 0,
          totalTime: 0,
          difficulties: { easy: 0, medium: 0, hard: 0 },
        };
      }
      topicMap[topicName].attempts++;
      topicMap[topicName].totalScore += attempt.score || 0;
      topicMap[topicName].totalMaxScore += attempt.max_score || 0;
      topicMap[topicName].totalTime += attempt.time_spent_seconds || 0;
      topicMap[topicName].difficulties[attempt.difficulty]++;
    });

    const stats = Object.values(topicMap).map(topic => ({
      ...topic,
      averageScore: ((topic.totalScore / topic.totalMaxScore) * 100).toFixed(1),
      averageTime: Math.round(topic.totalTime / topic.attempts / 60), // minutes
    }));

    setTopicStats(stats);
  };

  const loadQuestionStats = async () => {
    // Get all questions with their assessment attempts
    const { data: questions } = await supabase
      .from('questions')
      .select('*');

    // Get all attempts
    const { data: attempts } = await supabase
      .from('quiz_attempts')
      .select('questions, answers, feedback');

    const questionMap = {};

    questions?.forEach(q => {
      questionMap[q.question_id] = {
        questionId: q.question_id,
        content: q.question_text,
        type: q.question_type,
        difficulty: q.difficulty,
        points: q.points,
        timesAsked: 0,
        timesCorrect: 0,
        averageTime: 0,
      };
    });

    // Analyze attempts
    attempts?.forEach(attempt => {
      try {
        const questions = JSON.parse(attempt.questions || '[]');
        const answers = JSON.parse(attempt.answers || '[]');
        const feedback = JSON.parse(attempt.feedback || '[]');

        questions.forEach((q, idx) => {
          if (questionMap[q.question_id]) {
            questionMap[q.question_id].timesAsked++;
            if (feedback[idx]?.correct) {
              questionMap[q.question_id].timesCorrect++;
            }
          }
        });
      } catch (e) {
        console.error('Error parsing attempt data:', e);
      }
    });

    const stats = Object.values(questionMap)
      .map(q => ({
        ...q,
        successRate: q.timesAsked > 0 ? ((q.timesCorrect / q.timesAsked) * 100).toFixed(1) : 0,
      }))
      .sort((a, b) => b.timesAsked - a.timesAsked);

    setQuestionStats(stats);
  };

  const loadAllAttempts = async () => {
    let query = supabase
      .from('quiz_attempts')
      .select(`
        *,
        users (display_name),
        topics (topic_name),
        assessments (title)
      `)
      .order('completed_at', { ascending: false });

    if (selectedTopic !== 'all') {
      query = query.eq('topic_id', selectedTopic);
    }

    const { data } = await query;
    setAllAttempts(data || []);
  };

  const exportToCSV = (data, filename) => {
    if (!data || data.length === 0) {
      alert('No data to export');
      return;
    }

    // Convert data to CSV
    const headers = Object.keys(data[0]);
    const csvContent = [
      headers.join(','),
      ...data.map(row =>
        headers.map(header => {
          const value = row[header];
          // Handle nested objects
          if (typeof value === 'object' && value !== null) {
            return JSON.stringify(value).replace(/,/g, ';');
          }
          // Escape commas and quotes
          return `"${String(value).replace(/"/g, '""')}"`;
        }).join(',')
      ),
    ].join('\n');

    // Download
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${filename}_${new Date().toISOString().split('T')[0]}.csv`;
    link.click();
  };

  const exportTopicStats = () => {
    const csvData = topicStats.map(t => ({
      Topic: t.topicName,
      Attempts: t.attempts,
      'Average Score (%)': t.averageScore,
      'Average Time (min)': t.averageTime,
      'Easy Count': t.difficulties.easy,
      'Medium Count': t.difficulties.medium,
      'Hard Count': t.difficulties.hard,
    }));
    exportToCSV(csvData, 'topic_statistics');
  };

  const exportQuestionStats = () => {
    const csvData = questionStats.map(q => ({
      'Question ID': q.questionId,
      'Question': q.content.substring(0, 100),
      'Type': q.type,
      'Difficulty': q.difficulty,
      'Points': q.points,
      'Times Asked': q.timesAsked,
      'Times Correct': q.timesCorrect,
      'Success Rate (%)': q.successRate,
    }));
    exportToCSV(csvData, 'question_statistics');
  };

  const exportAllAttempts = () => {
    const csvData = allAttempts.map(a => ({
      'Attempt ID': a.attempt_id,
      'User': a.users?.display_name || 'Unknown',
      'Topic': a.topics?.topic_name || 'Unknown',
      'Assessment': a.assessments?.title || 'Unknown',
      'Type': a.quiz_type,
      'Difficulty': a.difficulty,
      'Score': a.score,
      'Max Score': a.max_score,
      'Percentage': a.percentage?.toFixed(1),
      'Time (seconds)': a.time_spent_seconds,
      'Hints Used': a.hints_used,
      'Completed At': new Date(a.completed_at).toLocaleString(),
    }));
    exportToCSV(csvData, 'all_attempts');
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="80vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  const hasNoData = overviewStats.totalAttempts === 0;

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Stack spacing={4}>
        {/* Header */}
        <Box textAlign="center">
          <Headline
              text="Analytics Dashboards"
          />
          <Typography variant="body1" color="text.secondary">
            Comprehensive insights into assessments, topics, and student performance
          </Typography>
        </Box>

        {/* Filter */}
        <Box display="flex" justifyContent="center">
          <FormControl size="small" sx={{ minWidth: 250 }}>
            <InputLabel>Filter by Topic</InputLabel>
            <Select
              value={selectedTopic}
              label="Filter by Topic"
              onChange={(e) => setSelectedTopic(e.target.value)}
            >
              <MenuItem value="all">All Topics</MenuItem>
              {topics.map(topic => (
                <MenuItem key={topic.topic_id} value={topic.topic_id}>
                  {topic.topic_name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>

        {/* Overview Stats Cards - Centered */}
        <Grid container spacing={3} justifyContent="center">
          <Grid item xs={12} sm={6} md={3}>
            <Card elevation={3} sx={{ height: '100%' }}>
              <CardContent>
                <Stack spacing={2} alignItems="center" textAlign="center">
                  <AssessmentIcon sx={{ fontSize: 48, color: 'primary.main' }} />
                  <Box>
                    <Typography variant="h3" fontWeight="bold" color="primary.main">
                      {overviewStats.totalAttempts}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Total Attempts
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
                  <PeopleIcon sx={{ fontSize: 48, color: 'success.main' }} />
                  <Box>
                    <Typography variant="h3" fontWeight="bold" color="success.main">
                      {overviewStats.totalUsers}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Active Users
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
                  <TrendingUpIcon sx={{ fontSize: 48, color: 'warning.main' }} />
                  <Box>
                    <Typography variant="h3" fontWeight="bold" color="warning.main">
                      {overviewStats.averageScore}%
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Average Score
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
                  <QuizIcon sx={{ fontSize: 48, color: 'info.main' }} />
                  <Box>
                    <Typography variant="h3" fontWeight="bold" color="info.main">
                      {overviewStats.totalQuestions}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" mt={1}>
                      Total Questions
                    </Typography>
                  </Box>
                </Stack>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* No Data Message */}
        {hasNoData && (
          <Alert severity="info" icon={<BarChartIcon />} sx={{ maxWidth: 600, mx: 'auto' }}>
            <AlertTitle sx={{ fontWeight: 'bold' }}>No Data Available Yet</AlertTitle>
            It looks like no students have completed any assessments yet. Once students start taking assessments, you'll see detailed analytics here including:
            <Box component="ul" sx={{ mt: 1, mb: 0 }}>
              <li>Topic performance and difficulty statistics</li>
              <li>Individual question success rates</li>
              <li>Student attempt history and scores</li>
            </Box>
          </Alert>
        )}

        {/* Tabs - Only show if there's data */}
        {!hasNoData && (
          <>
            <Paper elevation={3} sx={{ borderRadius: 2 }}>
              <Tabs value={tab} onChange={(e, v) => setTab(v)} variant="fullWidth">
                <Tab label="📚 Topic Statistics" />
                <Tab label="❓ Question Statistics" />
                <Tab label="📝 All Attempts" />
              </Tabs>
            </Paper>

            {/* Topic Statistics */}
            {tab === 0 && (
              <Paper elevation={3} sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h5" fontWeight="bold">
                      Topic Performance & Difficulty
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<DownloadIcon />}
                      onClick={exportTopicStats}
                      disabled={topicStats.length === 0}
                    >
                      Export CSV
                    </Button>
                  </Stack>

                  {topicStats.length === 0 ? (
                    <Alert severity="info" sx={{ mt: 2 }}>
                      <AlertTitle>No Topic Data</AlertTitle>
                      No assessment attempts found for the selected filter. Try selecting "All Topics" or wait for students to complete assessments.
                    </Alert>
                  ) : (
                    <TableContainer>
                      <Table>
                        <TableHead>
                          <TableRow sx={{ bgcolor: 'grey.100' }}>
                            <TableCell sx={{ fontWeight: 'bold' }}>Topic</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Attempts</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Avg Score</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Avg Time</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold' }}>Difficulty Distribution</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {topicStats.map((topic, idx) => (
                            <TableRow key={idx} hover>
                              <TableCell>{topic.topicName}</TableCell>
                              <TableCell align="center">{topic.attempts}</TableCell>
                              <TableCell align="center">
                                <Chip
                                  label={`${topic.averageScore}%`}
                                  color={topic.averageScore >= 70 ? 'success' : 'error'}
                                  size="small"
                                />
                              </TableCell>
                              <TableCell align="center">{topic.averageTime} min</TableCell>
                              <TableCell align="center">
                                <Stack direction="row" spacing={1} justifyContent="center">
                                  <Chip label={`Easy: ${topic.difficulties.easy}`} size="small" color="success" />
                                  <Chip label={`Med: ${topic.difficulties.medium}`} size="small" color="warning" />
                                  <Chip label={`Hard: ${topic.difficulties.hard}`} size="small" color="error" />
                                </Stack>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Stack>
              </Paper>
            )}

            {/* Question Statistics */}
            {tab === 1 && (
              <Paper elevation={3} sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h5" fontWeight="bold">
                      Question Item Analysis
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<DownloadIcon />}
                      onClick={exportQuestionStats}
                      disabled={questionStats.length === 0}
                    >
                      Export CSV
                    </Button>
                  </Stack>

                  {questionStats.length === 0 ? (
                    <Alert severity="info" sx={{ mt: 2 }}>
                      <AlertTitle>No Question Data</AlertTitle>
                      No questions have been asked yet. Questions will appear here once students start taking assessments.
                    </Alert>
                  ) : (
                    <TableContainer sx={{ maxHeight: 600 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Question</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Type</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Difficulty</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Points</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Times Asked</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Success Rate</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {questionStats.map((q) => (
                            <TableRow key={q.questionId} hover>
                              <TableCell sx={{ maxWidth: 400 }}>
                                <Typography variant="body2" noWrap>
                                  {q.content}
                                </Typography>
                              </TableCell>
                              <TableCell align="center">
                                <Chip label={q.type} size="small" variant="outlined" />
                              </TableCell>
                              <TableCell align="center">
                                <Chip
                                  label={q.difficulty}
                                  size="small"
                                  color={q.difficulty === 'easy' ? 'success' : q.difficulty === 'medium' ? 'warning' : 'error'}
                                />
                              </TableCell>
                              <TableCell align="center">{q.points}</TableCell>
                              <TableCell align="center">
                                <Typography variant="body2" fontWeight="bold">
                                  {q.timesAsked}
                                </Typography>
                              </TableCell>
                              <TableCell align="center">
                                <Chip
                                  label={`${q.successRate}%`}
                                  size="small"
                                  color={q.successRate >= 70 ? 'success' : q.successRate >= 50 ? 'warning' : 'error'}
                                />
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Stack>
              </Paper>
            )}

            {/* All Attempts */}
            {tab === 2 && (
              <Paper elevation={3} sx={{ p: 3 }}>
                <Stack spacing={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center">
                    <Typography variant="h5" fontWeight="bold">
                      All Assessment Attempts
                    </Typography>
                    <Button
                      variant="contained"
                      startIcon={<DownloadIcon />}
                      onClick={exportAllAttempts}
                      disabled={allAttempts.length === 0}
                    >
                      Export CSV
                    </Button>
                  </Stack>

                  {allAttempts.length === 0 ? (
                    <Alert severity="info" sx={{ mt: 2 }}>
                      <AlertTitle>No Attempt Data</AlertTitle>
                      No assessment attempts found. Students' attempts will appear here once they start completing assessments.
                    </Alert>
                  ) : (
                    <TableContainer sx={{ maxHeight: 600 }}>
                      <Table stickyHeader>
                        <TableHead>
                          <TableRow>
                            <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>User</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Topic</TableCell>
                            <TableCell sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Assessment</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Type</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Score</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Time</TableCell>
                            <TableCell align="center" sx={{ fontWeight: 'bold', bgcolor: 'grey.100' }}>Date</TableCell>
                          </TableRow>
                        </TableHead>
                        <TableBody>
                          {allAttempts.map((attempt) => (
                            <TableRow key={attempt.attempt_id} hover>
                              <TableCell>{attempt.users?.display_name || 'Unknown'}</TableCell>
                              <TableCell>{attempt.topics?.topic_name || 'Unknown'}</TableCell>
                              <TableCell>{attempt.assessments?.title || 'Unknown'}</TableCell>
                              <TableCell align="center">
                                <Chip label={attempt.quiz_type} size="small" />
                              </TableCell>
                              <TableCell align="center">
                                <Typography variant="body2" fontWeight="bold">
                                  {attempt.score}/{attempt.max_score}
                                </Typography>
                                <Typography variant="caption" color="text.secondary">
                                  ({attempt.percentage?.toFixed(1)}%)
                                </Typography>
                              </TableCell>
                              <TableCell align="center">
                                {Math.round(attempt.time_spent_seconds / 60)} min
                              </TableCell>
                              <TableCell align="center">
                                <Typography variant="caption">
                                  {new Date(attempt.completed_at).toLocaleDateString()}
                                </Typography>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </TableContainer>
                  )}
                </Stack>
              </Paper>
            )}
          </>
        )}
      </Stack>
    </Container>
  );
}

export default AdminAnalytics;
