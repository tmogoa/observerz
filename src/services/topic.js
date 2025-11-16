/**
 * Topics
 */

import { supabase } from '../util/api.js';

export async function fetchTopics() {
    const { data, error } = await supabase
        .from('topics')
        .select('topic_id, topic_name, slug')
        .order('topic_name');

    if (error) {
        console.error('Error fetching topics:', error);
        return [];
    }

    return data;
}

export async function createTopic(topic) {
    const { data, error } = await supabase
        .from('topics')
        .insert([topic])
        .select()
        .single();

    if (error) {
        console.error('Error creating topic:', error);
        throw error;
    }

    return data;
}
