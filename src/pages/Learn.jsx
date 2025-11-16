import { useEffect, useState } from "react";
import { Container, Typography, Box, Chip, Stack, Grid } from "@mui/material";
import { useNavigate } from "react-router-dom";
import ModuleCard from "../components/ModuleCardView";
import { fetchModules } from "../services/module";
import Headline from '../components/LandingPage/Headline'

function Learn() {
  const navigate = useNavigate();

  const [modules, setModules] = useState([]);
  
  useEffect(() => {
    async function getModules() {
      setModules(await fetchModules());
    }
    getModules();
  }, []);

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Headline
          text="Learn the Observer Pattern"
          />
        <Stack spacing={2} direction="row" alignItems="center">
          <Typography variant="h4" component="h1" sx={{ fontWeight: 800, mb: 2 }}>
            Modules
          </Typography>
          <Chip label={modules.length} />
        </Stack>

        <Grid
          container
          rowSpacing={4}
          columnSpacing={{ xs: 1, sm: 2, md: 4 }}
          sx={{ p: 2 }}
        >
          {modules.map((module) => (
            <Grid size={{ xs: 12, sm: 6, md: 4 }} key={module.id}>
              <ModuleCard module={module} navigate={navigate}></ModuleCard>
            </Grid>
          ))}
        </Grid>
      </Box>
    </Container>
  );
}

export default Learn;
