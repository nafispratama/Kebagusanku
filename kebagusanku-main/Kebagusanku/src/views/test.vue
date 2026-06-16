<template>
  <div class="layanan-publik-wrapper">

    <!-- ==============================================================
         HERO BANNER (html)
    =============================================================== -->

    <section class="layanan-hero">
      <div class="main-container">
        <h1 class="layanan-hero-title">LAYANAN PUBLIK</h1>
        <p class="layanan-hero-desc">
          Akses berbagai layanan publik Kelurahan yang tersedia untuk memenuhi kebutuhan administrasi
        </p>
      </div>
    </section>



    <!-- ==============================================================
         KATEGORI STATISTIK (html)
    =============================================================== -->

    <section class="layanan-kategori">
      <div class="main-container">
        <div class="kategori-wrapper">

          <!-- Total Layanan -->
          <div class="kategori-card">
            <div class="kategori-card-top">
              <img src="@/assets/icons-layanan-publik/total-layanan.svg" alt="Total Layanan" class="kategori-icon">
              <div class="kategori-info">
                <span class="kategori-title">Total Layanan</span>
                <span class="kategori-value">{{ layananList.length }}</span>
              </div>
            </div>
          </div>

          <!-- Layanan Offline -->
          <div class="kategori-card">
            <div class="kategori-card-top">
              <img src="@/assets/icons-layanan-publik/layanan-offline.svg" alt="Offline" class="kategori-icon">
              <div class="kategori-info">
                <span class="kategori-title">Layanan Offline</span>
                <span class="kategori-value">{{ offlineCount }}</span>
              </div>
            </div>
          </div>

          <!-- Layanan Online -->
          <div class="kategori-card">
            <div class="kategori-card-top">
              <img src="@/assets/icons-layanan-publik/layanan-online.svg" alt="Online" class="kategori-icon">
              <div class="kategori-info">
                <span class="kategori-title">Layanan Online</span>
                <span class="kategori-value">{{ onlineCount }}</span>
              </div>
            </div>
          </div>

          <!-- Durasi Rata-rata -->
          <div class="kategori-card">
            <div class="kategori-card-top">
              <img src="@/assets/icons-layanan-publik/total-durasi.svg" alt="Durasi" class="kategori-icon">
              <div class="kategori-info">
                <span class="kategori-title">Durasi Rata-rata</span>
                <span class="kategori-value">{{ averageDuration }}</span>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>



    <!-- ==============================================================
         PENCARIAN (html)
    =============================================================== -->

    <section class="layanan-search-section">
      <div class="main-container">
        <div class="search-filter-wrapper">

          <div class="search-input-wrapper">

            <!-- ICON SEARCH (KIRI) -->
            <img 
              src="@/assets/icons-layanan-publik/pencarian.svg" 
              alt="Search"
              class="search-icon-left"
            />

            <!-- INPUT -->
            <input 
              type="text" 
              v-model="searchQuery"
              placeholder="Cari layanan yang Anda butuhkan..."
              class="layanan-search-input"
            />

            <!-- ICON CLEAR (KANAN) -->
            <img
              v-if="searchQuery"
              src="@/assets/icons-layanan-publik/hapus.svg"
              alt="Clear"
              class="search-icon-clear"
              @click="searchQuery = ''"
            />

          </div>

        </div>
      </div>
    </section>



  <!-- ==============================================================
       LAYANAN GRID (html)
    =============================================================== -->

  <section class="layanan-grid-section">
    <div class="main-container">
      <!-- Wrapper untuk stabilkan pagination -->
      <div class="layanan-grid-wrapper">

        <!-- Grid Layanan -->
        <div class="layanan-grid">
          <div 
            v-for="layanan in paginatedLayanan" 
            :key="layanan.id"
            class="layanan-card"
            :class="'layanan-' + layanan.color"
          >
          
            <!-- Card Header -->
            <div class="layanan-card-header" :style="{ backgroundColor: getColor(layanan.color) }">
              <h3 class="layanan-card-title">{{ layanan.title }}</h3>
            </div>

            <!-- Card Body -->
            <div class="layanan-card-body">
              <p class="layanan-card-desc">{{ layanan.description }}</p>

              <!-- Meta: Jenis & Lama Proses -->
              <div class="layanan-card-meta">
                <div class="meta-item">
                  <span class="meta-icon">
                    <img src="@/assets/icons-layanan-publik/jenis-layanan.svg" alt="Jenis Layanan" />
                  </span>
                  <span class="meta-text">{{ layanan.jenis.join(', ') }}</span>
                </div>
                <div class="meta-item">
                  <span class="meta-icon">
                    <img src="@/assets/icons-layanan-publik/durasi.svg" alt="Lama Proses" />
                  </span>
                  <span class="meta-text">{{ layanan.lamaProses }}</span>
                </div>
              </div>

              <!-- Link Lihat Detail -->
              <a href="#" class="layanan-card-link">
                Lihat detail
                <span class="link-icon">
                  <img src="@/assets/icons-layanan-publik/panah-kanan.svg" alt="Arrow Right" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <!-- Pagination -->
        <div class="pagination-wrapper">
          <!-- Prev -->
          <button 
            @click="goToPage(currentPage - 1)" 
            :class="['pagination-btn', { invisible: currentPage === 1 }]">
            <img src="@/assets/icons-layanan-publik/prev.svg" alt="Prev" />
          </button>

          <!-- Nomor halaman (maksimal 3) -->
          <button 
            v-for="n in visiblePages" 
            :key="n" 
            @click="goToPage(n)" 
            :class="['pagination-btn', { active: currentPage === n }]">
            {{ n }}
          </button>

          <!-- Next -->
          <button 
            @click="goToPage(currentPage + 1)" 
            :class="['pagination-btn', { invisible: currentPage === totalPages }]">
            <img src="@/assets/icons-layanan-publik/next.svg" alt="Next" />
          </button>
        </div>

      </div>
    </div>
  </section>



    <!-- ==============================================================
         INFO BANNER (html)
    =============================================================== -->

    <section class="info-banner-section">
      <div class="main-container">
        <div class="info-banner">
          <div class="info-banner-icon">✓</div>
          <div class="info-banner-content">
            <h4>Butuhkan Konsultasi Lebih Lanjut?</h4>
            <p>Hubungi kami melalui kontak dan alamat yang tersedia untuk memperoleh informasi lebih lengkap mengenai layanan yang Anda butuhkan</p>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>





