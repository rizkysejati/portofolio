# Komentar pengunjung

1. Jalankan `supabase/komentar.sql` sekali di proyek Supabase (SQL Editor).
2. Isi `supabaseUrl` dan `supabaseKey` (publishable/anon) di `js/config.js`. Jangan pakai service_role.
3. Commit dan push. Selama dua nilai itu kosong, bagian komentar tidak tampil.

Menyembunyikan komentar: Supabase > Table Editor > porto_komentar > ubah `tampil` jadi false (atau hapus barisnya).
