<template>
  <header class="main-header">
    <div class="main-container">
      <div class="header-content">
        <!-- Logo -->
        <div class="site-logo">
          <img src="@/assets/icons-navbar/logo-kelurahan.svg" alt="Logo Kelurahan" class="logo-icon-img" />
          <span class="logo-title">Kelurahan Kebagusan</span>
        </div>
        
        <!-- Burger button untuk mobile -->
        <button class="burger-btn" @click="toggleMenu" :aria-expanded="menuOpen">
          <span :class="{ 'active': menuOpen }"></span>
          <span :class="{ 'active': menuOpen }"></span>
          <span :class="{ 'active': menuOpen }"></span>
        </button>

        <!-- Navbar desktop -->
        <nav class="main-nav desktop-nav">

          <!-- Beranda Dropdown -->
          <div class="nav-item-wrapper"
              @mouseenter="openDropdown('beranda')"
              @mouseleave="closeDropdownDelayed('beranda')">

            <router-link to="/" class="nav-item" exact-active-class="active">
              <span class="nav-text">Beranda</span>
              <span class="dropdown-arrow">▼</span>
            </router-link>

            <div class="dropdown-bridge"
                @mouseenter="keepDropdownOpen('beranda')"
                @mouseleave="closeDropdownDelayed('beranda')"></div>

            <div class="dropdown-menu"
                v-if="dropdowns.beranda"
                @mouseenter="keepDropdownOpen('beranda')"
                @mouseleave="closeDropdown('beranda')">

              <router-link to="/#sambutan-lurah" class="dropdown-item" @click="closeAllDropdowns">Sambutan Lurah</router-link>
              <router-link to="/#layanan-populer" class="dropdown-item" @click="closeAllDropdowns">Layanan Populer</router-link>
              <router-link to="/#agenda-terdekat" class="dropdown-item" @click="closeAllDropdowns">Agenda Terdekat</router-link>
              <router-link to="/#berita-terbaru" class="dropdown-item" @click="closeAllDropdowns">Berita Terbaru</router-link>
              <router-link to="/#mengenal-kelurahan" class="dropdown-item" @click="closeAllDropdowns">Mengenal Kelurahan</router-link>
              <router-link to="/#pertanyaan-umum" class="dropdown-item" @click="closeAllDropdowns">Pertanyaan Umum</router-link>

            </div>
          </div>

          <!-- Layanan Publik Dropdown -->
          <div class="nav-item-wrapper"
              @mouseenter="openDropdown('layanan')"
              @mouseleave="closeDropdownDelayed('layanan')">

            <router-link to="/layanan-publik" class="nav-item" active-class="active">
              <span class="nav-text">Layanan Publik</span>
              <span class="dropdown-arrow">▼</span>
            </router-link>

            <div class="dropdown-bridge"
                @mouseenter="keepDropdownOpen('layanan')"
                @mouseleave="closeDropdownDelayed('layanan')"></div>

            <div class="dropdown-menu"
                v-if="dropdowns.layanan"
                @mouseenter="keepDropdownOpen('layanan')"
                @mouseleave="closeDropdown('layanan')">

              <router-link to="/layanan-publik#statistik-layanan" class="dropdown-item" @click="closeAllDropdowns">Statistik Layanan</router-link>
              <router-link to="/layanan-publik#cari-layanan" class="dropdown-item" @click="closeAllDropdowns">Cari Layanan</router-link>
              <router-link to="/layanan-publik#daftar-layanan" class="dropdown-item" @click="closeAllDropdowns">Daftar Layanan</router-link>
              <router-link to="/layanan-publik#pengingat-bantuan" class="dropdown-item" @click="closeAllDropdowns">Pengingat Bantuan</router-link>

            </div>
          </div>

          <!-- Agenda & Berita Dropdown -->
          <div class="nav-item-wrapper"
              @mouseenter="openDropdown('agenda')"
              @mouseleave="closeDropdownDelayed('agenda')">

            <router-link to="/agenda-berita" class="nav-item" active-class="active">
              <span class="nav-text">Agenda & Berita</span>
              <span class="dropdown-arrow">▼</span>
            </router-link>

            <div class="dropdown-bridge"
                @mouseenter="keepDropdownOpen('agenda')"
                @mouseleave="closeDropdownDelayed('agenda')"></div>

            <div class="dropdown-menu"
                v-if="dropdowns.agenda"
                @mouseenter="keepDropdownOpen('agenda')"
                @mouseleave="closeDropdown('agenda')">

              <router-link to="/agenda-berita#agenda" class="dropdown-item" @click="closeAllDropdowns">Agenda Kelurahan</router-link>
              <router-link to="/agenda-berita#berita" class="dropdown-item" @click="closeAllDropdowns">Berita Kelurahan</router-link>

            </div>
          </div>

          <!-- Profil Kelurahan Dropdown -->
          <div class="nav-item-wrapper"
              @mouseenter="openDropdown('profil')"
              @mouseleave="closeDropdownDelayed('profil')">

            <router-link to="/profil-kelurahan" class="nav-item" active-class="active">
              <span class="nav-text">Profil Kelurahan</span>
              <span class="dropdown-arrow">▼</span>
            </router-link>

            <div class="dropdown-bridge"
                @mouseenter="keepDropdownOpen('profil')"
                @mouseleave="closeDropdownDelayed('profil')"></div>

            <div class="dropdown-menu"
                v-if="dropdowns.profil"
                @mouseenter="keepDropdownOpen('profil')"
                @mouseleave="closeDropdown('profil')">

              <router-link to="/profil-kelurahan#kantor-kelurahan" class="dropdown-item" @click="closeAllDropdowns">Kantor Kelurahan</router-link>
              <router-link to="/profil-kelurahan#sejarah" class="dropdown-item" @click="closeAllDropdowns">Sejarah</router-link>
              <router-link to="/profil-kelurahan#visi-misi" class="dropdown-item" @click="closeAllDropdowns">Visi & Misi</router-link>
              <router-link to="/profil-kelurahan#struktur-organisasi" class="dropdown-item" @click="closeAllDropdowns">Struktur Organisasi</router-link>
              <router-link to="/profil-kelurahan#galeri-pegawai" class="dropdown-item" @click="closeAllDropdowns">Galeri Pegawai</router-link>

            </div>
          </div>

          <!-- Kontak & Alamat Dropdown -->
          <div class="nav-item-wrapper"
              @mouseenter="openDropdown('kontak')"
              @mouseleave="closeDropdownDelayed('kontak')">

            <router-link to="/kontak-alamat" class="nav-item" active-class="active">
              <span class="nav-text">Kontak & Alamat</span>
              <span class="dropdown-arrow">▼</span>
            </router-link>

            <div class="dropdown-bridge"
                @mouseenter="keepDropdownOpen('kontak')"
                @mouseleave="closeDropdownDelayed('kontak')"></div>

            <div class="dropdown-menu"
                v-if="dropdowns.kontak"
                @mouseenter="keepDropdownOpen('kontak')"
                @mouseleave="closeDropdown('kontak')">

              <router-link to="/kontak-alamat#hubungi-kami" class="dropdown-item" @click="closeAllDropdowns">Hubungi Kami</router-link>
              <router-link to="/kontak-alamat#lokasi-kantor" class="dropdown-item" @click="closeAllDropdowns">Lokasi Kantor</router-link>
              <router-link to="/kontak-alamat#denah-kantor" class="dropdown-item" @click="closeAllDropdowns">Denah Kantor</router-link>
              <router-link to="/kontak-alamat#formulir-permohonan" class="dropdown-item" @click="closeAllDropdowns">Formulir Permohonan</router-link>
              <router-link to="/kontak-alamat#media-sosial" class="dropdown-item" @click="closeAllDropdowns">Media Sosial</router-link>
              <router-link to="/kontak-alamat#kontak-darurat" class="dropdown-item" @click="closeAllDropdowns">Kontak Darurat</router-link>
              <router-link to="/kontak-alamat#peringatan" class="dropdown-item" @click="closeAllDropdowns">Peringatan</router-link>

            </div>
          </div>

        </nav>

      </div>
    </div>

    <!-- Panel Navbar Mobile (muncul di bawah header) -->
    <div v-if="menuOpen" class="mobile-nav-panel" :class="{ 'open': menuOpen }">
      <nav class="mobile-nav-content">
        
        <!-- Beranda dengan submenu mobile -->
        <div class="mobile-nav-item-wrapper">
          <div class="mobile-nav-header" @click="toggleMobileSubmenu('beranda')">
            <router-link to="/" class="mobile-nav-item" exact-active-class="active" @click="closeMenu">
              <span class="nav-text">Beranda</span>
            </router-link>
            <span class="mobile-submenu-toggle" :class="{ 'open': mobileSubmenus.beranda }">›</span>
          </div>
          <div class="mobile-submenu" v-if="mobileSubmenus.beranda">
            <router-link to="/#sambutan-lurah" class="mobile-submenu-item" @click="closeMenu">Sambutan Lurah</router-link>
            <router-link to="/#layanan-populer" class="mobile-submenu-item" @click="closeMenu">Layanan Populer</router-link>
            <router-link to="/#agenda-terdekat" class="mobile-submenu-item" @click="closeMenu">Agenda Terdekat</router-link>
            <router-link to="/#berita-terbaru" class="mobile-submenu-item" @click="closeMenu">Berita Terbaru</router-link>
            <router-link to="/#mengenal-kelurahan" class="mobile-submenu-item" @click="closeMenu">Mengenal Kelurahan</router-link>
            <router-link to="/#pertanyaan-umum" class="mobile-submenu-item" @click="closeMenu">Pertanyaan Umum</router-link>
          </div>
        </div>

        <!-- Layanan Publik dengan submenu mobile -->
        <div class="mobile-nav-item-wrapper">
          <div class="mobile-nav-header" @click="toggleMobileSubmenu('layanan')">
            <router-link to="/layanan-publik" class="mobile-nav-item" active-class="active" @click="closeMenu">
              <span class="nav-text">Layanan Publik</span>
            </router-link>
            <span class="mobile-submenu-toggle" :class="{ 'open': mobileSubmenus.layanan }">›</span>
          </div>
          <div class="mobile-submenu" v-if="mobileSubmenus.layanan">
            <router-link to="/layanan-publik#statistik-layanan" class="mobile-submenu-item" @click="closeMenu">Statistik Layanan</router-link>
            <router-link to="/layanan-publik#cari-layanan" class="mobile-submenu-item" @click="closeMenu">Cari Layanan</router-link>
            <router-link to="/layanan-publik#daftar-layanan" class="mobile-submenu-item" @click="closeMenu">Daftar Layanan</router-link>
            <router-link to="/layanan-publik#pengingat-bantuan" class="mobile-submenu-item" @click="closeMenu">Pengingat Bantuan</router-link>
          </div>
        </div>

        <!-- Agenda & Berita dengan submenu mobile -->
        <div class="mobile-nav-item-wrapper">
          <div class="mobile-nav-header" @click="toggleMobileSubmenu('agenda')">
            <router-link to="/agenda-berita" class="mobile-nav-item" active-class="active" @click="closeMenu">
              <span class="nav-text">Agenda & Berita</span>
            </router-link>
            <span class="mobile-submenu-toggle" :class="{ 'open': mobileSubmenus.agenda }">›</span>
          </div>
          <div class="mobile-submenu" v-if="mobileSubmenus.agenda">
            <router-link to="/agenda-berita#agenda" class="mobile-submenu-item" @click="closeMenu">Agenda Kelurahan</router-link>
            <router-link to="/agenda-berita#berita" class="mobile-submenu-item" @click="closeMenu">Berita Kelurahan</router-link>
          </div>
        </div>

        <!-- Profil Kelurahan dengan submenu mobile -->
        <div class="mobile-nav-item-wrapper">
          <div class="mobile-nav-header" @click="toggleMobileSubmenu('profil')">
            <router-link to="/profil-kelurahan" class="mobile-nav-item" active-class="active" @click="closeMenu">
              <span class="nav-text">Profil Kelurahan</span>
            </router-link>
            <span class="mobile-submenu-toggle" :class="{ 'open': mobileSubmenus.profil }">›</span>
          </div>
          <div class="mobile-submenu" v-if="mobileSubmenus.profil">
            <router-link to="/profil-kelurahan#kantor-kelurahan" class="mobile-submenu-item" @click="closeMenu">Kantor Kelurahan</router-link>
            <router-link to="/profil-kelurahan#sejarah" class="mobile-submenu-item" @click="closeMenu">Sejarah</router-link>
            <router-link to="/profil-kelurahan#visi-misi" class="mobile-submenu-item" @click="closeMenu">Visi & Misi</router-link>
            <router-link to="/profil-kelurahan#struktur-organisasi" class="mobile-submenu-item" @click="closeMenu">Struktur Organisasi</router-link>
            <router-link to="/profil-kelurahan#galeri-pegawai" class="mobile-submenu-item" @click="closeMenu">Galeri Pegawai</router-link>
          </div>
        </div>

        <!-- Kontak & Alamat dengan submenu mobile -->
        <div class="mobile-nav-item-wrapper">
          <div class="mobile-nav-header" @click="toggleMobileSubmenu('kontak')">
            <router-link to="/kontak-alamat" class="mobile-nav-item" active-class="active" @click="closeMenu">
              <span class="nav-text">Kontak & Alamat</span>
            </router-link>
            <span class="mobile-submenu-toggle" :class="{ 'open': mobileSubmenus.kontak }">›</span>
          </div>
          <div class="mobile-submenu" v-if="mobileSubmenus.kontak">
            <router-link to="/kontak-alamat#hubungi-kami" class="mobile-submenu-item" @click="closeMenu">Hubungi Kami</router-link>
            <router-link to="/kontak-alamat#lokasi-kantor" class="mobile-submenu-item" @click="closeMenu">Lokasi Kantor</router-link>
            <router-link to="/kontak-alamat#denah-kantor" class="mobile-submenu-item" @click="closeMenu">Denah Kantor</router-link>
            <router-link to="/kontak-alamat#formulir-permohonan" class="mobile-submenu-item" @click="closeMenu">Formulir Permohonan</router-link>
            <router-link to="/kontak-alamat#media-sosial" class="mobile-submenu-item" @click="closeMenu">Media Sosial</router-link>
            <router-link to="/kontak-alamat#kontak-darurat" class="mobile-submenu-item" @click="closeMenu">Kontak Darurat</router-link>
            <router-link to="/kontak-alamat#peringatan" class="mobile-submenu-item" @click="closeMenu">Peringatan</router-link>
          </div>
        </div>

      </nav>
    </div>
  </header>
