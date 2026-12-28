# Halaman admin komentar

Alamat: https://rizkysejati.vercel.app/pages/admin.html (sengaja tidak ada tautannya di web).

## Sekali saja: buat akun admin
1. Buka Supabase, proyek **portofolio** (bukan kasir-pos).
2. Authentication > Users > Add user > Create new user. Isi email dan kata sandi yang kuat, centang **Auto Confirm User**.
3. SQL Editor, jalankan (ganti emailnya):

       insert into public.porto_admin select id from auth.users where email = 'EMAIL_KAMU';

4. Disarankan: Authentication > Sign In / Providers > matikan **Allow new users to sign up**.

Akun lain yang tidak ada di tabel porto_admin tidak bisa mengubah apa pun.

## Yang bisa dilakukan
Sembunyikan / tampilkan komentar, balas (muncul berlabel "Pemilik"), ubah atau hapus balasan, hapus komentar.
