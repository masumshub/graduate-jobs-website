import { createClient } from '@supabase/supabase-js';


// Initialize Supabase client
// Using direct values from project configuration
const supabaseUrl = 'https://prpabjnwzcydwihluhta.supabase.co';
const supabaseKey = 'sb_publishable_1GDyQbN670NHVPLTvLdGoA_XS8Jsidz';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };