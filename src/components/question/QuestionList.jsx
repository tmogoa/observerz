import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip,
  Stack,
} from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';

const QuestionList = ({ questions, onEdit, onDelete }) => {
  const getDifficultyColor = (difficulty) => {
    switch (difficulty) {
      case 'easy':
        return 'success';
      case 'medium':
        return 'warning';
      case 'hard':
        return 'error';
      default:
        return 'default';
    }
  };

  const getTypeLabel = (type) => {
    switch (type) {
      case 'mcq':
        return 'Multiple Choice';
      case 'short':
        return 'Short Answer';
      case 'code':
        return 'Code Challenge';
      case 'long':
        return 'Long Answer';
      default:
        return type;
    }
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
      {questions.length === 0 ? (
        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center', py: 4 }}>
          No questions yet. Click "Add Question" to create one.
        </Typography>
      ) : (
        questions.map((question, index) => (
          <Card key={question.question_id} variant="outlined">
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start' }}>
                <Box sx={{ flex: 1 }}>
                  <Stack direction="row" spacing={1} sx={{ mb: 1 }}>
                    <Chip label={`Q${index + 1}`} size="small" />
                    <Chip label={getTypeLabel(question.type)} size="small" color="primary" />
                    <Chip
                      label={question.difficulty}
                      size="small"
                      color={getDifficultyColor(question.difficulty)}
                    />
                    <Chip label={`${question.points} pts`} size="small" variant="outlined" />
                  </Stack>

                  <Typography variant="body1" sx={{ mb: 1 }}>
                    {question.content}
                  </Typography>

                  {question.type === 'mcq' && question.options && (
                    <Box sx={{ ml: 2, mt: 1 }}>
                      {question.options.map((option, idx) => (
                        <Typography
                          key={idx}
                          variant="body2"
                          color={
                            question.correct_answer?.includes(option)
                              ? 'success.main'
                              : 'text.secondary'
                          }
                          sx={{ fontWeight: question.correct_answer?.includes(option) ? 'bold' : 'normal' }}
                        >
                          {String.fromCharCode(65 + idx)}. {option}
                          {question.correct_answer?.includes(option) && ' ✓'}
                        </Typography>
                      ))}
                    </Box>
                  )}

                  {question.hint && (
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                      💡 Hint: {question.hint}
                    </Typography>
                  )}
                </Box>

                <Stack direction="row" spacing={1}>
                  <IconButton onClick={() => onEdit(question)} size="small" color="primary">
                    <EditIcon />
                  </IconButton>
                  <IconButton onClick={() => onDelete(question.question_id)} size="small" color="error">
                    <DeleteIcon />
                  </IconButton>
                </Stack>
              </Box>
            </CardContent>
          </Card>
        ))
      )}
    </Box>
  );
};

export default QuestionList;
