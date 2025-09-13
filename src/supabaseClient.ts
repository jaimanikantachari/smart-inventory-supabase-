import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://kcdkgxtalbfxfxvxhnkx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtjZGtneHRhbGJmeGZ4dnhobmt4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc3NTQxMDYsImV4cCI6MjA3MzMzMDEwNn0.Ep5uxDO1aOI6YwFYQhgLwnHAqv-pqM3KWdPP8imjtwU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);