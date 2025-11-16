import ArticleOutlinedIcon from "@mui/icons-material/ArticleOutlined";
import { Box, Card, CardContent, Typography } from "@mui/material";

/**
 * Component that displays a module card with title, description,
 * and start button.
 * @returns ModuleCardView component
 *
 * @todo display tags associated with the module
 * @todo use text truncation for long descriptions to maintain card size
 */
const ModuleCardView = ({ module, navigate }) => {
  return (
    <Card
        sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            textAlign: 'center',
            width: '100%',
            height: '100%',
            border: '1px solid',
            borderColor: 'divider',
            boxSizing: 'border-box',
        }}
      onClick={() => {
        navigate(`${module.slug}`, { state: module });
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
          <ArticleOutlinedIcon variant="outlined" color="primary" />

          <Typography
              variant="body2"
              color="text.secondary"
          >
            est. {module.estimated_time_minutes} min
          </Typography>
        </Box>
        <Typography variant="subtitle1" sx={{ mb: 2 }}>
          {module.topic_name}
        </Typography>
        <Typography variant="body2" sx={{ mb: 2 }}>
          {module.description}
        </Typography>

        <Box
          sx={{
            display: "flex",
            flexDirection: "row",
            justifyContent: "end",
          }}
        ></Box>
      </CardContent>
    </Card>
  );
};

export default ModuleCardView;
