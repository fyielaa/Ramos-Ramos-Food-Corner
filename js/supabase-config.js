/* Add your Supabase project URL and publishable key below.
   Never place a service_role/secret key in browser JavaScript. */
window.SUPABASE_URL = 'https://pyckeiqjwmmpibdgmtdv.supabase.co';
window.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_fMZ8XKPAmi7snXKlL8ngLw_UK6iWO_A';

if (window.supabase &&
    !window.SUPABASE_URL.startsWith('YOUR_') &&
    !window.SUPABASE_PUBLISHABLE_KEY.startsWith('YOUR_')) {
    window.supabaseClient = window.supabase.createClient(
        window.SUPABASE_URL, window.SUPABASE_PUBLISHABLE_KEY
    );
} else {
    window.supabaseClient = null;
}
