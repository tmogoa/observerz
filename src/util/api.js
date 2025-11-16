/**
 * Expose the supabase client for database interactions.
 * @module util/api
 */
import { createClient } from '@supabase/supabase-js';
const supabaseUrl = "https://btqbgtdezbglpizxfqux.supabase.co";
const supabaseKey = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJ0cWJndGRlemJnbHBpenhmcXV4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjE1MzIxOTQsImV4cCI6MjA3NzEwODE5NH0.HpnjIko7dKv162VC8H2_Wo-qRafzRjTAl1SMfPZFKkE";
const supabase = createClient(supabaseUrl, supabaseKey);

export { supabase };
