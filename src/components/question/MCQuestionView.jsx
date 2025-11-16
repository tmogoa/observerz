import { useState } from "react";

import { List, ListItem, ListItemButton, ListItemText } from "@mui/material";

import BaseQuestionView from "./BaseQuestionView";

const MCQuestionView = ({ idx, question, savedAnswer, onAnswer, onHint, hintsUsed }) => {
  const [answer, setAnswer] = useState(savedAnswer);

  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

  return (
    <BaseQuestionView idx={idx} question={question} onHint={onHint} hintsUsed={hintsUsed}>
      <List disablePadding>
        {question?.options.map((option, idx) => (
          <ListItem
            disablePadding
            divider
            key={idx}
            sx={
              answer?.includes(option) && {
                border: 2,
                borderColor: "success.main",
                color: "success.main",
              }
            }
          >
            <ListItemButton
              onClick={() => {
                setAnswer(option);
                onAnswer(option);
              }}
            >
              <ListItemText sx={{ p: 2 }}>
                {letters[idx]}. {option}
              </ListItemText>
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </BaseQuestionView>
  );
};

export default MCQuestionView;
