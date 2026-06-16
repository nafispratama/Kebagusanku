<template>
    <footer class="main-footer">
      <div class="footer-container">
        <div class="footer-wrapper">

          <!-- KOLOM 1: Logo & Deskripsi -->
          <div class="footer-col">
            <div class="footer-logo">
              <div class="footer-logo-icon">
                <img
                  src="@/assets/icons-footer/logo-kelurahan.svg"
                  alt="Logo Kelurahan Kebagusan"
                  class="footer-logo-img"
                />
              </div>
              <span class="footer-logo-text">Kelurahan Kebagusan</span>
            </div>
            <p class="footer-desc">
              Pusat Informasi Layanan Kelurahan Kebagusan untuk kemudahan akses bagi seluruh masyarakat
            </p>
            <div class="footer-social footer-social-inline">
              <img src="@/assets/icons-kontak-alamat/icon-fb.svg" alt="Facebook" class="icon-img-footer" />
              <img src="@/assets/icons-kontak-alamat/icon-ig.svg" alt="Instagram" class="icon-img-footer" />
            </div>
          </div>

          <!-- MENU MOBILE (hanya tampil di mobile) -->
          <div class="footer-mobile-menu">
            <router-link
              to="/"
              class="footer-mobile-btn"
              exact-active-class="active"
            >
              Beranda
            </router-link>

            <router-link
              to="/layanan-publik"
              class="footer-mobile-btn"
              active-class="active"
            >
              Layanan Publik
            </router-link>

            <router-link
              to="/agenda-berita"
              class="footer-mobile-btn"
              active-class="active"
            >
              Agenda & Berita
            </router-link>

            <router-link
              to="/profil-kelurahan"
              class="footer-mobile-btn"
              active-class="active"
            >
              Profil Kelurahan
            </router-link>

            <router-link
              to="/kontak-alamat"
              class="footer-mobile-btn"
              active-class="active"
            >
              Kontak & Alamat
            </router-link>
          </div>

          <!-- KOLOM 2 -->
          <div class="footer-col">
            <h3>
              <router-link to="/" class="footer-title-link" exact-active-class="active">
                Beranda
              </router-link>
            </h3>
            <p>
              <router-link to="/#sambutan-lurah">
                Sambutan Lurah
              </router-link>
            </p>
            <p>
              <router-link to="/#layanan-populer">
                Layanan Populer
              </router-link>
            </p>
            <p>
              <router-link to="/#agenda-terdekat">
                Agenda Terdekat
              </router-link>
            </p>
            <p>
              <router-link to="/#berita-terbaru">
                Berita Terbaru
              </router-link>
            </p>
            <p>
              <router-link to="/#mengenal-kelurahan">
                Mengenal Kelurahan
              </router-link>
            </p>
            <p>
              <router-link to="/#pertanyaan-umum">
                Pertanyaan Umum
              </router-link>
            </p>
          </div>

          <!-- KOLOM 3 -->
          <div class="footer-col">
            <h3>
              <router-link to="/layanan-publik" class="footer-title-link" active-class="active">
                Layanan Publik
              </router-link>
            </h3>
            <p>
              <router-link to="/layanan-publik#statistik-layanan">
                Statistik Layanan
              </router-link>
            </p>
            <p>
              <router-link to="/layanan-publik#cari-layanan">
                Cari Layanan
              </router-link>
            </p>
            <p>
              <router-link to="/layanan-publik#daftar-layanan">
                Daftar Layanan
              </router-link>
            </p>
            <p>
              <router-link to="/layanan-publik#pengingat-bantuan">
                Pengingat Bantuan
              </router-link>
            </p>
          </div>

          <!-- KOLOM 4 -->
          <div class="footer-col">
            <h3>
              <router-link to="/agenda-berita" class="footer-title-link" active-class="active">
                Agenda & Berita
              </router-link>
            </h3>
            <p>
              <router-link to="/agenda-berita#agenda">
                Agenda Kelurahan
              </router-link>
            </p>
            <p>
              <router-link to="/agenda-berita#berita">
                Berita Kelurahan
              </router-link>
            </p>
          </div>

          <!-- KOLOM 5 -->
          <div class="footer-col">
            <h3>
              <router-link to="/profil-kelurahan" class="footer-title-link" active-class="active">
                Profil Kelurahan
              </router-link>
            </h3>
            <p>
              <router-link to="/profil-kelurahan#kantor-kelurahan">
                Kantor Kelurahan
              </router-link>
            </p>
            <p>
              <router-link to="/profil-kelurahan#sejarah">
                Sejarah
              </router-link>
            </p>
            <p>
              <router-link to="/profil-kelurahan#visi-misi">
                Visi & Misi
              </router-link>
            </p>
            <p>
              <router-link to="/profil-kelurahan#struktur-organisasi">
                Struktur Organisasi
              </router-link>
            </p>
            <p>
              <router-link to="/profil-kelurahan#galeri-pegawai">
                Galeri Pegawai
              </router-link>
            </p>
          </div>

          <!-- KOLOM 6 -->
          <div class="footer-col">
            <h3>
              <router-link to="/kontak-alamat" class="footer-title-link" active-class="active">
                Kontak & Alamat
              </router-link>
            </h3>
            <p>
              <router-link to="/kontak-alamat#hubungi-kami">
                Hubungi Kami
              </router-link>
            </p>
            <p>
              <router-link to="/kontak-alamat#lokasi-kantor">
                Lokasi Kantor
              </router-link>
            </p>
            <p>
              <router-link to="/kontak-alamat#denah-kantor">
                Denah Kantor
              </router-link>
            </p>
            <p>
              <router-link to="/kontak-alamat#formulir-permohonan">
                Formulir Permohonan
              </router-link>
            </p>
            <p>
              <router-link to="/kontak-alamat#media-sosial">
                Media Sosial
              </router-link>
            </p>
            <p>
              <router-link to="/kontak-alamat#kontak-darurat">
                Kontak Darurat
              </router-link>
            </p>
            <p>
              <router-link to="/kontak-alamat#peringatan">
                Peringatan
              </router-link>
            </p>
          </div>

        </div>

        <div class="footer-bottom">
          <p>© 2026 Kelurahan Kebagusan. Semua Hak Dilindungi | Pelayanan Digital Untuk Masyarakat</p>
        </div>

      </div>
    </footer>