</template>





<script>
export default {
  name: 'NavbarComponent',

  data() {
    return {
      // Burger menu mobile
      menuOpen: false,

      // Dropdown desktop
      dropdowns: {
        beranda: false,
        layanan: false,
        agenda: false,
        profil: false,
        kontak: false
      },

      // Submenu mobile
      mobileSubmenus: {
        beranda: false,
        layanan: false,
        agenda: false,
        profil: false,
        kontak: false
      },

      // Timer dropdown desktop
      dropdownTimers: {}
    }
  },

  methods: {
    /* =======================
       MOBILE MENU
    ======================= */
    toggleMenu() {
      this.menuOpen = !this.menuOpen;

      if (!this.menuOpen) {
        this.closeAllMobileSubmenus();
        this.closeAllDropdowns();
      }
    },

    closeMenu() {
      this.menuOpen = false;
      this.closeAllMobileSubmenus();
      this.closeAllDropdowns();
    },

    toggleMobileSubmenu(submenu) {
      const isOpen = this.mobileSubmenus[submenu];

      Object.keys(this.mobileSubmenus).forEach(key => {
        this.mobileSubmenus[key] = false;
      });

      this.mobileSubmenus[submenu] = !isOpen;
    },

    closeAllMobileSubmenus() {
      Object.keys(this.mobileSubmenus).forEach(key => {
        this.mobileSubmenus[key] = false;
      });
    },

    /* =======================
       DESKTOP DROPDOWN
    ======================= */
    openDropdown(name) {
      if (this.dropdownTimers[name]) {
        clearTimeout(this.dropdownTimers[name]);
        delete this.dropdownTimers[name];
      }

      Object.keys(this.dropdowns).forEach(key => {
        this.dropdowns[key] = false;
      });

      this.dropdowns[name] = true;
    },

    keepDropdownOpen(name) {
      if (this.dropdownTimers[name]) {
        clearTimeout(this.dropdownTimers[name]);
        delete this.dropdownTimers[name];
      }
      this.dropdowns[name] = true;
    },

    closeDropdownDelayed(name) {
      this.dropdownTimers[name] = setTimeout(() => {
        this.dropdowns[name] = false;
        delete this.dropdownTimers[name];
      }, 150);
    },

    closeDropdown(name) {
      if (this.dropdownTimers[name]) {
        clearTimeout(this.dropdownTimers[name]);
        delete this.dropdownTimers[name];
      }
      this.dropdowns[name] = false;
    },

    closeAllDropdowns() {
      Object.keys(this.dropdownTimers).forEach(key => {
        clearTimeout(this.dropdownTimers[key]);
      });
      this.dropdownTimers = {};

      Object.keys(this.dropdowns).forEach(key => {
        this.dropdowns[key] = false;
      });
    },

    /* =======================
       RESPONSIVE HANDLER 🔥
    ======================= */
    handleResize() {
      // Jika layar kembali ke desktop
      if (window.innerWidth > 1225) {
        this.menuOpen = false;
        this.closeAllMobileSubmenus();
      }
    }
  },

  watch: {
    // Tutup menu saat pindah halaman
    $route() {
      this.closeMenu();
    }
  },

  mounted() {
    // Klik di luar dropdown desktop → tutup
    this.handleClickOutside = (e) => {
      if (
        !e.target.closest('.nav-item-wrapper') &&
        !e.target.closest('.dropdown-menu')
      ) {
        this.closeAllDropdowns();
      }
    };

    document.addEventListener('click', this.handleClickOutside);

    // 🔥 AUTO CLOSE SAAT RESIZE
    window.addEventListener('resize', this.handleResize);
  },

  beforeUnmount() {
    document.removeEventListener('click', this.handleClickOutside);
    window.removeEventListener('resize', this.handleResize);
  }
}
</script>





