// src/lib/supabaseClient.ts

import { createClient } from '@supabase/supabase-js';

// Initialize Supabase client with your URL and anon key
const supabase = createClient(
  'https://leszyucuajztdduqzsxo.supabase.co',  // Replace with your Supabase URL
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imxlc3p5dWN1YWp6dGRkdXF6c3hvIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTk4NDM2MjEsImV4cCI6MjA3NTQxOTYyMX0.wiSmBfcDp-Juc_RA1L25SoKzGcgBBQM73oYsrAUTXR4'  // Replace with your Supabase anon key
);

export default supabase;