</template>



<style scoped>

/* ==============================================================
   FOOTER WEB (css)
=============================================================== */

/* ===== FOOTER WRAPPER ===== */
.main-footer {
  padding: 50px 0 20px;
  background-color: #002957;
  color: #ffffff;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.footer-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 40px;
}

/* ===== MOBILE MENU ===== */
.footer-mobile-menu {
  display: none;
}

.footer-mobile-btn {
  display: block;
  line-height: 1.6;
  text-decoration: none;
  font-size: 16px;
  text-align: center;
  transition: all 0.25s ease;
}

/* AKTIF */
.footer-mobile-btn.active {
  font-weight: 600;
  opacity: 1;
}

/* ===== GRID LAYOUT ===== */

.footer-wrapper {
  display: grid;
  grid-template-columns: 320px repeat(5, 1fr);
  grid-template-rows: auto auto;
  column-gap: 50px;
  row-gap: 20px; 
  align-items: start;
}

.footer-wrapper .footer-col:first-child {
  grid-row: 1 / span 2;
}

/* ===== LOGO ===== */
.footer-logo {
  margin-bottom: 20px;
  display: flex;
  align-items: center;
  gap: 12px;
}

.footer-logo-icon {
  width: 40px;
  height: 40px;
  background-color: #002957;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.footer-logo-img {
  width: 45px;
  height: 45px;
  object-fit: contain;
}

.footer-logo-text {
  font-size: 18px;
  font-weight: 700;
}

/* ===== TITLE LINK ===== */
.footer-title-link {
  color: #ffffff;
  text-decoration: none;
  display: inline-block;
  position: relative;
  transition: opacity 0.25s ease;
}

/* underline animasi */
.footer-title-link::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -8px;
  width: 0;
  height: 2px;
  background-color: #ffffff; /* warna tetap */
  transform: translateX(-50%);
  transition: width 0.35s cubic-bezier(.4,0,.2,1);
}

