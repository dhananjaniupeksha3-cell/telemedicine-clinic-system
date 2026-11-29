const SUPABASE_URL = "https://egpdfvnyrhmtaoyjzpzh.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_StusyDztEqvXYO2cazYEQw_AxOyKcKd";

const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Security Audit Log helper
async function logAudit(email, action) {
  await supabaseClient.from('audit_logs').insert([{ user_email: email, action }]);
}
