-- Replace the email below with the email address you use to sign in.
-- Run this after your first magic-link login has created a profile row.

update public.profiles
set is_admin = true
where lower(email) = lower('patriciaharris@hotmail.com');
