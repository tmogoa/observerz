/**
 * Assessment attempt API interaction
 */

import { supabase } from "../util/api.js";

const table = "quiz_attempts";

/**
 *
 * @param {Object} attempt
 * @returns boolean
 */
export async function createAttempt(attempt) {
  const { error } = await supabase.from(table).insert(attempt);

  if (error) {
    console.error(error);
    return false;
  }

  return true;
}
