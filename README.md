# Studio 68 - Company Profile (AWS Cloud Computing Architecture)

Website company profile kelompok Studio 68 berbasis **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4**, dan **MySQL/MariaDB** (`mysql2`) yang dirancang untuk arsitektur **1 Load Balancer (AWS ALB) + 2 EC2 Web Server + 1 EC2 Database Server**.

## Data Anggota Kelompok (Tabel MySQL: `anggota_kelompok`)

| Nama | NIM | Peran |
|---|---|---|
| **Tegar Fadillah** | `102022680009` | Mahasiswa |
| **Kevin Septianus Tjahjadi** | `102022680021` | Mahasiswa |
| **Muhamad Surya Nugraha** | `102022680017` | Mahasiswa |
| **Muhammad Hafid Sukarno** | `102022680016` | Mahasiswa |
| **M Syahputra Atanggae** | `102022680029` | Mahasiswa |

## Fitur Utama

- **Terhubung Langsung ke Database Server MySQL (`src/lib/db.ts`):**
  - Halaman `/` dan `/commoners` menarik daftar anggota kelompok langsung dari tabel `anggota_kelompok`.
  - Halaman `/contact` menyimpan pesan pengunjung ke tabel `contact_messages` beserta identitas server yang menangani request.
- **Autentikasi & Multi-Instance Session (`/login`, `/dashboard`):**
  - Login menggunakan **NIM** atau **username** (`tegar`, `kevin`, `surya`, `hafid`, `syahputra`) dengan password default `studio68`.
  - Session disimpan di tabel MySQL `sessions` (bukan memori lokal), sehingga user tetap login meskipun Load Balancer mengalihkan trafik antara **Web Server 1** dan **Web Server 2**.
  - Dashboard (`/dashboard`) menyediakan CRUD penuh untuk data `anggota_kelompok`, daftar pesan `contact_messages`, tombol `SYNC / TEST LB`, dan logout.
- **Indikator Instance Load Balancer:**
  - Header menampilkan badge aktif `SERVER 1` / `SERVER 2` sesuai `.env.local` pada masing-masing EC2 Web Server.
  - Endpoint `GET /api/health` mengembalikan `200 OK` beserta JSON status instance & database (cocok dijadikan Health Check Path di AWS Target Group).

## Setup Database Server (EC2 DB Server)

1. Install MySQL/MariaDB di EC2 DB Server, lalu izinkan koneksi remote (`bind-address = 0.0.0.0`) dan restart service.
2. Buat user database yang bisa diakses dari Web Server:
   ```sql
   CREATE USER 'studio68_user'@'%' IDENTIFIED BY 'studio68_password';
   GRANT ALL PRIVILEGES ON studio68_db.* TO 'studio68_user'@'%';
   FLUSH PRIVILEGES;
   ```
3. Import skema dan data awal (5 anggota + 5 akun login):
   ```bash
   mysql -u root -p < database/schema.sql
   ```
   *(Atau jalankan `npm run db:init` dari salah satu Web Server setelah `.env.local` diisi).*

## Setup Web Server 1 & Web Server 2 (EC2)

1. Clone repo, install dependency, lalu salin `.env.example` menjadi `.env.local`:
   ```bash
   npm install
   cp .env.example .env.local
   ```
2. Isi `.env.local` dengan **Private IP EC2 DB Server**:
   - Di **Web Server 1**: set `SERVER_ID=SERVER 1` dan `SERVER_NUMBER=1`
   - Di **Web Server 2**: set `SERVER_ID=SERVER 2` dan `SERVER_NUMBER=2`
3. Build dan jalankan di port 80 (atau port 3000 dengan Nginx reverse proxy / `PORT=80`):
   ```bash
   npm run build
   PORT=3000 npm start
   ```
4. Pada AWS Target Group (`tg-cloud-web`), arahkan Health Check Path ke `/api/health` (atau `/`).