<script>
export default {
  name: 'LayananPublikPage',

  data() {
    return {
      /* ===============================
         SEARCH
      ============================== */
      searchQuery: '',

      /* ===============================
         PAGINATION
      ============================== */
      currentPage: 1,
      perPage: 15,

      /* ===============================
         DATA LAYANAN
      ============================== */
      layananList: [
        { id: 1, title: 'BIODATA PENDUDUK', description: 'Pelayanan pecatatan Biodata Penduduk WNI', jenis: ['offline'], lamaProses: '1-2 Hari', color: 'merah' },
        { id: 2, title: 'BIODATA PENDUDUK', description: 'Pelayanan Biodata Penduduk WNI yang bertempat tinggal lama di DKI Jakarta dan belum terdaftar dalam database kependudukan/belum memiliki NIK', jenis: ['offline'], lamaProses: '1-2 Hari', color: 'merah' },
        { id: 3, title: 'KARTU KELUARGA', description: 'Pelayanan penerbitan KK', jenis: ['offline'], lamaProses: '2-3 Hari', color: 'hijau' },
        { id: 4, title: 'KARTU KELUARGA', description: 'Penerbitan KK karena perubahan data', jenis: ['online'], lamaProses: '3-5 Hari', color: 'hijau' },
        { id: 5, title: 'KARTU KELUARGA', description: 'Pelayanan KK karena hilang atau rusak', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'hijau' },
        { id: 6, title: 'KTP ELEKTRONIK (KTP-EL)', description: 'Pelayanan perekaman KTP-el baru', jenis: ['online','offline'], lamaProses: '3 Hari', color: 'hijauGelap' },
        { id: 7, title: 'KTP ELEKTRONIK (KTP-EL)', description: 'Pelayanan KTP-el karena pindah datang', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'hijauGelap' },
        { id: 8, title: 'KTP ELEKTRONIK (KTP-EL)', description: 'Pelayanan KTP-el karena adanya perubahan data/biodata', jenis: ['online','offline'], lamaProses: '6-12 Hari', color: 'hijauGelap' },
        { id: 9, title: 'KTP ELEKTRONIK (KTP-EL)', description: 'Pelayanan KTP-el karena hilang atau rusak', jenis: ['online'], lamaProses: '7-14 Hari', color: 'hijauGelap' },
        { id: 10, title: 'KTP ELEKTRONIK (KTP-EL)', description: 'Pelayanan KTP-el bagi Penduduk WNI di luar domisili', jenis: ['offline'], lamaProses: '4-5 Hari', color: 'hijauGelap' },
        { id: 11, title: 'KIA (Kartu Identitas Anak)', description: 'Pelayanan KIA', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'ungu' },
        { id: 12, title: 'KIA (Kartu Identitas Anak)', description: 'Pelayanan KIA karena hilang atau rusak', jenis: ['online'], lamaProses: '1 Hari', color: 'ungu' },
        { id: 13, title: 'KIA (Kartu Identitas Anak)', description: 'Pelayanan KIA karena pindah datang', jenis: ['offline'], lamaProses: '5 Hari', color: 'ungu' },
        { id: 14, title: 'PINDAH DATANG', description: 'Pelayanan SKP', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'coklat' },
        { id: 15, title: 'PINDAH DATANG', description: 'Pelayanan SKP penduduk yang dilakukan di Kelurahan Tujuan bersamaan dengan pelaporan kedatangan', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'coklat' },
        { id: 16, title: 'PINDAH DATANG', description: 'Pelayanan pelaporan Kedatangan Penduduk', jenis: ['offline'], lamaProses: '7-14 Hari', color: 'coklat' },
        { id: 17, title: 'PENCATATAN KELAHIRAN', description: 'Pencatatan kelahiran penduduk WNI di Wilayah RI', jenis: ['offline'], lamaProses: '7-14 Hari', color: 'merahMuda' },
        { id: 18, title: 'PENCATATAN KELAHIRAN', description: 'Pencatatan kelahiran penduduk WNI yang tidak diketahui asal usulnya atau tidak diketahui keberadaan orang tuanya', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'merahMuda' },
        { id: 19, title: 'PENCATATAN LAHIR-MATI', description: 'Pencatatan peristiwa lahir dalam keadaan meninggal (Lahir-Mati)', jenis: ['offline'], lamaProses: '9 Hari', color: 'oranye' },
        { id: 20, title: 'PENCATATAN KEMATIAN', description: 'Pencatatan Kematian WNI', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'biruTua' },
        { id: 21, title: 'PENCATATAN KEMATIAN', description: 'Pencatatan kematian seseorang yang tidak jelas identitasnya', jenis: ['offline'], lamaProses: '2 Hari', color: 'biruTua' },
        { id: 22, title: 'PENCATATAN KEMATIAN', description: 'Pencatatan Kematian penduduk seseorang yang hilang dan tidak ditemukan jenazahnya atau tidak jelas keberadaannya', jenis: ['online','offline'], lamaProses: '7-14 Hari', color: 'biruTua' }
      ]
    };
  },

  computed: {
    /* ===============================
       FILTER SEARCH
    ============================== */
    filteredLayanan() {
      if (!this.searchQuery) return this.layananList;

      const q = this.searchQuery.toLowerCase();

      return this.layananList.filter(l =>
        l.title.toLowerCase().includes(q) ||
        l.description.toLowerCase().includes(q) ||
        l.jenis.join(' ').toLowerCase().includes(q)
      );
    },

    /* ===============================
       PAGINATION (SETELAH SEARCH)
    ============================== */
    totalPages() {
      return Math.ceil(this.filteredLayanan.length / this.perPage);
    },

    paginatedLayanan() {
      const start = (this.currentPage - 1) * this.perPage;
      return this.filteredLayanan.slice(start, start + this.perPage);
    },

    visiblePages() {
      const maxVisible = 3;
      let start = this.currentPage - 1;
      let end = this.currentPage + 1;

      if (start < 1) {
        start = 1;
        end = Math.min(maxVisible, this.totalPages);
      }
      if (end > this.totalPages) {
        end = this.totalPages;
        start = Math.max(1, end - (maxVisible - 1));
      }

      const pages = [];
      for (let i = start; i <= end; i++) pages.push(i);
      return pages;
    },

    /* ===============================
       STATISTIK
    ============================== */
    offlineCount() {
      return this.layananList.filter(l => l.jenis.includes('offline')).length;
    },

    onlineCount() {
      return this.layananList.filter(l => l.jenis.includes('online')).length;
    },

    averageDuration() {
      return this.hitungRataRataDurasi();
    }
  },

  watch: {
    /* RESET KE PAGE 1 SAAT SEARCH */
    searchQuery() {
      this.currentPage = 1;
    }
  },

  methods: {
    /* ===============================
       WARNA HEADER
    ============================== */
    getColor(colorName) {
      const colors = {
        merah: '#D80000',
        hijau: '#008426',
        hijauGelap: '#006F8A',
        ungu: '#640594',
        coklat: '#A05E01',
        merahMuda: '#970077',
        oranye: '#DA7F00',
        biruTua: '#3000CD'
      };
      return colors[colorName] || '#007bff';
    },

    /* ===============================
       PAGINATION CONTROL
    ============================== */
    goToPage(page) {
      if (page < 1) page = 1;
      if (page > this.totalPages) page = this.totalPages;
      this.currentPage = page;
    },

    /* ===============================
       HITUNG DURASI RATA-RATA
    ============================== */
    hitungRataRataDurasi() {
      let totalHari = 0;
      let jumlah = 0;

      this.layananList.forEach(l => {
        if (!l.lamaProses) return;

        const angka = l.lamaProses.match(/\d+/g);
        if (!angka) return;

        let hari = angka.length === 1
          ? parseInt(angka[0])
          : (parseInt(angka[0]) + parseInt(angka[1])) / 2;

        totalHari += hari;
        jumlah++;
      });

      return jumlah === 0 ? '-' : Math.round(totalHari / jumlah) + ' Hari';
    }
  }
};
</script>





