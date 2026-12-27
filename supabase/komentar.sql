-- Komentar pengunjung portofolio. Aman dipakai bersama kunci publik (RLS aktif).
create table public.porto_komentar (
  id bigint generated always as identity primary key,
  nama text not null check (char_length(btrim(nama)) between 2 and 40),
  isi text not null check (char_length(btrim(isi)) between 2 and 300),
  tampil boolean not null default true,
  dibuat timestamptz not null default now()
);
create index porto_komentar_dibuat on public.porto_komentar (dibuat desc);
alter table public.porto_komentar enable row level security;
revoke all on public.porto_komentar from anon, authenticated;
grant select on public.porto_komentar to anon;
grant insert (nama, isi) on public.porto_komentar to anon;
create policy "baca komentar yang tampil" on public.porto_komentar for select to anon using (tampil);
create policy "kirim komentar" on public.porto_komentar for insert to anon with check (tampil);

-- Rem spam: paling banyak 5 komentar per menit untuk seluruh situs
create function public.porto_komentar_rem() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  if (select count(*) from public.porto_komentar where dibuat > now() - interval '1 minute') >= 5 then
    raise exception 'terlalu_ramai';
  end if;
  return new;
end $$;
revoke execute on function public.porto_komentar_rem() from public, anon, authenticated;
create trigger porto_komentar_rem before insert on public.porto_komentar for each row execute function public.porto_komentar_rem();
