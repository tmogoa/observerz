import { Box, Stack, Typography, Button } from "@mui/material";
import LightbulbIcon from "@mui/icons-material/Lightbulb";
import InfoIcon from "@mui/icons-material/Info";

const BaseQuestionView = ({ idx, question, children, onHint, hintsUsed }) => {
  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        boxShadow: 3,
        width: "100%",
      }}
    >
      <Box
        sx={{
          bgcolor: "primary.main",
          color: "primary.contrastText",
          p: 2,
          borderTopRightRadius: 5,
          borderTopLeftRadius: 5,
        }}
      >
        <Stack
          direction="row"
          justifyContent="space-between"
          alignItems="center"
          sx={{ mb: 1 }}
        >
          <Typography variant="subtitle2" gutterBottom>
            {question?.points} points
          </Typography>

          <Button
            startIcon={<LightbulbIcon />}
            variant="text"
            color="white"
            onClick={() => onHint(idx) }
            disabled={hintsUsed[idx] === 3}
          >
            <Typography variant="caption">Hint ({3 - hintsUsed[idx]})</Typography>
          </Button>
        </Stack>
        <Typography variant="subtitle1" gutterBottom>
          {question?.content}
        </Typography>

        <Stack gap={1}>
          {question?.hints.slice(0, hintsUsed[idx]).map((hint, idx) => (
            <Stack
              direction="row"
              alignItems="center"
              gap={1}
              key={idx}
              sx={{
                p: 1,
                borderRadius: 1,
                borderLeft: 10,
                borderRight: 1,
                borderTop: 1,
                borderBottom: 1,
                borderColor: "white",
              }}
            >
              <InfoIcon />
              <Typography variant="body2" color="white">
                {hint}
              </Typography>
            </Stack>
          ))}
        </Stack>
      </Box>
      <Box
        sx={{
          borderBottomLeftRadius: 5,
          borderBottomRightRadius: 5,
          borderRight: 1,
          borderLeft: 1,
          borderBottom: 1,
          borderColor: "divider",
        }}
      >
        {children}
      </Box>
    </Box>
  );
};

export default BaseQuestionView;