<style>

/* ==============================================================
   GLOBAL SECTION (css)
=============================================================== */

.layanan-publik-wrapper * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.layanan-publik-wrapper {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  background-color: #f5f5f5;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* Header */
.main-header {
  background-color: #003d82;
  color: white;
  padding: 15px 0;
  position: sticky;
  top: 0;
  z-index: 100;
  box-shadow: 0 2px 5px rgba(0,0,0,0.1);
}

.header-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  gap: 15px;
}

.site-logo {
  display: flex;
  align-items: center;
  gap: 10px;
}

.logo-icon {
  width: 40px;
  height: 40px;
  background-color: white;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
}

.logo-title {
  font-size: 18px;
  font-weight: bold;
  color: white;
}

.main-nav {
  display: flex;
  gap: 25px;
  flex-wrap: wrap;
}

.nav-item {
  color: white;
  text-decoration: none;
  font-size: 14px;
  transition: opacity 0.3s;
  padding-bottom: 5px;
}

.nav-item:hover,
.nav-item.active {
  opacity: 1;
  border-bottom: 2px solid white;
}



/* ==============================================================
   HERO BANNER (css)
=============================================================== */

.layanan-hero {
  background-color: #043873;
  color: white;
  padding: 50px 0;
  text-align: center;
}

.layanan-hero-title {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 15px;
  letter-spacing: 2px;
}

