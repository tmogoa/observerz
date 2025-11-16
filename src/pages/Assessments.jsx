import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Box,
  Chip,
  Container,
  Grid,
  Stack,
  Typography,
  Switch,
  FormControlLabel,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  MenuItem,
  IconButton,
  Menu,
  MenuItem as MenuItemOption,
  Snackbar,
  Alert,
  Divider,
} from "@mui/material";
import Headline from "../components/LandingPage/Headline"
import AddIcon from "@mui/icons-material/Add";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { useAuth } from "../util/AuthContext";
import AssessmentCardView from "../components/AssessmentCardView";
import { 
  fetchAssessments, 
  createAssessment, 
  updateAssessment, 
  deleteAssessment 
} from "../services/assessment";
import { supabase } from "../util/api";
import { fetchTopics, createTopic } from "../services/topic";

function Assessments() {
  const navigate = useNavigate();
  const { isAdmin } = useAuth();

  const [assessments, setAssessments] = useState([]);
  const [topics, setTopics] = useState([]);
  const [adminView, setAdminView] = useState(false);
  const [openDialog, setOpenDialog] = useState(false);
  const [openTopicDialog, setOpenTopicDialog] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [currentAssessment, setCurrentAssessment] = useState(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    topic_id: null,
    assessment_type: "practice",
    difficulty: "medium",
    time_limit_minutes: 30,
    passing_score_percentage: 70,
  });
  const [newTopic, setNewTopic] = useState({
    topic_name: "",
    slug: "",
    summary: "",
  });
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedAssessment, setSelectedAssessment] = useState(null);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [confirmDialog, setConfirmDialog] = useState({ open: false, assessment: null });

  useEffect(() => {
    loadAssessments();
    loadTopics();
  }, []);

  const loadAssessments = async () => {
    setAssessments(await fetchAssessments());
  };

  const loadTopics = async () => {
    const data = await fetchTopics();
    setTopics(data);
    if (data && data.length > 0 && !formData.topic_id) {
      setFormData(prev => ({ ...prev, topic_id: data[0].topic_id }));
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      topic_id: topics.length > 0 ? topics[0].topic_id : null,
      assessment_type: "practice",
      difficulty: "medium",
      time_limit_minutes: 30,
      passing_score_percentage: 70,
    });
    setEditMode(false);
    setCurrentAssessment(null);
  };

  const handleOpenCreate = () => {
    resetForm();
    setOpenDialog(true);
  };

  const handleOpenEdit = (assessment) => {
    setEditMode(true);
    setCurrentAssessment(assessment);
    setFormData({
      title: assessment.title,
      description: assessment.description || "",
      topic_id: assessment.topic_id,
      assessment_type: assessment.assessment_type,
      difficulty: assessment.difficulty,
      time_limit_minutes: assessment.time_limit_minutes,
      passing_score_percentage: assessment.passing_score_percentage,
    });
    setOpenDialog(true);
    setAnchorEl(null);
  };

  const handleSave = async () => {
    try {
      if (editMode) {
        await updateAssessment(currentAssessment.id, formData);
        setSnackbar({ open: true, message: 'Assessment updated successfully!', severity: 'success' });
      } else {
        const newAssessment = await createAssessment({
          ...formData,
          question_ids: [],
        });
        
        if (newAssessment && newAssessment.length > 0) {
          setSnackbar({ open: true, message: 'Assessment created successfully!', severity: 'success' });
          navigate(`manage/${newAssessment[0].id}`, { state: newAssessment[0] });
        }
      }

      await loadAssessments();
      setOpenDialog(false);
      resetForm();
    } catch (error) {
      console.error("Error saving:", error);
      setSnackbar({ open: true, message: 'Failed to save assessment', severity: 'error' });
    }
  };

  const handleCreateTopic = async () => {
    try {
      const slug = newTopic.topic_name.toLowerCase().replace(/\s+/g, '-');
      
      const data = await createTopic({
        topic_name: newTopic.topic_name,
        slug: slug,
        summary: newTopic.summary || newTopic.topic_name,
        content_markdown: `# ${newTopic.topic_name}\n\nContent coming soon.`,
        order_index: topics.length + 1,
      });

      await loadTopics();
      setFormData(prev => ({ ...prev, topic_id: data.topic_id }));
      setOpenTopicDialog(false);
      setNewTopic({ topic_name: "", slug: "", summary: "" });
      setSnackbar({ open: true, message: 'Topic created successfully!', severity: 'success' });
    } catch (error) {
      console.error("Error creating topic:", error);
      setSnackbar({ open: true, message: `Failed to create topic: ${error.message}`, severity: 'error' });
    }
  };

  const handleDelete = async (assessment) => {
    setConfirmDialog({ open: true, assessment });
    setAnchorEl(null);
  };

  const confirmDelete = async () => {
    try {
      await deleteAssessment(confirmDialog.assessment.id);
      setSnackbar({ open: true, message: 'Assessment deleted successfully!', severity: 'success' });
      await loadAssessments();
    } catch (error) {
      console.error("Error deleting:", error);
      setSnackbar({ open: true, message: 'Failed to delete assessment', severity: 'error' });
    }
    setConfirmDialog({ open: false, assessment: null });
  };

  const handleMenuClick = (event, assessment) => {
    event.stopPropagation();
    setAnchorEl(event.currentTarget);
    setSelectedAssessment(assessment);
  };

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
          <Headline
            text="Assessments"
            />

          {isAdmin && (
            <FormControlLabel
              control={
                <Switch
                  checked={adminView}
                  onChange={(e) => setAdminView(e.target.checked)}
                  color="primary"
                />
              }
              label="Admin View"
            />
          )}
        </Stack>

        <Stack spacing={2} direction="row" alignItems="center" mb={3}>
          <Typography variant="body1">Total</Typography>
          <Chip label={assessments.length} />
          {adminView && <Chip label="Admin Mode" color="primary" />}
        </Stack>

        {adminView && (
          <Box sx={{ mb: 3 }}>
            <Button
              variant="contained"
              startIcon={<AddIcon />}
              onClick={handleOpenCreate}
              color="success"
              fullWidth
            >
              New Assessment
            </Button>
          </Box>
        )}

        <Grid container rowSpacing={4} columnSpacing={{ xs: 1, sm: 2, md: 4 }} sx={{ p: 2 }}>
          {assessments.map((assessment) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={assessment.id}>
              <Box sx={{ position: "relative" }}>
                {adminView && (
                  <IconButton
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 4,
                      right: 4,
                      zIndex: 10,
                      bgcolor: "rgba(255, 255, 255, 0.95)",
                      boxShadow: 1,
                      width: 28,
                      height: 28,
                      "&:hover": { 
                        bgcolor: "rgba(255, 255, 255, 1)",
                        boxShadow: 2
                      },
                    }}
                    onClick={(e) => handleMenuClick(e, assessment)}
                  >
                    <MoreVertIcon sx={{ fontSize: 18 }} />
                  </IconButton>
                )}
                <AssessmentCardView
                  assessment={assessment}
                  navigate={(id) => {
                    navigate(adminView ? `manage/${id}` : `${id}`, {
                      state: assessment,
                    });
                  }}
                />
              </Box>
            </Grid>
          ))}
        </Grid>

        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={() => setAnchorEl(null)}>
          <MenuItemOption onClick={() => handleOpenEdit(selectedAssessment)}>
            Edit Details
          </MenuItemOption>
          <Divider />
          <MenuItemOption onClick={() => handleDelete(selectedAssessment)} sx={{ color: 'error.main' }}>
            Delete
          </MenuItemOption>
        </Menu>

        {/* Create/Edit Assessment Dialog */}
        <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>{editMode ? "Edit" : "Create"} Assessment</DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <TextField
                label="Title"
                fullWidth
                required
                value={formData.title}
                onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              />
              <TextField
                label="Description"
                fullWidth
                multiline
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              />
              
              {/* Topic Selector with Create Button */}
              <Stack direction="row" spacing={1}>
                <TextField
                  label="Topic"
                  select
                  fullWidth
                  value={formData.topic_id || ''}
                  onChange={(e) => setFormData({ ...formData, topic_id: parseInt(e.target.value) })}
                  required
                >
                  {topics.map((topic) => (
                    <MenuItem key={topic.topic_id} value={topic.topic_id}>
                      {topic.topic_name}
                    </MenuItem>
                  ))}
                </TextField>
                <Button
                  variant="outlined"
                  onClick={() => setOpenTopicDialog(true)}
                  sx={{ minWidth: '120px' }}
                >
                  New Topic
                </Button>
              </Stack>

              <TextField
                label="Type"
                select
                fullWidth
                value={formData.assessment_type}
                onChange={(e) => setFormData({ ...formData, assessment_type: e.target.value })}
              >
                <MenuItem value="practice">Practice</MenuItem>
                <MenuItem value="quiz">Quiz</MenuItem>
                <MenuItem value="test">Test</MenuItem>
              </TextField>
              <TextField
                label="Difficulty"
                select
                fullWidth
                value={formData.difficulty}
                onChange={(e) => setFormData({ ...formData, difficulty: e.target.value })}
              >
                <MenuItem value="easy">Easy</MenuItem>
                <MenuItem value="medium">Medium</MenuItem>
                <MenuItem value="hard">Hard</MenuItem>
              </TextField>
              <TextField
                label="Time Limit (minutes)"
                type="number"
                fullWidth
                value={formData.time_limit_minutes}
                onChange={(e) =>
                  setFormData({ ...formData, time_limit_minutes: parseInt(e.target.value) || 0 })
                }
              />
              <TextField
                label="Passing Score (%)"
                type="number"
                fullWidth
                value={formData.passing_score_percentage}
                onChange={(e) =>
                  setFormData({ ...formData, passing_score_percentage: parseInt(e.target.value) || 70 })
                }
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenDialog(false)}>Cancel</Button>
            <Button onClick={handleSave} variant="contained" disabled={!formData.title || !formData.topic_id}>
              {editMode ? "Update" : "Create"}
            </Button>
          </DialogActions>
        </Dialog>

        {/* Create Topic Dialog */}
        <Dialog open={openTopicDialog} onClose={() => setOpenTopicDialog(false)} maxWidth="sm" fullWidth>
          <DialogTitle>Create New Topic</DialogTitle>
          <DialogContent>
            <Stack spacing={3} sx={{ mt: 2 }}>
              <TextField
                label="Topic Name"
                fullWidth
                required
                value={newTopic.topic_name}
                onChange={(e) => setNewTopic({ ...newTopic, topic_name: e.target.value })}
                helperText="e.g., 'Observer Pattern Basics'"
              />
              <TextField
                label="Summary"
                fullWidth
                multiline
                rows={2}
                value={newTopic.summary}
                onChange={(e) => setNewTopic({ ...newTopic, summary: e.target.value })}
                helperText="Brief description of the topic"
              />
            </Stack>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setOpenTopicDialog(false)}>Cancel</Button>
            <Button onClick={handleCreateTopic} variant="contained" disabled={!newTopic.topic_name}>
              Create Topic
            </Button>
          </DialogActions>
        </Dialog>

        {/* Delete Confirmation Dialog */}
        <Dialog
          open={confirmDialog.open}
          onClose={() => setConfirmDialog({ open: false, assessment: null })}
          maxWidth="xs"
          fullWidth
        >
          <DialogTitle>Confirm Delete</DialogTitle>
          <DialogContent>
            <Typography variant="body1">
              Are you sure you want to delete "{confirmDialog.assessment?.title}"? This action cannot be undone.
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setConfirmDialog({ open: false, assessment: null })}>
              Cancel
            </Button>
            <Button onClick={confirmDelete} variant="contained" color="error">
              Delete
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert 
            onClose={() => setSnackbar({ ...snackbar, open: false })} 
            severity={snackbar.severity}
            variant="filled"
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </Container>
  );
}

export default Assessments;
