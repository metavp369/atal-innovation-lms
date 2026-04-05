import { createClient } from '@supabase/supabase-js';


// Initialize database client
const supabaseUrl = 'https://knzvceihdsuzcgbwnvrh.databasepad.com';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCIsImtpZCI6ImQzNmRhYzA1LTRiZGYtNDNkNC04Y2FiLWIzYTAyM2NlNjI2NSJ9.eyJwcm9qZWN0SWQiOiJrbnp2Y2VpaGRzdXpjZ2J3bnZyaCIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzcwODcxMzc2LCJleHAiOjIwODYyMzEzNzYsImlzcyI6ImZhbW91cy5kYXRhYmFzZXBhZCIsImF1ZCI6ImZhbW91cy5jbGllbnRzIn0.DmSETiXmjqaRs2unIvJZ65x2o8oy3eDA_k97t8Wft6w';
const supabase = createClient(supabaseUrl, supabaseKey);


export { supabase };