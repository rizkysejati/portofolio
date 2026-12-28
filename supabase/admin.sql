-- v20: balasan pemilik + admin komentar (jalankan sesudah komentar.sql)
alter table public.porto_komentar
  add column balasan text check (char_length(btrim(balasan)) between 1 and 300),
  add column dibalas timestamptz;

create table public.porto_admin (user_id uuid primary key references auth.users(id) on delete cascade);
alter table public.porto_admin enable row level security;
revoke all on public.porto_admin from anon, authenticated;
grant select on public.porto_admin to authenticated;
create policy "lihat status admin sendiri" on public.porto_admin for select to authenticated using (user_id = (select auth.uid()));

grant select, delete on public.porto_komentar to authenticated;
grant update (tampil, balasan, dibalas) on public.porto_komentar to authenticated;
create policy "admin baca" on public.porto_komentar for select to authenticated using (exists (select 1 from public.porto_admin a where a.user_id = (select auth.uid())));
create policy "admin ubah" on public.porto_komentar for update to authenticated using (exists (select 1 from public.porto_admin a where a.user_id = (select auth.uid()))) with check (exists (select 1 from public.porto_admin a where a.user_id = (select auth.uid())));
create policy "admin hapus" on public.porto_komentar for delete to authenticated using (exists (select 1 from public.porto_admin a where a.user_id = (select auth.uid())));
