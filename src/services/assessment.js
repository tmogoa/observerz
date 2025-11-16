/**
 * Assessments
 */

import {supabase} from '../util/api.js';

export async function fetchAssessments() {
    const { data, error } = await supabase
        .from('assessments')
        .select('*')
        .order('order_index', { ascending: true });
    if (error) {
        console.error('Error fetching assessments:', error);
        return [];
    }

    return data;
}

export async function fetchAssessment(id) {
    const { data, error } = await supabase
        .from('assessments')
        .select('*')
        .eq('id', id)
        .single();

    if (error) {
        console.error('Error fetching assessment:', error);
        return null;
    }

    return data;
}

export async function fetchAssessmentsByTopicId(topicId) {
    const { data, error } = await supabase
        .from('assessments')
        .select('*')
        .eq('topic_id', topicId)
        .order('order_index', { ascending: true });
    if (error) {
        console.error('Error fetching assessments by topic:', error);
        return [];
    }

    return data;
}

export async function createAssessment(assessment) {
    const { data, error } = await supabase
        .from('assessments')
        .insert([assessment])
        .select();

    if (error) {
        console.error('Error creating assessment:', error);
        return null;
    }

    return data;
}

export async function updateAssessment(id, updates) {
    const { data, error } = await supabase
        .from('assessments')
        .update(updates)
        .eq('id', id)
        .select();

    if (error) {
        console.error('Error updating assessment:', error);
        return null;
    }

    return data;
}

export async function deleteAssessment(id) {
    const { data, error } = await supabase
        .from('assessments')
        .delete()
        .eq('id', id);

    if (error) {
        console.error('Error deleting assessment:', error);
        return false;
    }

    return true;
}