.layanan-hero-desc {
  font-size: 18px;
  line-height: 1.5;
  max-width: 1200px;
  margin: 0 auto;
  opacity: 0.95;
}



/* ==============================================================
   KATEGORI STATISTIK (css)
=============================================================== */

.layanan-kategori {
  background-color: #fafdffff;
  padding: 60px 0 0px;
}

.kategori-wrapper {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 20px;
}

.kategori-card {
  background-color: #ffffff;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  padding: 18px 20px;
  display: flex;
  align-items: center;
}

.kategori-card-top {
  display: flex;
  align-items: center;
  gap: 14px;
}

/* ICON SVG */
.kategori-icon {
  width: 55px;
  height: 55px;
  object-fit: contain;
}

.kategori-info {
  display: flex;
  flex-direction: column;
}

.kategori-title {
  font-size: 18px;
  color: #333;
}

.kategori-value {
  font-size: 18px;
  font-weight: 600;
  color: #000000ff;
}



/* ==============================================================
   PENCARIAN (css)
=============================================================== */

.layanan-search-section {
  padding: 30px 0 30px;
  background-color: #fafdffff;
}

.search-filter-wrapper {
  display: flex;
  align-items: center;
}

/* INPUT WRAPPER */
.search-input-wrapper {
  flex: 1;
  display: flex;
  align-items: center;
  background-color: #ffffffff;
  border-radius: 7px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  padding: 0 15px;
  min-width: 300px;
  gap: 7px;
}