<style scoped>

.mobile-nav-header,
.mobile-nav-item,
.mobile-submenu-item,
.mobile-submenu-toggle {
  user-select: none;
  -webkit-user-select: none;
}

.mobile-nav-header {
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
}

/* Reset dan Base Styles */
.main-header {
  background-color: #043873;
  color: white;
  padding: 20px 0;
  position: sticky;
  top: 0;
  z-index: 1000;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.main-container {
  max-width: 1900px;
  margin: 0 auto;
  padding: 0 20px;
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

/* Logo Styles */
.site-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  z-index: 1001;
}

.logo-icon-img {
  width: 50px;
  height: 50px;
  object-fit: contain;
}

.logo-title {
  font-size: 20px;
  font-weight: 700;
  color: white;
}

/* Desktop Navigation */
.desktop-nav {
  display: flex;
  gap: 5px;
  position: relative;
}

/* Nav Item Wrapper */
.nav-item-wrapper {
  position: relative;
  display: inline-block;
}

/* Main Nav Item */
.nav-item {
  color: white;
  font-size: 18px;
  padding: 12px 18px;
  border-radius: 4px 4px 0 0;
  display: flex;
  align-items: center;
  gap: 5px;
  position: relative;
  background: transparent;
  cursor: pointer;
  z-index: 1002;
  text-decoration: none;
}

/* hilangkan underline default */
.nav-item:hover,
.nav-item.active {
  text-decoration: none;
}

/* wrapper text */
.nav-item .nav-text {
  position: relative;
  display: inline-block;
  opacity: 1;
  transition: opacity 0.3s ease, color 0.3s ease;
}

/* underline dari tengah */
.nav-item .nav-text::after {
  content: "";
  position: absolute;
  left: 50%;
  bottom: -8px;
  width: 0;
  height: 2px;
  background-color: white; /* default */
  transform: translateX(-50%);
  transition: 
    width 0.35s cubic-bezier(.4,0,.2,1),
    background-color 0.3s ease;
}

/* hover */
.nav-item:hover .nav-text {
  opacity: 1;
}

.nav-item:hover .nav-text::after {
  width: 100%;
  background-color: #FFD700; /* warna hover */
}

/* active */
.nav-item.active .nav-text {
  font-weight: 600;
  color: #FFD700;
}

.nav-item.active .nav-text::after {
  width: 100%;
  background-color: #FFD700; /* warna active */
}

.dropdown-arrow {
  font-size: 10px;
  margin-left: 2px;
  transition: transform 0.3s ease, color 0.3s ease;
  color: white; /* default */
  text-decoration: none !important;
}

/* active → arrow ikut berubah warna */
.nav-item.active .dropdown-arrow {
  color: #FFD700;
}


/* BRIDGE ELEMENT - SOLUSI UTAMA */
.dropdown-bridge {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  height: 10px; /* Tinggi bridge */
  background: transparent;
  z-index: 1003;
  pointer-events: auto;
}

/* Dropdown Menu - PERBAIKAN POSISI */
.dropdown-menu {
  position: absolute;
  top: calc(100% + 10px); /* Turunkan sedikit untuk menyambung dengan bridge */
  left: 0;
  min-width: 201px;
  background-color: white;
  border-radius: 0 8px 8px 8px;
  box-shadow: 0 4px 25px rgba(0, 0, 0, 0.2);
  padding: 8px 0;
  z-index: 1004;
  opacity: 0;
  animation: fadeIn 0.2s ease forwards;
  border-top: 3px solid #043873;
  pointer-events: auto;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(-5px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.dropdown-item {
  display: block;
  padding: 12px 24px;
  color: #333;
  text-decoration: none;
  font-size: 15px;
  transition: all 0.2s ease;
  border-left: 3px solid transparent;
  position: relative;
  overflow: hidden;
}

.dropdown-item:hover {
  background-color: #f0f7ff;
  color: #043873;
  border-left: 3px solid #043873;
  padding-left: 30px;
}

.dropdown-item:before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  height: 100%;
  width: 0;
  background: linear-gradient(to right, rgba(4, 56, 115, 0.1), transparent);
  transition: width 0.3s ease;
}

.dropdown-item:hover:before {
  width: 100%;
}

.dropdown-item:active {
  background-color: #e3efff;
}

/* Burger Button */
.burger-btn {
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  z-index: 1100;
  position: relative;
  padding: 5px;
}

.burger-btn span {
  display: block;
  width: 25px;
  height: 3px;
  background: white;
  border-radius: 2px;
  transition: all 0.3s ease;
}

.burger-btn span.active:nth-child(1) {
  transform: rotate(45deg) translate(5px, 5px);
}

.burger-btn span.active:nth-child(2) {
  opacity: 0;
}

.burger-btn span.active:nth-child(3) {
  transform: rotate(-45deg) translate(5px, -5px);
}

/* Mobile Navigation Panel */
.mobile-nav-panel {
  position: absolute;
  top: 100%;
  left: 0;
  width: 100%;
  background-color: #043873;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.15);
  max-height: 0;
  overflow: hidden;
  transition: max-height 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 999;
}

.mobile-nav-panel.open {
  max-height: 100vh;
  overflow-y: auto;
}

.mobile-nav-content {
  padding: 15px 20px;
}

/* Mobile Navigation Item Wrapper */
.mobile-nav-item-wrapper {
  margin-bottom: 5px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

.mobile-nav-item-wrapper:last-child {
  border-bottom: none;
}

/* Mobile Navigation Header */
.mobile-nav-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  cursor: pointer;
}

.mobile-nav-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  color: white;
  text-decoration: none;
  padding: 15px 0;
  width: 100%;
  transition: all 0.2s ease;
  font-size: 18px;
}

.mobile-nav-item.active .nav-text {
  font-weight: 600;
  color: #FFD700;
  text-decoration: underline;
  text-underline-offset: 8px;
}

.mobile-submenu-toggle {
  font-size: 35px;
  color: white;
  transition: transform 0.3s ease;
  padding: 0 10px;
}

.mobile-submenu-toggle.open {
  transform: rotate(90deg);
}

.mobile-nav-header.active .mobile-submenu-toggle,
.mobile-nav-header .mobile-nav-item.active ~ .mobile-submenu-toggle {
  color: #FFD700;
}

.nav-text {
  flex: 1;
}

/* Mobile Submenu */
.mobile-submenu {
  padding-left: 20px;
  background-color: rgba(255, 255, 255, 0.05);
  border-radius: 8px;
  margin-bottom: 10px;
  overflow: hidden;
  animation: slideDown 0.3s ease;
}

@keyframes slideDown {
  from {
    max-height: 0;
    opacity: 0;
  }
  to {
    max-height: 500px;
    opacity: 1;
  }
}

.mobile-submenu-item {
  display: block;
  padding: 12px 15px;
  color: rgba(255, 255, 255, 0.9);
  text-decoration: none;
  font-size: 16px;
  border-left: 2px solid transparent;
  transition: all 0.2s ease;
}

.mobile-submenu-item:hover {
  color: white;
  background-color: rgba(255, 255, 255, 0.1);
  border-left: 2px solid white;
  padding-left: 20px;
}

/* Responsive Design */
@media (max-width: 1225px) {
  .header-content {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }

  .desktop-nav {
    display: none;
  }

  .burger-btn {
    display: flex;
  }
}

@media (max-width: 768px) {
  .logo-title {
    font-size: 18px;
  }
  
  .mobile-nav-item {
    font-size: 16px;
    padding: 12px 0;
  }
  
  .mobile-submenu-item {
    font-size: 14px;
    padding: 10px 15px;
  }
}

@media (max-width: 480px) {
  .main-container {
    padding: 0 15px;
  }
  
  .logo-icon-img {
    width: 40px;
    height: 40px;
  }
  
  .logo-title {
    font-size: 18px;
  }
}

@media (max-width: 340px) {
  
  .burger-btn {
    padding: 0px;
  }

  .logo-title {
    font-size: 16px;
  }
}

</style>