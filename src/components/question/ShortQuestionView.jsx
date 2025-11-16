import { useState, useEffect } from "react";
import { Box, TextField } from "@mui/material";

import BaseQuestionView from "./BaseQuestionView";

const ShortQuestionView = ({ idx, question, savedAnswer, onAnswer, onHint, hintsUsed }) => {
  const [answer, setAnswer] = useState(savedAnswer ?? "");

  useEffect(() => {
    setAnswer(savedAnswer ?? "");
  }, [question]);

  const timeout = 500; // timeout to save answer

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onAnswer(answer);
    }, timeout);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [answer]);

  function handleChange(event) {
    setAnswer(event.target.value);
  }

  return (
    <BaseQuestionView idx={idx} question={question} onHint={onHint} hintsUsed={hintsUsed}>
      <Box sx={{ p: 4 }}>
        <TextField
          fullWidth
          label="Enter short answer"
          variant="outlined"
          value={answer}
          onChange={handleChange}
        />
      </Box>
    </BaseQuestionView>
  );
};

export default ShortQuestionView;
