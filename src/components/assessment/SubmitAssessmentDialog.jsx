import {
  Button,
  CircularProgress,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from "@mui/material";

const SubmitAssessmentDialog = ({
  open,
  onSubmit,
  onClose,
  numQuestions,
  numAnswered,
  loading,
}) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md">
      <DialogTitle>
        Submit assessment: {numAnswered}/{numQuestions} answered
      </DialogTitle>
      <DialogContent>
        {loading ? (
          <Stack direction="row" alignItems="center" gap={2}>
            <CircularProgress />
            <Typography variant="body">
              Currently grading your attempt, please wait
            </Typography>
          </Stack>
        ) : (
          `Are you sure you want to submit this attempt? Once submitted no further changes can be made.`
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button
          onClick={onSubmit}
          variant="contained"
          color="primary"
          disabled={loading}
          loading={loading}
        >
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default SubmitAssessmentDialog;
