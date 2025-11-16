// services/leaderboard.js
import { supabase } from '../util/api';

/**
 * Update or create leaderboard entry for a user after completing an assessment
 */
export async function updateLeaderboardAfterAttempt(userId, attemptData) {
  try {
    // Get current leaderboard entry
    const { data: existing, error: fetchError } = await supabase
      .from('leaderboard')
      .select('*')
      .eq('user_id', userId)
      .single();

    const points = Math.round(attemptData.score);
    const timeSpent = Math.round(attemptData.time_spent_seconds / 60); // Convert to minutes

    if (fetchError && fetchError.code === 'PGRST116') {
      // No entry exists, create new one
      const { data: userData } = await supabase
        .from('users')
        .select('display_name')
        .eq('user_id', userId)
        .single();

      const { error: insertError } = await supabase
        .from('leaderboard')
        .insert({
          user_id: userId,
          display_name: userData?.display_name || 'Anonymous',
          total_points: points,
          total_quizzes_completed: 1,
          total_time_spent_minutes: timeSpent,
          average_score: attemptData.percentage,
          weekly_points: points,
          monthly_points: points,
          streak_days: 1,
          last_activity: new Date().toISOString(),
        });

      if (insertError) throw insertError;
      return { success: true };
    } else {
      // Update existing entry
      const newTotalQuizzes = existing.total_quizzes_completed + 1;
      const newTotalPoints = existing.total_points + points;
      const newAvgScore = 
        (existing.average_score * existing.total_quizzes_completed + attemptData.percentage) / 
        newTotalQuizzes;

      // Calculate streak
      const lastActivity = new Date(existing.last_activity);
      const now = new Date();
      const daysDiff = Math.floor((now - lastActivity) / (1000 * 60 * 60 * 24));
      const newStreak = daysDiff === 0 ? existing.streak_days : daysDiff === 1 ? existing.streak_days + 1 : 1;

      const { error: updateError } = await supabase
        .from('leaderboard')
        .update({
          total_points: newTotalPoints,
          total_quizzes_completed: newTotalQuizzes,
          total_time_spent_minutes: existing.total_time_spent_minutes + timeSpent,
          average_score: newAvgScore,
          weekly_points: existing.weekly_points + points,
          monthly_points: existing.monthly_points + points,
          streak_days: newStreak,
          last_activity: now.toISOString(),
        })
        .eq('user_id', userId);

      if (updateError) throw updateError;
      return { success: true };
    }
  } catch (error) {
    console.error('Error updating leaderboard:', error);
    return { success: false, error };
  }
}

/**
 * Fetch leaderboard data
 */
export async function fetchLeaderboard(limit = 100) {
  try {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .order('total_points', { ascending: false })
      .limit(limit);

    if (error) throw error;
    return data;
  } catch (error) {
    console.error('Error fetching leaderboard:', error);
    return [];
  }
}

/**
 * Fetch user's leaderboard stats
 */
export async function fetchUserLeaderboardStats(userId) {
  try {
    const { data, error } = await supabase
      .from('leaderboard')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error && error.code !== 'PGRST116') throw error;
    return data;
  } catch (error) {
    console.error('Error fetching user stats:', error);
    return null;
  }
}
