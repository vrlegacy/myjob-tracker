// Public settings for the tracker page. Both values are safe to publish: the anon key only
// works together with the Row Level Security rules in sql/webapp_access.sql.
// Never put DB_URL, the database password or the service_role key here.
window.MYJOB_CONFIG = {
  supabaseUrl: "https://gwyclqnpcyiheluxtdak.supabase.co",
  // Dashboard -> Project Settings -> API -> Project API keys -> "anon public"
  supabaseAnonKey: "sb_publishable_ix4ans-Q_xXPbuaOD74_Pg_S_M6TJWB",
};
