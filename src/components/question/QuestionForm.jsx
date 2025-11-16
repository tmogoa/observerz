import { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  MenuItem,
  Box,
  IconButton,
  Typography,
  Chip,
  Stack,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import AddIcon from '@mui/icons-material/Add';

const QuestionForm = ({ open, onClose, onSave, question, assessmentId }) => {
  const [formData, setFormData] = useState({
    content: '',
    type: 'mcq',
    options: ['', '', '', ''],
    correct_answer: [],
    hint: '',
    difficulty: 'medium',
    points: 10,
  });

  useEffect(() => {
    if (question) {
      setFormData({
        content: question.content || '',
        type: question.type || 'mcq',
        options: question.options || ['', '', '', ''],
        correct_answer: question.correct_answer || [],
        hint: question.hint || '',
        difficulty: question.difficulty || 'medium',
        points: question.points || 10,
      });
    } else {
      // Reset form for new question
      setFormData({
        content: '',
        type: 'mcq',
        options: ['', '', '', ''],
        correct_answer: [],
        hint: '',
        difficulty: 'medium',
        points: 10,
      });
    }
  }, [question, open]);

  const handleSubmit = () => {
    const submitData = {
      ...formData,
      assessment_id: assessmentId,
    };
    
    onSave(submitData, question?.question_id);
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...formData.options];
    newOptions[index] = value;
    setFormData({ ...formData, options: newOptions });
  };

  const addOption = () => {
    setFormData({
      ...formData,
      options: [...formData.options, ''],
    });
  };

  const removeOption = (index) => {
    const newOptions = formData.options.filter((_, i) => i !== index);
    setFormData({ ...formData, options: newOptions });
  };

  const toggleCorrectAnswer = (index) => {
    const answer = formData.options[index];
    const isSelected = formData.correct_answer.includes(answer);
    
    const newCorrectAnswer = isSelected
      ? formData.correct_answer.filter(a => a !== answer)
      : [...formData.correct_answer, answer];
    
    setFormData({ ...formData, correct_answer: newCorrectAnswer });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {question ? 'Edit Question' : 'Create New Question'}
      </DialogTitle>
      <DialogContent>
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2, mt: 2 }}>
          {/* Question Type */}
          <TextField
            select
            label="Question Type"
            value={formData.type}
            onChange={(e) => setFormData({ ...formData, type: e.target.value })}
            fullWidth
          >
            <MenuItem value="mcq">Multiple Choice</MenuItem>
            <MenuItem value="short">Short Answer</MenuItem>
            <MenuItem value="code">Code Challenge</MenuItem>
            <MenuItem value="long">Long Answer</MenuItem>
          </TextField>

          {/* Question Content */}
          <TextField
            label="Question"
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            multiline
            rows={3}
            fullWidth
            required
          />

          {/* Options (only for MCQ) */}
          {formData.type === 'mcq' && (
            <Box>
              <Typography variant="subtitle2" gutterBottom>
                Options (click to mark as correct)
              </Typography>
              {formData.options.map((option, index) => (
                <Stack direction="row" spacing={1} key={index} sx={{ mb: 1 }}>
                  <TextField
                    value={option}
                    onChange={(e) => handleOptionChange(index, e.target.value)}
                    fullWidth
                    size="small"
                    placeholder={`Option ${index + 1}`}
                  />
                  <Chip
                    label={formData.correct_answer.includes(option) ? '✓ Correct' : 'Mark Correct'}
                    color={formData.correct_answer.includes(option) ? 'success' : 'default'}
                    onClick={() => toggleCorrectAnswer(index)}
                    sx={{ minWidth: 120 }}
                  />
                  <IconButton
                    onClick={() => removeOption(index)}
                    disabled={formData.options.length <= 2}
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Stack>
              ))}
              <Button
                startIcon={<AddIcon />}
                onClick={addOption}
                size="small"
                sx={{ mt: 1 }}
              >
                Add Option
              </Button>
            </Box>
          )}

          {/* Correct Answer (for non-MCQ) */}
          {formData.type !== 'mcq' && (
            <TextField
              label="Expected Answer / Keywords"
              value={formData.correct_answer[0] || ''}
              onChange={(e) => setFormData({ ...formData, correct_answer: [e.target.value] })}
              multiline
              rows={2}
              fullWidth
              helperText="For short/long answers, provide key points or keywords"
            />
          )}

          {/* Hint */}
          <TextField
            label="Hint (optional)"
            value={formData.hint}
            onChange={(e) => setFormData({ ...formData, hint: e.target.value })}
            multiline
            rows={2}
            fullWidth
          />

          {/* Difficulty and Points */}
          <Box sx={{ display: 'flex', gap: 2 }}>
            <TextField
              select
              label="Difficulty"
              value={formData.difficulty}
              onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
              fullWidth
            >
              <MenuItem value="easy">Easy</MenuItem>
              <MenuItem value="medium">Medium</MenuItem>
              <MenuItem value="hard">Hard</MenuItem>
            </TextField>

            <TextField
              type="number"
              label="Points"
              value={formData.points}
              onChange={(e) => setFormData({ ...formData, points: parseInt(e.target.value) })}
              fullWidth
              inputProps={{ min: 1 }}
            />
          </Box>
        </Box>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button onClick={handleSubmit} variant="contained" color="primary">
          {question ? 'Update' : 'Create'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default QuestionForm;
