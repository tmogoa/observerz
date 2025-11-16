import React from "react";
import { useEffect } from "react";
import { Container, Stack, Box } from "@mui/material";
import { useLocation } from "react-router-dom";
import { MuiMarkdown, getOverrides } from "mui-markdown";
import { Highlight, themes } from "prism-react-renderer";

/**
 * This component displays the content page for a specific module.
 * @returns module content page
 * @todo fetch module content if not passed via location state
 * @todo display course objectives
 */
const ModuleContent = () => {
  const location = useLocation();
  const module = location.state;

  useEffect(() => {
    console.log(module);
    if (module) return;
    // fetch module content using slug from route params if not passed as location state
  }, [module]);

  // disable overrides for headings which are ugly.
  const {h1, h2, h3, h4, h5, h6, ...rest} = getOverrides({ Highlight, themes, theme: themes.github })

  return (
    <Container maxWidth="md">
      <Box sx={{ my: 4 }}>
        <Stack spacing={5}>
          <MuiMarkdown
            overrides={{
              ...rest,
              img: {
                component: (props) => (
                  // handle image size
                  <Box
                    component="img"
                    {...props}
                    sx={{
                      maxWidth: "100%",
                      height: "auto",
                      display: "block",
                      margin: "0 auto",
                    }}
                  />
                ),
              },
            }}
            Highlight={Highlight}
            themes={themes}
            prismTheme={themes.github}
          >
            {module.content_markdown}
          </MuiMarkdown>
        </Stack>
      </Box>
    </Container>
  );
};

export default ModuleContent;