/* hover */
.footer-title-link:hover {
  opacity: 1;
}

.footer-title-link:hover::after {
  width: 100%;
}

/* aktif (sesuai halaman) */
.footer-title-link.active {
  font-weight: 600;
  opacity: 1;
}

.footer-title-link.active::after {
  width: 100%;
}

/* ===== DESCRIPTION ===== */
.footer-desc {
  max-width: 340px;
}

.footer-col .footer-desc {
  line-height: 1.6;
  font-size: 16px;
  opacity: 0.9;
}

/* ===== SOCIAL ICONS ===== */
.footer-social {
  display: flex;
  gap: 15px;
}

.footer-social-inline {
  margin-top: 22px;
}

.icon-img-footer {
  width: 30px;
  height: 30px;
  object-fit: contain;
  cursor: pointer;
  transition: opacity 0.3s;
}

.icon-img-footer:hover {
  opacity: 0.7;
}

/* ===== FOOTER COLUMN ===== */
.footer-col {
  width: 100%;
}

.footer-col h3 {
  margin-top: 0;
  margin-bottom: 14px;
  font-size: 16px;
  font-weight: 600;
}

/* Styling untuk paragraf di dalam footer-col */
.footer-col p {
  margin: 0 0 12px 0; 
  padding: 0;
  font-size: 16px;
  line-height: 1.6;
  opacity: 0.9;
}

/* Link di dalam paragraf */
.footer-col p a {
  color: #ffffff;
  text-decoration: none;
  transition: opacity 0.3s;
  display: block;
  line-height: 1.6;
}

.footer-col p a:hover {
  opacity: 0.7;
}

/* ===== FOOTER BOTTOM ===== */
.footer-bottom {
  padding-top: 15px;
  text-align: center;
  font-size: 14px;
  opacity: 0.8;
  border-top: 1px solid rgba(255, 255, 255, 0.2);
}

/* =============================================================================================
   RESPONSIVE MOBILE 1010
============================================================================================= */

@media (max-width: 1010px) {
  /* ==============================================================
     FOOTER WEB (css 1010)
  =============================================================== */

  /* Grid footer diubah jadi 2 kolom */
  .footer-wrapper {
    grid-template-columns: 1.5fr 1fr;
    column-gap: 20px;
  }

  /* Kolom utama (logo + deskripsi) */
  .footer-wrapper .footer-col:first-child {
    grid-column: 1 / 2;
  }

  /* Kolom footer desktop disembunyikan */
  .footer-wrapper .footer-col:not(:first-child) {
    display: none;
  }

  /* Menu footer versi mobile */
  .footer-mobile-menu {
    display: flex;
    flex-direction: column;
    gap: 14px;
    grid-column: 2 / 3;
    justify-self: end;
    max-width: 150px;
  }

  /* Penyesuaian menu mobile */
  .footer-mobile-menu a {
    font-size: 16px;
    color: #ffffff;
    text-decoration: none;
    opacity: 0.9;
  }

  .footer-mobile-menu a:hover {
    opacity: 0.7;
  }

  /* Font footer bottom diperkecil */
  .footer-bottom {
    font-size: 14px;
  }
}

/* =============================================================================================
   RESPONSIVE MOBILE 440
============================================================================================= */

@media (max-width: 440px) {
  /* ==============================================================
     FOOTER WEB (css 440)
  =============================================================== */
  
  /* Font deskripsi mobile diperkecil */
  .footer-col .footer-desc {
    font-size: 14px;
  }

  /* Font link menu mobile diperkecil */
  .footer-mobile-menu a {
    font-size: 14px;
  }
}

/* =============================================================================================
   RESPONSIVE MOBILE 320
============================================================================================= */

@media (max-width: 320px) {
  /* ==============================================================
     FOOTER WEB (css 320)
  =============================================================== */

  /* Grid jadi 1 kolom */
  .footer-wrapper {
    grid-template-columns: 1fr;
  }

  /* HANYA kolom kiri yang tampil */
  .footer-wrapper .footer-col:first-child {
    grid-column: 1 / -1;
  }

  /* SEMBUNYIKAN menu kanan */
  .footer-mobile-menu {
    display: none;
  }
}
</style>