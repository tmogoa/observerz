/**
 * Service file for questions
 * Works with topics and assessments tables structure
 */

import { supabase } from "../util/api.js";

/**
 * Fetch questions by topic ID (integer)
 */
export async function fetchQuestions(topicId) {
  const { data, error } = await supabase
    .from("questions")
    .select("*")
    .in("topic_id", topicId);

  if (error) {
    console.error("Error fetching questions:", error);
    return [];
  }

  return data.map(transformFromDB);
}

/**
 * Fetch all questions for a specific assessment
 * Handles both UUID (id) and integer (assessment_id)
 */
export async function fetchQuestionsByAssessmentId(assessmentId) {
  try {
    const isUUID =
      typeof assessmentId === "string" && assessmentId.includes("-");

    if (isUUID) {
      const { data: assessment, error: assessmentError } = await supabase
        .from("assessments")
        .select("assessment_id, question_ids")
        .eq("id", assessmentId)
        .single();

      if (assessmentError) throw assessmentError;

      if (assessment?.question_ids && assessment.question_ids.length > 0) {
        const { data, error } = await supabase
          .from("questions")
          .select("*")
          .in("question_id", assessment.question_ids)
          .order("created_at", { ascending: true });

        if (error) throw error;
        return (data || []).map(transformFromDB);
      }

      if (assessment?.assessment_id) {
        const { data, error } = await supabase
          .from("questions")
          .select("*")
          .eq("assessment_id", assessment.assessment_id)
          .order("created_at", { ascending: true });

        if (error) {
          console.warn(
            "assessment_id column does not exist in questions table"
          );
          return [];
        }

        return (data || []).map(transformFromDB);
      }

      return [];
    } else {
      const { data, error } = await supabase
        .from("questions")
        .select("*")
        .eq("assessment_id", parseInt(assessmentId))
        .order("created_at", { ascending: true });

      if (error) {
        console.warn("assessment_id column may not exist:", error);
        return [];
      }

      return (data || []).map(transformFromDB);
    }
  } catch (error) {
    console.error("Error fetching questions by assessment:", error);
    return [];
  }
}

/**
 * Fetch a single question by ID
 */
export async function fetchQuestionById(questionId) {
  try {
    const { data, error } = await supabase
      .from("questions")
      .select("*")
      .eq("question_id", questionId)
      .single();

    if (error) throw error;

    return transformFromDB(data);
  } catch (error) {
    console.error("Error fetching question:", error);
    return null;
  }
}

/**
 * Create a new question and update assessment's question_ids array
 */
