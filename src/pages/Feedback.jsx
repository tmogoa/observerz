import { useLocation, useNavigate } from "react-router-dom";
import {
  Container,
  Stack,
  Typography,
  Paper,
  Box,
  Card,
  CardContent,
  Grid,
  Chip,
  Divider,
  Button,
  LinearProgress,
  Alert,
  AlertTitle,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import CancelIcon from "@mui/icons-material/Cancel";
import EmojiEventsIcon from "@mui/icons-material/EmojiEvents";
import TimerIcon from "@mui/icons-material/Timer";
import AssignmentIcon from "@mui/icons-material/Assignment";
import HomeIcon from "@mui/icons-material/Home";
import RefreshIcon from "@mui/icons-material/Refresh";
import { MuiMarkdown, getOverrides } from "mui-markdown";
import { Highlight, themes } from "prism-react-renderer";

const Feedback = () => {
  const {
    state: { assessment, questions, answers, feedback },
  } = useLocation();
  const navigate = useNavigate();

  const { h1, h2, h3, h4, h5, h6, ...rest } = getOverrides({
    Highlight,
    themes,
    theme: themes.github,
  });

  const totalPoints = feedback.reduce((sum, f) => sum + (f.pointsAwarded || 0), 0);
  const maxPoints = questions.reduce((sum, q) => sum + (q.points || 0), 0);
  const percentage = maxPoints > 0 ? (totalPoints / maxPoints) * 100 : 0;
  const correctCount = feedback.filter((f) => f.correct).length;
  const isPassing = percentage >= (assessment.passing_score_percentage || 70);

  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case "easy":
        return "success";
      case "medium":
        return "warning";
      case "hard":
        return "error";
      default:
        return "default";
    }
  };

  const getQuestionTypeLabel = (type) => {
    switch (type) {
      case "mcq":
        return "Multiple Choice";
      case "short_question":
        return "Short Answer";
      case "long_question":
        return "Long Answer";
      case "code_question":
        return "Coding";
      default:
        return type;
    }
  };

  return (
    <Container maxWidth="lg" sx={{ py: 4 }}>
      <Stack spacing={3}>
        {/* Header */}
        <Stack direction="row" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h4" fontWeight="bold">
              Assessment Results
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {assessment.title}
            </Typography>
          </Box>
          <Stack direction="row" spacing={2}>
            <Button
              variant="outlined"
              size="small"
              startIcon={<RefreshIcon />}
              onClick={() => navigate(`/assessments/${assessment.id}`)}
            >
              Retry
            </Button>
            <Button
              variant="contained"
              size="small"
              startIcon={<HomeIcon />}
              onClick={() => navigate("/assessments")}
            >
              Back to Assessments
            </Button>
          </Stack>
        </Stack>

        {/* Score Progress Bar */}
        <Paper 
          elevation={2} 
          sx={{ 
            p: 3, 
            borderRadius: 2,
            background: 'linear-gradient(to right, #f5f7fa 0%, #ffffff 100%)'
          }}
        >
          <Stack direction="row" spacing={3} alignItems="center">
            <EmojiEventsIcon 
              sx={{ 
                fontSize: 48, 
                color: isPassing ? '#56ab2f' : '#ff6b6b'
              }} 
            />
            <Box sx={{ flex: 1 }}>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                <Typography variant="h6" fontWeight="bold">
                  Your Score: {percentage.toFixed(1)}%
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {totalPoints} / {maxPoints} points
                </Typography>
              </Stack>
              <Box sx={{ position: 'relative' }}>
                <LinearProgress
                  variant="determinate"
                  value={percentage}
                  sx={{
                    height: 16,
                    borderRadius: 2,
                    bgcolor: 'grey.200',
                    '& .MuiLinearProgress-bar': {
                      borderRadius: 2,
                      background: percentage >= 90 
                        ? 'linear-gradient(90deg, #667eea 0%, #764ba2 100%)'
                        : percentage >= 70
                        ? 'linear-gradient(90deg, #56ab2f 0%, #a8e063 100%)'
                        : percentage >= 50
                        ? 'linear-gradient(90deg, #f093fb 0%, #f5576c 100%)'
                        : 'linear-gradient(90deg, #ff6b6b 0%, #ee5a6f 100%)',
                    },
                  }}
                />
                {/* Passing threshold marker */}
                <Box
                  sx={{
                    position: 'absolute',
                    left: `${assessment.passing_score_percentage || 70}%`,
                    top: -4,
                    bottom: -4,
                    width: 2,
                    bgcolor: 'grey.500',
                    '&::before': {
                      content: '""',
                      position: 'absolute',
                      top: -6,
                      left: -3,
                      width: 0,
                      height: 0,
                      borderLeft: '4px solid transparent',
                      borderRight: '4px solid transparent',
                      borderTop: '6px solid',
                      borderTopColor: 'grey.500',
                    },
                  }}
                />
              </Box>
              <Stack direction="row" justifyContent="space-between" mt={0.5}>
                <Typography variant="caption" color="text.secondary">
                  0%
                </Typography>
                <Typography variant="caption" color="text.secondary" fontWeight="bold">
                  Pass: {assessment.passing_score_percentage || 70}%
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  100%
                </Typography>
              </Stack>
            </Box>
          </Stack>
        </Paper>

        {/* Summary Stats - Centered */}
        <Grid container spacing={2} justifyContent="center">
          <Grid item xs={6} sm={3}>
            <Card elevation={2} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: "center", py: 2 }}>
                <AssignmentIcon sx={{ fontSize: 28, color: "primary.main", mb: 0.5 }} />
                <Typography variant="h5" fontWeight="bold">
                  {questions.length}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Total Questions
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} sm={3}>
            <Card elevation={2} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: "center", py: 2 }}>
                <CheckCircleIcon sx={{ fontSize: 28, color: "success.main", mb: 0.5 }} />
                <Typography variant="h5" fontWeight="bold">
                  {correctCount}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Correct Answers
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} sm={3}>
            <Card elevation={2} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: "center", py: 2 }}>
                <CancelIcon sx={{ fontSize: 28, color: "error.main", mb: 0.5 }} />
                <Typography variant="h5" fontWeight="bold">
                  {questions.length - correctCount}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Incorrect Answers
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={6} sm={3}>
            <Card elevation={2} sx={{ height: '100%' }}>
              <CardContent sx={{ textAlign: "center", py: 2 }}>
                <TimerIcon sx={{ fontSize: 28, color: "warning.main", mb: 0.5 }} />
                <Typography variant="h5" fontWeight="bold">
                  {assessment.time_limit_minutes || "-"}
                </Typography>
                <Typography variant="caption" color="text.secondary" display="block">
                  Minutes Allowed
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>

        {/* Pass/Fail Alert */}
        {isPassing ? (
          <Alert severity="success" icon={<CheckCircleIcon />}>
            <AlertTitle sx={{ fontWeight: "bold" }}>Congratulations!</AlertTitle>
            You passed with {percentage.toFixed(1)}%. Passing score was{" "}
            {assessment.passing_score_percentage || 70}%.
          </Alert>
        ) : (
          <Alert severity="error" icon={<CancelIcon />}>
            <AlertTitle sx={{ fontWeight: "bold" }}>Keep Trying!</AlertTitle>
            You scored {percentage.toFixed(1)}%. Passing score is{" "}
            {assessment.passing_score_percentage || 70}%. Review the feedback and try again!
          </Alert>
        )}

        {/* Question Feedback */}
        <Paper elevation={1} sx={{ p: 2 }}>
          <Typography variant="h6" fontWeight="bold" gutterBottom>
            Detailed Feedback
          </Typography>

          <Stack spacing={3} sx={{ mt: 2 }}>
            {questions.map((q, idx) => {
              const isCorrect = feedback[idx]?.correct;
              const pointsAwarded = feedback[idx]?.pointsAwarded || 0;

              return (
                <Card
                  key={idx}
                  variant="outlined"
                  sx={{
                    borderLeft: 3,
                    borderLeftColor: isCorrect ? "success.main" : "error.main",
                  }}
                >
                  <CardContent>
                    <Stack spacing={2}>
                      {/* Question Header */}
                      <Stack
                        direction="row"
                        justifyContent="space-between"
                        alignItems="flex-start"
                        flexWrap="wrap"
                        gap={1}
                      >
                        <Box sx={{ flex: 1 }}>
                          <Stack direction="row" spacing={1} alignItems="center" mb={1}>
                            <Chip label={`Q${idx + 1}`} size="small" color="primary" />
                            <Chip
                              label={getQuestionTypeLabel(q.type)}
                              size="small"
                              variant="outlined"
                            />
                            <Chip
                              label={q.difficulty}
                              size="small"
                              color={getDifficultyColor(q.difficulty)}
                            />
                          </Stack>
                          <Typography variant="body1" fontWeight="medium">
                            {q.content}
                          </Typography>
                        </Box>

                        <Stack direction="row" spacing={1} alignItems="center">
                          {isCorrect ? (
                            <CheckCircleIcon sx={{ color: "success.main", fontSize: 24 }} />
                          ) : (
                            <CancelIcon sx={{ color: "error.main", fontSize: 24 }} />
                          )}
                          <Typography variant="body1" fontWeight="bold">
                            {pointsAwarded}/{q.points} pts
                          </Typography>
                        </Stack>
                      </Stack>

                      <Divider />

                      {/* Your Answer */}
                      <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight="bold">
                          YOUR ANSWER:
                        </Typography>
                        <Paper variant="outlined" sx={{ p: 1.5, mt: 0.5, bgcolor: "grey.50" }}>
                          {q.type === "code_question" ? (
                            <MuiMarkdown
                              Highlight={Highlight}
                              themes={themes}
                              prismTheme={themes.github}
                            >
                              {`\`\`\`cpp\n${answers[idx]}\n\`\`\``}
                            </MuiMarkdown>
                          ) : (
                            <Typography variant="body2">
                              {answers[idx] || <em>No answer provided</em>}
                            </Typography>
                          )}
                        </Paper>
                      </Box>

                      {/* Feedback */}
                      <Box>
                        <Typography variant="caption" color="text.secondary" fontWeight="bold">
                          FEEDBACK:
                        </Typography>
                        <Paper
                          variant="outlined"
                          sx={{
                            p: 1.5,
                            mt: 0.5,
                            bgcolor: isCorrect ? "success.50" : "error.50",
                            borderColor: isCorrect ? "success.main" : "error.main",
                          }}
                        >
                          {q.type === "mcq" || q.type === "short_question" ? (
                            <>
                              <Typography variant="body2">
                                {isCorrect ? "✅ Correct!" : "❌ Incorrect"}
                              </Typography>
                              {q.type === "mcq" && !isCorrect && q.correct_answer && (
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                                  <strong>Correct:</strong> {q.correct_answer.join(", ")}
                                </Typography>
                              )}
                              {q.type === "short_question" &&
                                !isCorrect &&
                                q.short_answer_variants && (
                                  <Typography
                                    variant="body2"
                                    color="text.secondary"
                                    sx={{ mt: 0.5 }}
                                  >
                                    <strong>Acceptable:</strong>{" "}
                                    {q.short_answer_variants.join(", ")}
                                  </Typography>
                                )}
                            </>
                          ) : (
                            <MuiMarkdown
                              Highlight={Highlight}
                              themes={themes}
                              prismTheme={themes.github}
                              overrides={{ ...rest }}
                            >
                              {feedback[idx]?.feedback || "No feedback available"}
                            </MuiMarkdown>
                          )}
                        </Paper>
                      </Box>
                    </Stack>
                  </CardContent>
                </Card>
              );
            })}
          </Stack>
        </Paper>
      </Stack>
    </Container>
  );
};

export default Feedback;