/* ICON KIRI */
.search-icon-left {
  width: 32px;
  height: 32px;
  opacity: 1;
}

/* INPUT */
.layanan-search-input {
  flex: 1;
  padding: 20px 5px;
  border: none;
  outline: none;
  font-size: 16px;
  background-color: #ffffffff;
  color: #333;
}

/* ICON CLEAR */
.search-icon-clear {
  width: 25px;
  height: 25px;
  cursor: pointer;
  opacity: 1;
  transition: opacity 0.2s, transform 0.2s;
}

.search-icon-clear:hover {
  opacity: 1;
  transform: scale(1.1);
}

.layanan-search-input::placeholder {
  color: #333;       
  font-size: 16px;
  opacity: 0.9;        
}



/* ==============================================================
   LAYANAN GRID (css)
=============================================================== */

.layanan-grid-section {
  padding: 0px 0 60px;
  background-color: #fafdffff;
}

/* Grid Layanan */
.layanan-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 25px;
  margin-bottom: 40px;
}

/* Layanan Card */
.layanan-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
}
.layanan-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

/* Card Header */
.layanan-card-header {
  padding: 10px;
  color: white;
  text-align: center;
}
.layanan-card-title {
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  color: white;
}

/* Card Body */
.layanan-card-body {
  display: flex;
  flex-direction: column;
  padding: 15px;
}
.layanan-card-desc {
  font-size: 16px;
  text-align: justify;
  color: #333;
  line-height: 1.5;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-word;
  min-height: calc(1.5em * 4);
}

/* Meta: Jenis & Lama Proses */
.layanan-card-meta {
  display: flex;
  gap: 15px;
  margin-bottom: 15px;
  padding-bottom: 15px;
  border-bottom: 1px solid #e0e0e0;
}
.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  line-height: 16px;
  color: #333;
}
.meta-icon img {
  width: 22px;
  height: 22px;
  display: block;
}

/* Link Lihat Detail */
.layanan-card-link {
  margin-top: auto;
  align-self: flex-end;
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  line-height: 1.2;
  font-weight: 600;
  color: #0B1DE6;
  text-decoration: none;
  transition: transform 0.3s ease;
}
.layanan-card-link:hover {
  transform: translateX(5px);
}
.layanan-card-link .link-icon img {
  width: 18px;
  height: 18px;
  display: block;
}

/* Pagination */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 20px;
}

.pagination-btn {
  width: 40px;
  height: 40px;
  border: 2px solid #e0e0e0;
  background-color: white;
  border-radius: 5px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 600;
  transition: all 0.3s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.pagination-btn img {
  width: 25px;
  height: 25px;
}

.pagination-btn:hover {
  border-color: #003d82;
  color: #003d82;
}

.pagination-btn.active {
  background-color: #003d82;
  color: white;
  border-color: #003d82;
}

/* Tombol invisible tetap menempati ruang */
.pagination-btn.invisible {
  visibility: hidden;
  opacity: 0;
  cursor: default;
  pointer-events: none;
}



/* ==============================================================
   INFO BANNER (css)
=============================================================== */

.info-banner-section {
  padding: 60px 0 60px;
  background-color: #f2f6fbff;
}

.info-banner {
  background: #c3e6cb;
  border-left: 10px solid #4D9643;
  border-radius: 10px;
  padding: 30px;
  display: flex;
  gap: 20px;
  align-items: start;
}

.info-banner-icon {
  width: 50px;
  height: 50px;
  background-color: #28a745;
  color: white;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 32px;
  font-weight: bold;
  flex-shrink: 0;
}

.info-banner-content h4 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #155724;
}

.info-banner-content p {
  font-size: 16px;
  line-height: 1.7;
  color: #155724;
}














/* Responsive */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
  }
  
  .main-nav {
    justify-content: center;
  }
  
  .layanan-hero-title {
    font-size: 28px;
  }
  
  .layanan-hero-desc {
    font-size: 13px;
  }

  .search-filter-wrapper {
    flex-direction: column;
  }
  
  .search-input-wrapper {
    width: 100%;
  }
  
  .filter-btn {
    width: 100%;
    justify-content: center;
  }
  
  .layanan-grid {
    grid-template-columns: 1fr;
  }
  
  .footer-wrapper {
    grid-template-columns: 1fr;
  }
  
  .info-banner {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}


</style>