-- =============================================================================
-- Studio 68 - Tugas Besar Komputasi Awan (BBK3CAB3)
-- Skema Database MySQL / MariaDB (Integrated Database on EC2 Instance)
-- =============================================================================

CREATE DATABASE IF NOT EXISTS studio68_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE studio68_db;

-- 1. Tabel Anggota Kelompok (Data utama yang ditampilkan & dikelola di Dashboard)
CREATE TABLE IF NOT EXISTS anggota_kelompok (
  id INT AUTO_INCREMENT PRIMARY KEY,
  slug VARCHAR(120) NOT NULL UNIQUE,
  nama VARCHAR(150) NOT NULL,
  nim VARCHAR(30) NOT NULL UNIQUE,
  peran VARCHAR(80) NOT NULL DEFAULT 'Mahasiswa',
  spesialisasi VARCHAR(150) NOT NULL DEFAULT 'Anggota Kelompok',
  initials VARCHAR(10) NOT NULL DEFAULT 'S68',
  bio TEXT NOT NULL,
  pendekatan TEXT NOT NULL,
  fokus_json JSON NOT NULL,
  portrait_motif VARCHAR(20) NOT NULL DEFAULT 'o',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 2. Tabel Users (Autentikasi halaman /login)
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(60) NOT NULL UNIQUE,
  nim VARCHAR(30) NOT NULL UNIQUE,
  nama VARCHAR(150) NOT NULL,
  peran VARCHAR(80) NOT NULL DEFAULT 'Mahasiswa',
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- 3. Tabel Sessions (Disimpan di DB agar login konsisten lintas Web Server 1 <-> Web Server 2)
CREATE TABLE IF NOT EXISTS sessions (
  token VARCHAR(128) PRIMARY KEY,
  user_id INT NOT NULL,
  created_by_server VARCHAR(80) NOT NULL DEFAULT 'SERVER 1',
  expires_at DATETIME NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_sessions_user_id (user_id),
  INDEX idx_sessions_expires_at (expires_at),
  CONSTRAINT fk_sessions_user FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- 4. Tabel Contact Messages (Pesan dari halaman /contact yang disimpan ke DB)
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nama VARCHAR(150) NOT NULL,
  email VARCHAR(160) NOT NULL,
  topik VARCHAR(120) NOT NULL,
  pesan TEXT NOT NULL,
  handled_by_server VARCHAR(80) NOT NULL DEFAULT 'SERVER 1',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- =============================================================================
-- Seed Data: 5 Anggota Kelompok (Nama, NIM, Peran = Mahasiswa)
-- =============================================================================
INSERT INTO anggota_kelompok
  (slug, nama, nim, peran, spesialisasi, initials, bio, pendekatan, fokus_json, portrait_motif)
VALUES
  (
    'tegar-fadillah',
    'Tegar Fadillah',
    '102022680009',
    'Mahasiswa',
    'Cybersecurity Red Team',
    'TF',
    'Simulates real-world attack paths across web applications, APIs, and cloud deployments to uncover misconfigurations and privilege escalation gaps before production release.',
    'You only know a defense holds once you try to break it under realistic adversarial pressure.',
    '["Adversarial Simulation","Penetration Testing","Vulnerability Assessment","Offensive Security & Exploit Research"]',
    'd-left'
  ),
  (
    'kevin-septianus-tjahjadi',
    'Kevin Septianus Tjahjadi',
    '102022680021',
    'Mahasiswa',
    'Creative Technologist & Frontend Architect',
    'KST',
    'Builds structured frontend architectures, kinetic grid layouts, and responsive browser interactions that hold up cleanly across desktop and mobile screens.',
    'Every transition needs a clear physical job: orient the reader, confirm an action, and step out of the way.',
    '["Interactive Web Systems","Motion Choreography","Design Engineering","Frontend Performance"]',
    'd-right'
  ),
  (
    'muhamad-surya-nugraha',
    'Muhamad Surya Nugraha',
    '102022680017',
    'Mahasiswa',
    'DevSecMLOps Engineer',
    'MSN',
    'Designs automated delivery pipelines, container security gates, and reproducible machine learning workflows so models and web applications ship reliably from local code to production.',
    'Security and observability belong in the first commit, not as an afterthought before release.',
    '["ML Pipeline Automation","CI/CD & Security Hardening","Cloud Infrastructure","Observability & Model Serving"]',
    'o'
  ),
  (
    'muhammad-hafid-sukarno',
    'Muhammad Hafid Sukarno',
    '102022680016',
    'Mahasiswa',
    'Full Stack Developer',
    'MHS',
    'Connects responsive frontend interfaces directly to backend services, authentication flows, and persistent databases so features work reliably across the entire stack.',
    'Owning both the client state and the server contract eliminates handoff friction and keeps shipping fast.',
    '["Next.js & React","REST & GraphQL APIs","Database Architecture","End-to-End Integration"]',
    'cross'
  ),
  (
    'm-syahputra-atanggae',
    'M Syahputra Atanggae',
    '102022680029',
    'Mahasiswa',
    'Backend & Systems Engineer',
    'MSA',
    'Engineers clean API contracts, structured data pipelines, and resilient service boundaries built for predictable latency and clear error handling.',
    'Good interfaces fail gracefully, log clearly, and leave zero guesswork for the engineers maintaining them.',
    '["API Architecture","Database Modeling","Distributed Services","System Reliability"]',
    'bars'
  )
ON DUPLICATE KEY UPDATE
  nama = VALUES(nama),
  peran = VALUES(peran),
  spesialisasi = VALUES(spesialisasi);

-- =============================================================================
-- Seed Akun Login (Password default semua akun: studio68)
-- Bisa login menggunakan NIM atau username (tegar / kevin / surya / hafid / syahputra)
-- =============================================================================
INSERT INTO users (username, nim, nama, peran, password_hash)
VALUES
  ('tegar', '102022680009', 'Tegar Fadillah', 'Mahasiswa', 'scrypt$studio68_cc_2026_salt$74a00bd5fffa9fc08885e9ce363ce8d08c6d12e5daa2aaa9fe56e51f5121abb2bae9d2b039885382dcb65c1566a723901b033a555278db7c394484fa08ab4c64'),
  ('kevin', '102022680021', 'Kevin Septianus Tjahjadi', 'Mahasiswa', 'scrypt$studio68_cc_2026_salt$74a00bd5fffa9fc08885e9ce363ce8d08c6d12e5daa2aaa9fe56e51f5121abb2bae9d2b039885382dcb65c1566a723901b033a555278db7c394484fa08ab4c64'),
  ('surya', '102022680017', 'Muhamad Surya Nugraha', 'Mahasiswa', 'scrypt$studio68_cc_2026_salt$74a00bd5fffa9fc08885e9ce363ce8d08c6d12e5daa2aaa9fe56e51f5121abb2bae9d2b039885382dcb65c1566a723901b033a555278db7c394484fa08ab4c64'),
  ('hafid', '102022680016', 'Muhammad Hafid Sukarno', 'Mahasiswa', 'scrypt$studio68_cc_2026_salt$74a00bd5fffa9fc08885e9ce363ce8d08c6d12e5daa2aaa9fe56e51f5121abb2bae9d2b039885382dcb65c1566a723901b033a555278db7c394484fa08ab4c64'),
  ('syahputra', '102022680029', 'M Syahputra Atanggae', 'Mahasiswa', 'scrypt$studio68_cc_2026_salt$74a00bd5fffa9fc08885e9ce363ce8d08c6d12e5daa2aaa9fe56e51f5121abb2bae9d2b039885382dcb65c1566a723901b033a555278db7c394484fa08ab4c64')
ON DUPLICATE KEY UPDATE
  nama = VALUES(nama),
  peran = VALUES(peran);
