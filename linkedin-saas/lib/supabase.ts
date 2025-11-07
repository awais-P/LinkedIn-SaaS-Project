import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://lvxhfwpsexmdxzzxnloi.supabase.co'
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imx2eGhmd3BzZXhtZHh6enhubG9pIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjI0NjkzMDAsImV4cCI6MjA3ODA0NTMwMH0.CIIVMsdk657PxD39U7p8_VwTLgrLON-LzNjHxMGwBNg'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
