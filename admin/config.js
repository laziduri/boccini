// Boccini website editor: connection settings.
// Leave both Supabase values empty to run in test mode (changes stay in this browser, nothing is published).
// Both values are public (they are safe in the page); the secret keys go in Vercel and GitHub only (supabase/README.md).
window.HH_CMS_CONFIG = {
  supabaseUrl: "https://jzubivuczkktcjybcido.supabase.co",       // e.g. "https://abcdefghijklmnop.supabase.co"  (Supabase > Project Settings > API > Project URL)
  supabaseAnonKey: "sb_publishable_w-vRkEASxZkpOUHm4IHQjA_hkfQCyu-",   // the "anon public" key from the same page
};
