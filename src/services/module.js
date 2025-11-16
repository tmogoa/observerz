/**
 * Service class for modules(topics) interactions with Supabase.
 * @module services/Module
 */

import {supabase} from '../util/api.js';

export async function fetchModules() {
    const { data, error } = await supabase.from('topics').select('*');

    if (error) {
        console.error('Error fetching modules:', error);
        return [];
    }

    return data;
}