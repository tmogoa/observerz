import { Card, CardContent, Box, Typography, Stack } from "@mui/material";
import QuizIcon from "@mui/icons-material/Quiz";
import HourglassTopIcon from "@mui/icons-material/HourglassTop";
import WhatshotIcon from "@mui/icons-material/Whatshot";

/**
 * Assessment Card View component
 * @param {object} assessment - assessment data
 * @param {function} navigate - navigate
 * @returns  Assessment Card View component
 * @todo change icon depending on assessment type
 * @todo show difficulty level
 */
const AssessmentCardView = ({ assessment, navigate }) => {
  function difficultyColor(difficulty) {
    switch (difficulty) {
      case "easy":
        return "success";
      case "medium":
        return "warning";
      default:
        return "error";
    }
  }

  function difficultyLevel(difficulty) {
    switch (difficulty) {
      case "easy":
        return 1;
      case "medium":
        return 2;
      default:
        return 3;
    }
  }
  return (
    <Card
      variant="outlined"
      sx={{
        borderWidth: 2,
        boxShadow: 3,
        borderColor: "white",
        cursor: "pointer",
        "&:hover": {
          borderColor: "primary.dark",
        },
      }}
      onClick={() => {
        navigate(assessment.id); // temporary
        // navigate(`${assessment.id}`, { state: assessment });
      }}
    >
      <CardContent>
        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "space-between",
            mb: 1,
          }}
        >
          <QuizIcon variant="outlined" color="primary" fontSize="large" />

          <Stack direction="row" alignItems="center">
            <HourglassTopIcon color="warning" fontSize="small" />
            <Typography variant="caption" color="text.secondary">
              {assessment?.time_limit_minutes} min
            </Typography>
          </Stack>
        </Box>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          {assessment.title}
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          {assessment.description}
        </Typography>
        <Stack direction="row" justifyContent="space-between">
          <Stack direction="row" alignItems="center">
            {new Array(difficultyLevel(assessment?.difficulty))
              .fill(0)
              .map((_, idx) => (
                <WhatshotIcon
                  color={difficultyColor(assessment?.difficulty)}
                  fontSize="small"
                  key={idx}
                />
              ))}
          </Stack>

          <Typography variant="caption" color="text.secondary">
            {assessment?.question_ids?.length} questions
          </Typography>
        </Stack>
      </CardContent>
    </Card>
  );
};

export default AssessmentCardView;
