// src/lib/supabaseClient.ts

import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client with your URL and anon key
const supabase = createClient(
  'https://floghgtmylscocuzbokd.supabase.co',  // Replace with your Supabase URL
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImZsb2doZ3RteWxzY29jdXpib2tkIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk1MDU0NjMsImV4cCI6MjA3NTA4MTQ2M30.Rgd181xVHQVNqPqxgJwfQP54BRVIcWhqvz_ZkKW0lbM'  // Replace with your Supabase anon key
);

export default supabase;
