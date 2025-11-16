import { useEffect, useState } from "react";
import {
  Container,
  Typography,
  Box,
  Button,
  Alert,
  Snackbar,
} from "@mui/material";
import { useLocation, useParams } from "react-router-dom";
import AddIcon from "@mui/icons-material/Add";

import QuestionList from "../components/question/QuestionList";
import QuestionForm from "../components/question/QuestionForm";
import {
  fetchQuestionsByAssessmentId,
  createQuestion,
  updateQuestion,
  deleteQuestion,
} from "../services/question";

const ManageAssessment = () => {
  const location = useLocation();
  const { id } = useParams();
  const assessment = location.state;

  const [questions, setQuestions] = useState([]);
  const [openForm, setOpenForm] = useState(false);
  const [selectedQuestion, setSelectedQuestion] = useState(null);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });

  useEffect(() => {
    loadQuestions();
  }, [id]);

  const loadQuestions = async () => {
    const data = await fetchQuestionsByAssessmentId(id);
    setQuestions(data);
  };

  const handleSaveQuestion = async (questionData, questionId) => {
    if (questionId) {
      const result = await updateQuestion(questionId, questionData);
      if (result.success) {
        setSnackbar({
          open: true,
          message: "Question updated successfully!",
          severity: "success",
        });
        loadQuestions();
      } else {
        setSnackbar({
          open: true,
          message: `Error: ${result.error}`,
          severity: "error",
        });
      }
    } else {
      const result = await createQuestion(questionData);
      if (result.success) {
        setSnackbar({
          open: true,
          message: "Question created successfully!",
          severity: "success",
        });
        loadQuestions();
      } else {
        setSnackbar({
          open: true,
          message: `Error: ${result.error}`,
          severity: "error",
        });
      }
    }
    setOpenForm(false);
    setSelectedQuestion(null);
  };

  const handleEditQuestion = (question) => {
    setSelectedQuestion(question);
    setOpenForm(true);
  };

  const handleDeleteQuestion = async (questionId) => {
    if (window.confirm("Are you sure you want to delete this question?")) {
      const result = await deleteQuestion(questionId);
      if (result.success) {
        setSnackbar({
          open: true,
          message: "Question deleted successfully!",
          severity: "success",
        });
        loadQuestions();
      } else {
        setSnackbar({
          open: true,
          message: `Error: ${result.error}`,
          severity: "error",
        });
      }
    }
  };

  const handleAddQuestion = () => {
    setSelectedQuestion(null);
    setOpenForm(true);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Typography variant="h2" gutterBottom>
          {assessment?.title || "Assessment"}
        </Typography>

        <Typography variant="body1" color="text.secondary" paragraph>
          {assessment?.description}
        </Typography>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            mb: 3,
          }}
        >
          <Typography variant="h5">Questions ({questions.length})</Typography>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddQuestion}
          >
            Add Question
          </Button>
        </Box>

        <QuestionList
          questions={questions}
          onEdit={handleEditQuestion}
          onDelete={handleDeleteQuestion}
        />

        <QuestionForm
          open={openForm}
          onClose={() => {
            setOpenForm(false);
            setSelectedQuestion(null);
          }}
          onSave={handleSaveQuestion}
          question={selectedQuestion}
          assessmentId={id}
        />

        <Snackbar
          open={snackbar.open}
          autoHideDuration={6000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert severity={snackbar.severity} sx={{ width: "100%" }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
};

export default ManageAssessment;
