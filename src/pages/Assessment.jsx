import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import CheckCircleOutlineIcon from "@mui/icons-material/CheckCircleOutline";
import CircleOutlined from "@mui/icons-material/CircleOutlined";
import {
  Box,
  Button,
  Container,
  Divider,
  Grid,
  LinearProgress,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  Pagination,
  Stack,
  Typography,
} from "@mui/material";
import Countdown from "react-countdown";

import { fetchAssessment } from "../services/assessment";
import { createAttempt } from "../services/assessmentAttempt";
import { updateLeaderboardAfterAttempt } from "../services/leaderboard";
import { fetchQuestionsByAssessmentId } from "../services/question";

import SubmitAssessmentDialog from "../components/assessment/SubmitAssessmentDialog";
import CodeQuestionView from "../components/question/CodeQuestionView";
import LongQuestionView from "../components/question/LongQuestionView";
import MCQuestionView from "../components/question/MCQuestionView";
import ShortQuestionView from "../components/question/ShortQuestionView";

import { gradeCodeQuestion, gradeLongAnswerQuestion } from "../services/groq";
import { useAuth } from "../util/AuthContext";
import { supabase } from "../util/api";

/**
 * @returns assessment page
 * @todo paginate questions pane
 * @todo display hints
 */
const Assessment = () => {
  const location = useLocation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();

  const [assessment, setAssessment] = useState(location.state);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [answers, setAnswers] = useState([]);
  const [hintsUsed, setHintsUsed] = useState([]);
  const [currentAnswer, setCurrentAnswer] = useState(null);
  const [numAnswered, setNumAnswered] = useState(0);
  const [progress, setProgress] = useState(0);
  const [open, setOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [startTime] = useState(Date.now());

  useEffect(() => {
    async function getAssessment() {
      setAssessment(await fetchAssessment(id));
    }
    if (!assessment) getAssessment();
  }, []);

  useEffect(() => {
    async function getQuestions() {
      const _questions = await fetchQuestionsByAssessmentId(assessment.id);
      setQuestions(_questions);
      setAnswers(new Array(_questions.length).fill(null));
      setHintsUsed(new Array(_questions.length).fill(0));
      setCurrentQuestion(_questions?.[0]);
      setCurrentAnswer(null);
    }
    if (assessment) getQuestions();
  }, [assessment]);

  useEffect(() => {
    // update progress bar
    setNumAnswered(countAnswers());
    setProgress((countAnswers() * 100) / answers.length);
  }, [answers]);

  function countAnswers() {
    return answers.filter((a) => !!a).length;
  }

  /**
   * Update answer for the current question
   * @param {any} answer
   */
  function handleAnswer(answer) {
    setAnswers((A) => A.map((a, idx) => (idx === currentIdx ? answer : a)));
  }

  /**
   * Assuming every question has 3 hints
   */
  function handleHint(idx) {
    if (hintsUsed[idx] < 3) {
      const newHintsUsed = [...hintsUsed];
      newHintsUsed[idx] += 1;

      setHintsUsed(newHintsUsed);
    }
  }

  /**
   * @todo obtain `user_id` from auth
   */
  async function handleSubmit() {
    const stopTime = Date.now();

    setLoading(true);

    const { feedback, score } = await grade();

    const maxScore = questions?.reduce((total, q) => total + q?.points, 0);
    const totalHintsUsed = hintsUsed.reduce((total, num) => total + num, 0);
    //const percentage = (score / maxScore) * 100;

    const { data: userData, error: userError } = await supabase
      .from("users")
      .select("user_id")
      .eq("id", user.id)
      .single();

    if (userError) {
      console.error("Error fetching user:", userError);
      setLoading(false);
      return;
    }

    const payload = {
      user_id: userData.user_id,
      topic_id: assessment?.topic_id,
      assessment_id: assessment.assessment_id,
      quiz_type: assessment?.assessment_type,
      difficulty: assessment?.difficulty,
      questions: JSON.stringify(questions),
      answers: JSON.stringify(answers),
      score: score,
      max_score: maxScore,
      time_spent_seconds: Math.floor((stopTime - startTime) / 1000),
      attempt_number: 1, //todo
      hints_used: totalHintsUsed,
      feedback: JSON.stringify(feedback),
      //percentage: percentage,
    };

    const success = await createAttempt(payload);

    if (success) {
      await updateLeaderboardAfterAttempt(userData.user_id, payload);
    }

    setLoading(false);

    if (!success) return;

    toFeedbackPage(feedback);
  }

  async function grade() {
    setLoading(true);
    const feedback = [];
    let score = 0;
    for (let i = 0; i < answers.length; i++) {
      const question = questions[i];
      const answer = answers[i];

      if (!answer) {
        feedback.push({
          correct: false,
          message: "Question not answered",
          pointsAwarded: 0,
        });
        continue;
      }

      switch (question.type) {
        case "mcq":
          const correctChoice = answer.includes(question?.correct_answer);
          const points = correctChoice ? question.points : 0;
          score += points;
          feedback.push({ correct: correctChoice, pointsAwarded: points });
          break;
        case "short_question":
          const correct =
            question?.short_answer_variants?.includes(answer) || false;
          const pointsAwarded = correct ? question.points : 0;
          score += pointsAwarded;
          feedback.push({ correct: correct, pointsAwarded: pointsAwarded });
          break;
        case "long_question":
          const gradingLong = await gradeLongAnswerQuestion(question, answer);
          score = score + (gradingLong?.pointsAwarded || 0);
          feedback.push(
            gradingLong || {
              correct: false,
              message: "Grading failed",
              pointsAwarded: 0,
            }
          );
          break;
        case "code_question":
          const gradingCode = await gradeCodeQuestion(question, answer);
          score = score + (gradingCode?.pointsAwarded || 0);
          feedback.push(
            gradingCode || {
              correct: false,
              message: "Grading failed",
              pointsAwarded: 0,
            }
          );
          break;
        default:
          feedback.push({
            correct: false,
            message: "Unknown question type",
            pointsAwarded: 0,
          });
          break;
      }
    }

    return { feedback, score };
  }

  function toFeedbackPage(feedback) {
    navigate(`/feedback/${assessment.id}`, {
      state: { assessment, questions, answers, feedback },
    });
  }

  function handleChange(_event, value) {
    setCurrentIdx(value - 1);
    setCurrentQuestion(questions[value - 1]);
    setCurrentAnswer(answers[value - 1]);
  }

  function colorIdx(hours, minutes, seconds) {
    const colors = ["error", "warning", "success", "success"];
    const numSeconds = hours * 3600 + minutes * 60 + seconds;
    const percent = (numSeconds * 100) / (assessment?.time_limit_minutes * 60);
    const idx = Math.floor(percent / 25);
    return colors[idx === 0 ? idx : idx - 1];
  }

  function countdown({ hours, minutes, seconds, completed }) {
    if (completed) {
      setOpen(true);
      handleSubmit();
    } else {
      return (
        <Typography
          variant="h6"
          sx={{ p: 1 }}
          color={colorIdx(hours, minutes, seconds)}
        >
          {hours}:{minutes}:{seconds}
        </Typography>
      );
    }
  }

  return (
    <Grid container>
      <Grid size={3} sx={{ height: "100%", p: 1 }}>
        <Box sx={{ p: 2 }}>
          <Typography variant="subtitle1" gutterBottom>
            {assessment?.title}
          </Typography>
          <Typography variant="subtitle2" gutterBottom>
            {assessment?.description}
          </Typography>
          <Stack direction="row" alignItems="center" gap={1}>
            <LinearProgress
              variant="determinate"
              value={progress}
              sx={{ borderRadius: 2, flexGrow: 1 }}
            />

            <Typography variant="caption">
              {numAnswered}/{answers.length}
            </Typography>
          </Stack>
        </Box>
        <Box>
          <List>
            <Divider />
            {questions.map((question, idx) => (
              <ListItem
                disablePadding
                divider
                key={question?.question_id}
                sx={
                  currentQuestion &&
                  question.question_id === currentQuestion.question_id && {
                    border: 2,
                    borderColor: "primary.main",
                    color: "primary.main",
                  }
                }
              >
                <ListItemButton
                  onClick={() => {
                    setCurrentIdx(idx);
                    setCurrentQuestion(question);
                    setCurrentAnswer(answers[idx]);
                  }}
                >
                  {!!answers[idx] ? (
                    <CheckCircleOutlineIcon />
                  ) : (
                    <CircleOutlined />
                  )}
                  <Typography variant="body2" sx={{ mx: 1 }}>
                    {idx + 1}
                  </Typography>
                  <ListItemText
                    primary={question?.content}
                    slotProps={{
                      primary: {
                        noWrap: true,
                        variant: "body2",
                      },
                    }}
                  />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
        </Box>
      </Grid>

      <Grid
        size={9}
        sx={{ height: "100%", borderLeft: 1, borderColor: "divider" }}
      >
        <Container
          sx={{
            px: 2,
            display: "flex",
            alignItems: "end",
            flexDirection: "column",
          }}
        >
          {assessment?.time_limit_minutes && (
            <Countdown
              date={startTime + assessment?.time_limit_minutes * 60 * 1000}
              renderer={countdown}
              zeroPadTime={2}
            />
          )}
          {(() => {
            switch (currentQuestion?.type) {
              case "mcq":
                return (
                  <MCQuestionView
                    idx={currentIdx}
                    question={currentQuestion}
                    onAnswer={handleAnswer}
                    onHint={handleHint}
                    hintsUsed={hintsUsed}
                    savedAnswer={currentAnswer}
                  />
                );
              case "long_question":
                return (
                  <LongQuestionView
                    idx={currentIdx}
                    question={currentQuestion}
                    onAnswer={handleAnswer}
                    onHint={handleHint}
                    hintsUsed={hintsUsed}
                    savedAnswer={currentAnswer}
                  />
                );
              case "code_question":
                return (
                  <CodeQuestionView
                    idx={currentIdx}
                    question={currentQuestion}
                    onAnswer={handleAnswer}
                    onHint={handleHint}
                    hintsUsed={hintsUsed}
                    savedAnswer={currentAnswer}
                  />
                );
              default: // short_question
                return (
                  <ShortQuestionView
                    idx={currentIdx}
                    question={currentQuestion}
                    onAnswer={handleAnswer}
                    onHint={handleHint}
                    hintsUsed={hintsUsed}
                    savedAnswer={currentAnswer}
                  />
                );
            }
          })()}
        </Container>

        <Stack
          direction="row"
          justifyContent="space-around"
          alignItems="center"
          sx={{ p: 2 }}
        >
          <Pagination
            count={questions.length}
            page={currentIdx + 1}
            onChange={handleChange}
            showFirstButton
            showLastButton
          />
          <Button
            variant="contained"
            size="large"
            color="success"
            onClick={() => setOpen(true)}
          >
            Submit
          </Button>

          <SubmitAssessmentDialog
            open={open}
            onClose={() => setOpen(false)}
            onSubmit={handleSubmit}
            numQuestions={questions.length}
            numAnswered={numAnswered}
            loading={loading}
          />
        </Stack>
      </Grid>
    </Grid>
  );
};

export default Assessment;
