/* Student portal connection. Both values are public by design (the anon key only works within the
   database's row-level security). Leave empty until the Supabase project is set up: the portal then
   says honestly that accounts are not open yet, and the "My Dashboard" button stays hidden.
   NEVER put the service_role key or a database password here. */
window.NSA_PORTAL = {
  url: '',      // e.g. https://abcdefgh.supabase.co
  anonKey: '',  // Project Settings > API > anon public key
  consentVersion: '2026-12-29'
};
