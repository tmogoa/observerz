/**
 * Grade long answer and code questions using Groq's API
 *
 */
import OpenAI from "openai";

/**
 * Check for API key in .env
 */
const client = new OpenAI({
  apiKey: process.env.REACT_APP_GROK_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
  dangerouslyAllowBrowser: true,
});

export async function gradeLongAnswerQuestion(question, answer) {
  const response = await client.responses.create({
    model: "openai/gpt-oss-20b",
    instructions: `You are provided with the following question: ${
      question?.content
    }. The rubric for the question is: ${
      question?.long_answer_rubric
    }. A sample answer to the question is: ${
      question?.long_answer_sample
    }. Grade the answer provided as input awarding points ranging from 0 to ${
      question?.points
    } inclusive. Further provide contextual feedback, in neat markdown, for the student guiding them on where their answers need correction.`,
    input: answer,
    text: {
      format: {
        type: "json_schema",
        name: "grading",
        schema: {
          type: "object",
          properties: {
            pointsAwarded: { type: "number" },
            feedback: { type: "string" },
          },
          required: ["pointsAwarded", "feedback"],
          additionalProperties: false,
        },
      },
    },
  });

  return JSON.parse(response.output_text);
}

export async function gradeCodeQuestion(question, answer) {
  const response = await client.responses.create({
    model: "openai/gpt-oss-20b",
    instructions: `You are provided with the following code completion question for grading: ${
      question?.content
    }. The starter code for the question is: ${
      question?.code_starter_template
    }. The rubric for the question is: ${
      question?.long_answer_rubric
    }. A sample answer to the question is: ${
      question?.long_answer_sample
    }. Grade the answer provided as input gauging the level to which the code filled in by the student fulfils the requirements of the question, awarding points ranging from 0 to ${
      question?.points
    } inclusive. Further provide contextual feedback, in neat markdown, for the student guiding them on the mistakes in their code. Indicate the specific lines or sections of the code filled in by the student that need correction.`,
    input: answer,
    text: {
      format: {
        type: "json_schema",
        name: "grading",
        schema: {
          type: "object",
          properties: {
            pointsAwarded: { type: "number" },
            feedback: { type: "string" },
          },
          required: ["pointsAwarded", "feedback"],
          additionalProperties: false,
        },
      },
    },
  });

  return JSON.parse(response.output_text);
}
