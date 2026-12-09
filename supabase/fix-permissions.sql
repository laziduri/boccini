-- Boccini editor: table access for the Supabase roles.
-- Newer Supabase projects no longer grant these automatically. Row level security (section 3 of schema.sql)
-- still decides which rows anyone can see: only approved editors see anything; visitors see nothing.
grant usage on schema public to anon, authenticated, service_role;
grant select, insert, update, delete on cms_users, cms_edits, cms_history, cms_media, cms_publishes, cms_posts
  to anon, authenticated, service_role;
grant usage, select on all sequences in schema public to anon, authenticated, service_role;
grant execute on function cms_role(), cms_is_editor(), cms_is_owner() to anon, authenticated, service_role;
