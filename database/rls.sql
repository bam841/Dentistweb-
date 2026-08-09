-- Enable Row Level Security (RLS) on all tables to prevent direct access via public APIs (like Supabase REST/GraphQL APIs)
ALTER TABLE public.admins ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blocked_slots ENABLE ROW LEVEL SECURITY;

-- Note:
-- 1. By default, when RLS is enabled and NO policies are defined, PostgreSQL denies all actions (SELECT, INSERT, UPDATE, DELETE)
--    for all non-owner roles (such as 'anon' and 'authenticated' which Supabase uses for its client API/REST endpoints).
--    This prevents anyone from using scripts in the browser (or postman) to access/manipulate your tables directly
--    using the public anon key.
--
-- 2. Since your Next.js application connects directly to the database via pg (node-postgres) using the DATABASE_URL,
--    it connects as the owner/superuser (e.g., 'postgres'). By default, the owner/superuser bypasses RLS and continues to have full access.
--    This is perfect: Next.js can query the database directly, but the public REST API is completely locked down.