export async function createQuestion(questionData) {
  try {
    if (
      questionData.assessment_id &&
      typeof questionData.assessment_id === "string" &&
      questionData.assessment_id.includes("-") &&
      !questionData.topic_id
    ) {
      const { data: assessment, error: assessmentError } = await supabase
        .from("assessments")
        .select("topic_id, assessment_id")
        .eq("id", questionData.assessment_id)
        .single();

      if (assessmentError) throw assessmentError;

      questionData.topic_id = assessment.topic_id;
      if (assessment.assessment_id) {
        questionData.assessment_id = assessment.assessment_id;
      }
    }

    const dbData = transformToDB(questionData);

    if (!dbData.topic_id) {
      throw new Error("topic_id is required but was not provided");
    }

    const { data, error } = await supabase
      .from("questions")
      .insert([dbData])
      .select()
      .single();

    if (error) throw error;

    const originalAssessmentId = questionData.assessment_id;
    if (
      originalAssessmentId &&
      typeof originalAssessmentId === "string" &&
      originalAssessmentId.includes("-")
    ) {
      await addQuestionIdToAssessment(
        originalAssessmentId,
        data.question_id
      );
    }

    return { success: true, data: transformFromDB(data) };
  } catch (error) {
    console.error("Error creating question:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Update an existing question
 */
export async function updateQuestion(questionId, questionData) {
  try {
    const dbData = transformToDB(questionData);

    const { data, error } = await supabase
      .from("questions")
      .update(dbData)
      .eq("question_id", questionId)
      .select()
      .single();

    if (error) throw error;

    return { success: true, data: transformFromDB(data) };
  } catch (error) {
    console.error("Error updating question:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Delete a question and remove it from assessment's question_ids
 */
export async function deleteQuestion(questionId) {
  try {
    const { data: question } = await supabase
      .from("questions")
      .select("assessment_id")
      .eq("question_id", questionId)
      .single();

    const { error } = await supabase
      .from("questions")
      .delete()
      .eq("question_id", questionId);

    if (error) throw error;

    if (question?.assessment_id) {
      await removeQuestionIdFromAssessment(question.assessment_id, questionId);
    }

    return { success: true };
  } catch (error) {
    console.error("Error deleting question:", error);
    return { success: false, error: error.message };
  }
}

/**
 * Helper: Add question_id to assessment's question_ids array
 */
async function addQuestionIdToAssessment(assessmentUUID, questionId) {
  try {
    const { data: assessment } = await supabase
      .from("assessments")
      .select("question_ids, assessment_id")
      .eq("id", assessmentUUID)
      .single();

    if (!assessment) return;

    const currentIds = assessment.question_ids || [];
    if (!currentIds.includes(questionId)) {
      await supabase
        .from("assessments")
        .update({ question_ids: [...currentIds, questionId] })
        .eq("id", assessmentUUID);
    }
  } catch (error) {
    console.error("Error updating assessment question_ids:", error);
  }
}

/**
 * Helper: Remove question_id from assessment's question_ids array
 */
async function removeQuestionIdFromAssessment(assessmentId, questionId) {
  try {
    const isUUID =
      typeof assessmentId === "string" && assessmentId.includes("-");
    const filterColumn = isUUID ? "id" : "assessment_id";

    const { data: assessment } = await supabase
      .from("assessments")
      .select("question_ids, id")
      .eq(filterColumn, assessmentId)
      .single();

    if (!assessment || !assessment.question_ids) return;

    const updatedIds = assessment.question_ids.filter(
      (id) => id !== questionId
    );

    await supabase
      .from("assessments")
      .update({ question_ids: updatedIds })
      .eq("id", assessment.id);
  } catch (error) {
    console.error("Error removing question from assessment:", error);
  }
}

/**
 * Transform database row to frontend format
 */
function transformFromDB(dbRow) {
  if (!dbRow) return null;

  return {
    question_id: dbRow.question_id,
    assessment_id: dbRow.assessment_id || dbRow.topic_id,
    topic_id: dbRow.topic_id,
    content: dbRow.question_text || "",
    type: dbRow.question_type || "mcq",
    difficulty: dbRow.difficulty || "medium",
    points: dbRow.points || 10,
    hints: [dbRow.hint_1, dbRow.hint_2, dbRow.hint_3],
    explanation: dbRow.explanation || "",
    code_starter_template: dbRow.code_starter_template,
    short_answer_variants: dbRow.short_answer_variants,
    long_answer_rubric: dbRow.long_answer_rubric,
    long_answer_sample: dbRow.long_answer_sample,

    options: dbRow.question_type === "mcq" ? dbRow.mcq_options || [] : null,
    correct_answer: getCorrectAnswer(dbRow),

    created_at: dbRow.created_at,
    updated_at: dbRow.updated_at,
    is_active: dbRow.is_active,
  };
}

/**
 * Transform frontend data to database format
 */
function transformToDB(frontendData) {
  const dbData = {
    question_text: frontendData.content,
    question_type: frontendData.type,
    difficulty: frontendData.difficulty || "medium",
    points: parseInt(frontendData.points) || 10,
    hint_1: frontendData.hint || null,
    explanation: frontendData.explanation || "",
  };

  if (frontendData.assessment_id) {
    const assessmentId = frontendData.assessment_id;
    if (typeof assessmentId === "number" || !assessmentId.includes("-")) {
      dbData.assessment_id = parseInt(assessmentId);
    }
  }

  if (frontendData.topic_id) {
    dbData.topic_id = parseInt(frontendData.topic_id);
  }

  switch (frontendData.type) {
    case "mcq":
      dbData.mcq_options = frontendData.options || [];
      if (Array.isArray(frontendData.correct_answer)) {
        dbData.mcq_correct_answer =
          frontendData.correct_answer.length > 0
            ? frontendData.correct_answer.join("|||")
            : null;
      } else if (frontendData.correct_answer) {
        dbData.mcq_correct_answer = frontendData.correct_answer;
      }
      break;

    case "short":
      if (Array.isArray(frontendData.correct_answer)) {
        dbData.short_answer = frontendData.correct_answer[0] || "";
        if (frontendData.correct_answer.length > 1) {
          dbData.short_answer_variants = frontendData.correct_answer;
        }
      } else {
        dbData.short_answer = frontendData.correct_answer || "";
      }
      break;

    case "long":
      dbData.long_answer_sample = Array.isArray(frontendData.correct_answer)
        ? frontendData.correct_answer[0]
        : frontendData.correct_answer;
      break;

    case "code":
      dbData.code_expected_output = Array.isArray(frontendData.correct_answer)
        ? frontendData.correct_answer[0]
        : frontendData.correct_answer;
      break;
  }

  return dbData;
}

/**
 * Extract correct answer based on question type
 */
function getCorrectAnswer(dbRow) {
  switch (dbRow.question_type) {
    case "mcq":
      if (dbRow.mcq_correct_answer) {
        return dbRow.mcq_correct_answer.includes("|||")
          ? dbRow.mcq_correct_answer.split("|||")
          : [dbRow.mcq_correct_answer];
      }
      return [];

    case "short":
      const answers = [];
      if (dbRow.short_answer) answers.push(dbRow.short_answer);
      if (
        dbRow.short_answer_variants &&
        Array.isArray(dbRow.short_answer_variants)
      ) {
        answers.push(...dbRow.short_answer_variants);
      }
      return answers.filter(Boolean);

    case "long":
      return dbRow.long_answer_sample ? [dbRow.long_answer_sample] : [];

    case "code":
      return dbRow.code_expected_output ? [dbRow.code_expected_output] : [];

    default:
      return [];
  }
}
