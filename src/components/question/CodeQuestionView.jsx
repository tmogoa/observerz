import { useState, useEffect } from "react";

import Editor from "@monaco-editor/react";
import { Box } from "@mui/material";

import BaseQuestionView from "./BaseQuestionView";

/**
 * Uses the Monaco editor:
 * https://www.npmjs.com/package/@monaco-editor/react
 */

const CodeQuestionView = ({ idx, question, savedAnswer, onAnswer, onHint, hintsUsed }) => {
  const [code, setCode] = useState(savedAnswer ?? question?.code_starter_template);

  useEffect(() => {
    setCode(savedAnswer ?? question?.code_starter_template);
  }, [question]);

  const timeout = 500; // timeout to save answer

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      onAnswer(code);
    }, timeout);

    return () => {
      clearTimeout(timeoutId);
    };
  }, [code]);

  function handleChange(code, _event) {
    setCode(code);
  }

  return (
    <BaseQuestionView idx={idx} question={question} onHint={onHint} hintsUsed={hintsUsed}>
      <Box sx={{ py: 2 }}>
        <Editor
          height="90vh"
          defaultLanguage="cpp"
          value={code}
          onChange={handleChange}
        />
      </Box>
    </BaseQuestionView>
  );
};

export default CodeQuestionView;
