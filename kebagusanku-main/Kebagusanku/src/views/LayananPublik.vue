<template>
  <div class="layanan-publik-wrapper">

    <!-- ==============================================================
         HERO BANNER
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
         KATEGORI STATISTIK LAYANAN
    =============================================================== -->
    <section id="statistik-layanan" class="layanan-kategori">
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
                <span class="kategori-title">Estimasi Rata-rata</span>
                <span class="kategori-value">{{ averageDuration }} hari</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         PENCARIAN
    =============================================================== -->
    <section id="cari-layanan" class="layanan-search-section">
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
              @keyup.enter="handleSearch"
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
         LAYANAN GRID
    =============================================================== -->
    <section id="daftar-layanan" class="layanan-grid-section">
      <div class="main-container">
        <div class="layanan-grid-wrapper">
          <!-- Loading -->
          <div v-if="loading" class="no-layanan-container">
            <h3 class="no-layanan-title">Memuat layanan...</h3>
          </div>

          <!-- Error -->
          <div v-else-if="errorMsg" class="no-layanan-container">
            <h3 class="no-layanan-title">{{ errorMsg }}</h3>
          </div>
          <!-- TAMPILKAN PESAN JIKA TIDAK ADA HASIL SEARCH -->
          <div v-else-if="filteredLayanan.length === 0" class="no-layanan-container">
            <div class="no-layanan-icon">
              <img src="@/assets/icons-layanan-publik/no-layanan.svg" alt="Tidak Ditemukan" />
            </div>
            <h3 class="no-layanan-title">Layanan Tidak Ditemukan</h3>
            <p class="no-layanan-description">
              Maaf, tidak ada layanan yang sesuai dengan pencarian "<strong>{{ searchQuery }}</strong>".
              Coba gunakan kata kunci lain atau periksa kembali penulisan Anda.
            </p>
            <button class="no-layanan-btn" @click="searchQuery = ''">
              Tampilkan Semua Layanan
            </button>
          </div>

          <!-- Loading -->
          <div v-if="loading" class="no-layanan-container">
            <h3 class="no-layanan-title">Memuat layanan...</h3>
          </div>

          <!-- Error -->
          <div v-else-if="errorMsg" class="no-layanan-container">
            <h3 class="no-layanan-title">{{ errorMsg }}</h3>
          </div>
          
          <!-- Grid Layanan -->
          <div v-else class="layanan-grid">
            <div 
              v-for="layanan in paginatedLayanan" 
              :key="layanan.id"
              class="layanan-card"
              :class="'layanan-' + layanan.color"
              @click="openLayanan(layanan)"
            >
              <!-- Card Header -->
              <div class="layanan-card-header" :style="{ backgroundColor: layanan.color }">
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
                    <span class="meta-text">{{ formatJenisLayanan(layanan.jenis) }}</span>
                  </div>
                  <div class="meta-item">
                    <span class="meta-icon">
                      <img src="@/assets/icons-layanan-publik/durasi.svg" alt="Lama Proses" />
                    </span>
                    <span class="meta-text">{{ formatDurasi(layanan.hariMin, layanan.hariMax) }}</span>
                  </div>
                </div>

                <!-- Link Lihat Detail -->
                <a href="#" class="layanan-card-link" @click.prevent="openLayanan(layanan)">
                  Lihat detail
                  <span class="link-icon">
                    <img src="@/assets/icons-layanan-publik/panah-kanan.svg" alt="Arrow Right" />
                  </span>
                </a>
              </div>
            </div>
          </div>

          <!-- Pagination -->
          <div v-if="filteredLayanan.length > perPage" class="pagination-wrapper">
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
         PENGINGAT BANTUAN
    =============================================================== -->
    <section id="pengingat-bantuan" class="info-banner-section">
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

    <!-- ==============================================================
         MODAL LAYANAN
    =============================================================== -->
    <transition name="modal">
      <div v-if="activeLayanan" class="layanan-modal" @click.self="closeModal">
        <div class="layanan-modal-content">
          
          <!-- HEADER dengan warna sesuai layanan + TOMBOL TUTUP -->
          <div class="layanan-modal-header" :style="{ backgroundColor: activeLayanan.color }">
            <!-- TOMBOL TUTUP DI KANAN ATAS -->
            <button class="modal-close-x-btn" @click="closeModal">
              <img src="@/assets/icons-layanan-publik/tutup.svg" alt="Tutup" />
            </button>
            <h2 class="layanan-modal-title">{{ activeLayanan.title }}</h2>
          </div>

          <!-- KONTEN UTAMA -->
          <div class="layanan-modal-body">
            
            <!-- Deskripsi Layanan -->
            <div class="modal-section">
              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-deskripsi.svg" alt="Deskripsi" class="section-icon" />
                </span>
                Deskripsi Layanan
              </h3>
              <p class="modal-desc">{{ activeLayanan.description }}</p>
            </div>

            <!-- Persyaratan -->
            <div v-if="activeLayanan.persyaratan && activeLayanan.persyaratan.length" class="modal-section">
              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-syarat.svg" alt="Persyaratan" class="section-icon" />
                </span>
                Persyaratan yang Diperlukan
              </h3>
              <ul class="persyaratan-list">
                <li v-for="(syarat, index) in activeLayanan.persyaratan" :key="index" class="persyaratan-item">
                  {{ syarat }}
                </li>
              </ul>
            </div>

            <!-- Formulir yang Diperlukan -->
            <div class="modal-section">
              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-formulir.svg" alt="Formulir" class="section-icon" />
                </span>
                Formulir yang Diperlukan
              </h3>
              <div v-if="activeLayanan.formulir && activeLayanan.formulir.length" class="formulir-wrapper">
                <div v-for="(form, index) in activeLayanan.formulir" :key="index" class="formulir-item">
                  <div class="formulir-info">
                    <div class="formulir-details">
                      <span class="formulir-name">{{ form.nama }}</span>
                      <span class="formulir-size" v-if="form.ukuran">({{ form.ukuran }})</span>
                    </div>
                  </div>
                  <a
                    class="download-btn"
                    :href="form.url"
                    :download="form.nama || 'formulir.pdf'"
                    target="_self"
                    @click.stop
                  >
                    <span class="download-icon">
                      <img src="@/assets/icons-layanan-publik/modal-unduh.svg" alt="Download" />
                    </span>
                    Unduh
                  </a>
                </div>
              </div>
              <div v-else class="no-formulir-message">
                <p>Tidak ada formulir yang perlu diunduh untuk layanan ini</p>
              </div>
            </div>
            
            <!-- SISTEM MEKANISME -->
            <div class="modal-section">
              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-mekanisme.svg" alt="Prosedur" class="section-icon" />
                </span>
                Sistem Mekanisme Layanan
              </h3>
              
              <!-- Sistem Mekanisme Offline -->
              <div v-if="activeLayanan.jenis.includes('offline')" class="mekanisme-wrapper offline">
                <div class="mekanisme-header">
                  <span class="mekanisme-icon-wrapper">
                    <img src="@/assets/icons-layanan-publik/layanan-offline.svg" alt="Offline" class="mekanisme-icon" />
                  </span>
                  <h4 class="mekanisme-title">Layanan Offline</h4>
                </div>
                <ol class="prosedur-list">
                  <li v-for="(step, index) in activeLayanan.prosedurOffline" 
                      :key="'offline-' + index" class="prosedur-item">
                    <span class="step-number">{{ index + 1 }}.</span>
                    <span class="step-text">{{ step }}</span>
                  </li>
                </ol>
              </div>

              <!-- Sistem Mekanisme Online -->
              <div v-if="activeLayanan.jenis.includes('online')" class="mekanisme-wrapper online">
                <div class="mekanisme-header">
                  <span class="mekanisme-icon-wrapper">
                    <img src="@/assets/icons-layanan-publik/layanan-online.svg" alt="Online" class="mekanisme-icon" />
                  </span>
                  <h4 class="mekanisme-title">Layanan Online</h4>
                </div>
                <ol class="prosedur-list">
                  <li v-for="(step, index) in activeLayanan.prosedurOnline" 
                      :key="'online-' + index" class="prosedur-item">
                    <span class="step-number">{{ index + 1 }}.</span>
                    <span class="step-text">{{ step }}</span>
                  </li>
                </ol>
              </div>

            </div>

            <!-- Durasi Proses -->
            <div class="modal-section durasi-section">

              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-durasi.svg" alt="Prosedur" class="section-icon" />
                </span>
                Estimasi Waktu Penyelesaian
              </h3>

              <div class="durasi-content">
                <div class="durasi-header">
                  <span class="durasi-icon-wrapper">
                    <img src="@/assets/icons-layanan-publik/total-durasi.svg" alt="Durasi" class="durasi-icon" />
                  </span>
                  <h4 class="durasi-title">Estimasi Rata Rata</h4>
                </div>
                <div class="durasi-info">
                  <span class="durasi-value">{{ formatDurasi(activeLayanan.hariMin, activeLayanan.hariMax) }}</span>
                  <span class="durasi-note">
                    * Waktu dapat berubah tergantung kelengkapan dokumen dan antrian.
                  </span>
                </div>
              </div>
            </div>

          </div>

        </div>
      </div>
    </transition>

  </div>
</template>


<script>
import { publicAPI } from "@/services/publicAPI";

export default {
  name: "LayananPublikPage",

  data() {
    return {
      searchQuery: "",
      currentPage: 1,
      perPage: 12,
      activeLayanan: null,
      scrollPosition: 0,

      layananList: [],
      loading: false,
      errorMsg: "",
    };
  },

  computed: {
    filteredLayanan() {
      if (!this.searchQuery) return this.layananList;

      const q = this.searchQuery.toLowerCase();
      return this.layananList.filter((l) => {
        const title = String(l.title || "").toLowerCase();
        const desc = String(l.description || "").toLowerCase();
        return title.includes(q) || desc.includes(q);
      });
    },

    totalPages() {
      return Math.ceil(this.filteredLayanan.length / this.perPage) || 1;
    },

    paginatedLayanan() {
      const start = (this.currentPage - 1) * this.perPage;
      return this.filteredLayanan.slice(start, start + this.perPage);
    },

    offlineCount() {
      return this.layananList.filter((l) => l.jenis.includes("offline")).length;
    },

    onlineCount() {
      return this.layananList.filter((l) => l.jenis.includes("online")).length;
    },

    averageDuration() {
      return this.hitungRataRataDurasi();
    },

    visiblePages() {
      // maksimal 3 angka pagination
      const total = this.totalPages;
      const current = this.currentPage;

      if (total <= 3) return Array.from({ length: total }, (_, i) => i + 1);

      if (current === 1) return [1, 2, 3];
      if (current === total) return [total - 2, total - 1, total];

      return [current - 1, current, current + 1];
    },
  },

  watch: {
    searchQuery() {
      this.currentPage = 1;
    },

    activeLayanan(newVal) {
      if (newVal) {
        this.scrollPosition = window.pageYOffset;
        document.body.style.overflow = "hidden";
        document.body.style.position = "fixed";
        document.body.style.top = `-${this.scrollPosition}px`;
        document.body.style.width = "100%";
      } else {
        document.body.style.overflow = "";
        document.body.style.position = "";
        document.body.style.top = "";
        document.body.style.width = "";
        window.scrollTo(0, this.scrollPosition);
      }
    },
  },

  async mounted() {
    document.addEventListener("keydown", this.handleKeydown);
    await this.loadLayananPublik();
  },

  beforeUnmount() {
    document.removeEventListener("keydown", this.handleKeydown);
  },

  methods: {
    async loadLayananPublik() {
      this.loading = true;
      this.errorMsg = "";

      try {
        console.log("MULAI FETCH LAYANAN...");
        const res = await publicAPI.getAllLayanan();

        const rows = res.data?.data || [];
        console.log("ROWS:", rows);

        this.layananList = rows.map(this.mapDbToUi);

        console.log("LAYANAN LIST FINAL:", this.layananList);
      } catch (err) {
        console.error("FETCH ERROR:", err);
        this.layananList = [];
        this.errorMsg = "Gagal memuat layanan publik";
      } finally {
        this.loading = false;
      }
    },

    mapDbToUi(item) {
      // parse estimasi_waktu contoh: "2 hari" atau "1-2 hari"
      let hariMin = 0;
      let hariMax = 0;

      if (item.estimasi_waktu) {
        const matchRange = String(item.estimasi_waktu).match(/(\d+)\s*-\s*(\d+)/);
        const matchSingle = String(item.estimasi_waktu).match(/(\d+)/);

        if (matchRange) {
          hariMin = parseInt(matchRange[1]);
          hariMax = parseInt(matchRange[2]);
        } else if (matchSingle) {
          hariMin = parseInt(matchSingle[1]);
          hariMax = hariMin;
        }
      }

      // jenis layanan dari DB
      let jenisArr = [];
      const jenisStr = String(item.jenis_layanan || "").toLowerCase();
      if (jenisStr.includes("offline")) jenisArr.push("offline");
      if (jenisStr.includes("online")) jenisArr.push("online");
      if (jenisArr.length === 0) jenisArr = ["offline"];

      // ✅ fallback judul
      const title =
        item.judul_layanan ||
        item.kategori_nama ||
        (item.deskripsi_layanan ? item.deskripsi_layanan.slice(0, 35) + "..." : "Layanan");

      return {
        id: item.id_layanan,
        title,
        description: item.deskripsi_layanan || "-",
        jenis: jenisArr,
        hariMin,
        hariMax,
        color: item.kategori_warna || "#043873",

        // detail modal nanti diisi waktu open
        persyaratan: [],
        prosedurOffline: [],
        prosedurOnline: [],
        formulir: [],
      };
    },

    async openLayanan(layanan) {
    try {
      const id = layanan.id;
      const res = await publicAPI.getDetailLayanan(id);

      const d = res.data.data;

      const jenisStr = String(d.layanan.jenis_layanan || "").toLowerCase();
      const jenisArr = [];

      if (jenisStr.includes("offline")) jenisArr.push("offline");
      if (jenisStr.includes("online")) jenisArr.push("online");

      // ✅ ambil mekanisme dari key yang baru
      const offlineSteps = (d.mekanisme_offline || []).map((x) => x.isi_mekanisme);
      const onlineSteps  = (d.mekanisme_online || []).map((x) => x.isi_mekanisme);

      this.activeLayanan = {
        ...layanan,

        id: d.layanan.id_layanan,
        title: d.layanan.judul_layanan || layanan.title,
        description: d.layanan.deskripsi_layanan,

        jenis: jenisArr,

        persyaratan: (d.persyaratan || []).map((x) => x.isi_persyaratan),

        prosedurOffline: offlineSteps,
        prosedurOnline: onlineSteps,

        formulir: (d.formulir || []).map((f) => ({
          nama: f.nama_file,
          ukuran: this.formatFileSize(f.ukuran_file),
          url: `http://localhost:3000${String(f.path_file).replace(/\\/g, "/")}`,
        })),
      };

      console.log("OFFLINE:", offlineSteps);
      console.log("ONLINE:", onlineSteps);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil detail layanan");
    }
  },

    closeModal() {
      this.activeLayanan = null;
    },

    goToPage(n) {
      if (n < 1 || n > this.totalPages) return;
      this.currentPage = n;
    },

    handleSearch() {
      this.currentPage = 1;
    },

    getColor(colorName) {
      const colors = {
        merah: "#D80000",
        hijau: "#008426",
        hijauGelap: "#006F8A",
        ungu: "#640594",
        coklat: "#A05E01",
        merahMuda: "#970077",
        oranye: "#DA7F00",
        biruTua: "#3000CD",
        biruLaut: "#0077B6",
        emas: "#FFD700",
        abuAbu: "#6C757D",
        unguMuda: "#9D4EDD",
        hijauMuda: "#4CAF50",
        hitam: "#212529",
      };

      return colors[colorName] || "#043873";
    },

    generateColor(id) {
      const colors = [
        "merah",
        "hijau",
        "hijauGelap",
        "ungu",
        "coklat",
        "merahMuda",
        "oranye",
        "biruTua",
        "biruLaut",
        "emas",
        "abuAbu",
        "unguMuda",
      ];
      return colors[id % colors.length];
    },

    formatFileSize(bytes) {
      if (!bytes) return "";
      if (bytes < 1024) return `${bytes} B`;
      if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(0)} KB`;
      return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
    },

    formatJenisLayanan(jenis) {
      const sorted = [...jenis].sort((a, b) => (a === "offline" ? -1 : 1));
      return sorted.map((j) => j.charAt(0).toUpperCase() + j.slice(1)).join(" & ");
    },

    formatDurasi(hariMin, hariMax) {
      if (hariMin === hariMax) return `${hariMin} Hari`;
      return `${hariMin}-${hariMax} Hari`;
    },

    hitungRataRataDurasi() {
      let totalHari = 0;
      let jumlah = 0;

      this.layananList.forEach((l) => {
        if (l.hariMin && l.hariMax) {
          totalHari += (l.hariMin + l.hariMax) / 2;
          jumlah++;
        }
      });

      return jumlah === 0 ? 0 : Math.round(totalHari / jumlah);
    },

    handleKeydown(event) {
      if (event.key === "Escape" && this.activeLayanan) {
        this.closeModal();
      }
    },
  },
};
</script>



<style scoped>

/* ==============================================================
   GLOBAL SECTION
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

/* ==============================================================
   HERO BANNER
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
  line-height: 1.6;
  max-width: 1200px;
  margin: 0 auto;
  opacity: 0.95;
}

/* ==============================================================
   KATEGORI STATISTIK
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
   PENCARIAN
=============================================================== */
.layanan-search-section {
  padding: 30px 0 30px;
  background-color: #fafdffff;
}

.search-filter-wrapper {
  display: flex;
  align-items: center;
}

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

.search-icon-left {
  width: 32px;
  height: 32px;
  opacity: 1;
}

.layanan-search-input {
  flex: 1;
  padding: 20px 5px;
  border: none;
  outline: none;
  font-size: 16px;
  background-color: #ffffffff;
  color: #333;
}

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

.download-btn {
  text-decoration: none;
}


/* ==============================================================
   LAYANAN GRID
=============================================================== */
.layanan-grid-section {
  padding: 0px 0 60px;
  background-color: #fafdffff;
  
}

.layanan-grid-wrapper {
  min-height: 600px;
}


/* TIDAK ADA LAYANAN CONTAINER */
.no-layanan-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 500px;
  padding: 60px 20px;
  text-align: center;
  background: #ffffff;
  border-radius: 15px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.no-layanan-icon {
  width: 100px;
  height: 100px;
  margin-bottom: 15px;
  opacity: 0.5;
}

.no-layanan-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.no-layanan-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 15px;
}

.no-layanan-description {
  font-size: 16px;
  color: #333;
  max-width: 500px;
  line-height: 1.6;
  margin: 0 auto 25px;
}

.no-layanan-btn {
  padding: 10px 25px;
  background-color: #043873;
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.3s;
}

.no-layanan-btn:hover {
  background-color: #043873;
}

/* GRID LAYANAN */
.layanan-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  gap: 30px;
}

.layanan-card {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
  height: 100%;
  display: flex;
  flex-direction: column;
}

.layanan-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 20px rgba(0,0,0,0.15);
}

.layanan-card-header {
  padding: 15px;
  display: flex;
  align-items: center;     
  justify-content: center;

  height: calc(1.6em * 2 + 30px);
}


.layanan-card-title {
  font-size: 18px;
  font-weight: 600;
  color: white;
  margin: 0;
  text-align: center;
  line-height: 1.6;

  /* === CLAMP 2 BARIS === */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;

  /* tinggi teks 2 baris */
  max-height: calc(1.6em * 2);
}


.layanan-card-body {
  display: flex;
  flex-direction: column;
  padding: 20px 20px 15px;
  flex-grow: 1;
}

.layanan-card-desc {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 20px;

  display: -webkit-box;
  -webkit-line-clamp: 4;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  word-break: break-word;

  min-height: calc(1.6em * 4); 
}


.layanan-card-meta {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 5px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 16px;
  color: #333;
}

.meta-icon img {
  width: 22px;
  height: 22px;
  display: block;
  opacity: 0.8;
}

.layanan-card-link {
  margin-top: 7px;
  align-self: flex-end;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  font-weight: 600;
  color: #0B1DE6;
  text-decoration: none;
  transition: transform 0.3s ease;
  padding: 0;
}

.layanan-card-link:hover {
  transform: translateX(5px);
}

.layanan-card-link .link-icon img {
  width: 18px;
  height: 18px;
  display: block;
}

/* ==============================================================
   PAGINATION
=============================================================== */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  gap: 10px;
  margin-top: 30px;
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
   PENGINGAT BANTUAN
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
  align-items: flex-start;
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
  font-size: 28px;
  font-weight: bold;
  flex-shrink: 0;
  margin-top: 5px;
}

.info-banner-content h4 {
  font-size: 18px;
  font-weight: 600;
  margin-bottom: 10px;
  color: #155724;
}

.info-banner-content p {
  font-size: 16px;
  line-height: 1.6;
  color: #155724;
  margin: 0;
}

/* ==============================================================
   MODAL LAYANAN
=============================================================== */
.modal-enter-active,
.modal-leave-active {
  transition: opacity 0.3s ease;
}

.modal-enter-from,
.modal-leave-to {
  opacity: 0;
}

.layanan-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
  padding: 20px;
  backdrop-filter: blur(3px);
}

.layanan-modal-content {
  width: 100%;
  max-width: 800px;
  max-height: 95vh;
  background-color: white;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
  display: flex;
  flex-direction: column;
  animation: modalSlideIn 0.3s ease-out;
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* HEADER MODAL */
.layanan-modal-header {
  padding: 24px 30px;
  color: white;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  position: relative;
}


.layanan-modal-header::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  height: 4px;
  background-color: rgba(0, 0, 0, 0.1);
}

.layanan-modal-title {
  grid-column: 2;
  font-size: 30px;
  font-weight: 700;
  margin: 0;
  line-height: 1.3;
  text-align: center;
  text-shadow: 0 1px 2px rgba(0,0,0,0.2);

  /* pembatas kiri kanan */
  padding: 0 40px;
}


/* BODY MODAL - PADDING KANAN KIRI SEIMBANG */
.layanan-modal-body {
  padding: 30px 40px;
  overflow-y: auto;
  flex: 1;
  scrollbar-width: thin;
  scrollbar-color: #c9d3e0 #f4f6f9;
}

.layanan-modal-body::-webkit-scrollbar {
  width: 8px;
}

.layanan-modal-body::-webkit-scrollbar-track {
  background: #f4f6f9;
  border-radius: 10px;
  margin: 4px 0;
}

.layanan-modal-body::-webkit-scrollbar-thumb {
  background: #c9d3e0;
  border-radius: 10px;
  border: 2px solid #f4f6f9;
}

.layanan-modal-body::-webkit-scrollbar-thumb:hover {
  background: #a8b4c5;
}

/* SECTION STYLING */
.modal-section {
  margin-bottom: 30px;
  padding-bottom: 25px;
  border-bottom: 1px solid #eaeaea;
}

.modal-section:last-child {
  border-bottom: none;
  margin-bottom: 0;
  padding-bottom: 0;
}

/* JUDUL SECTION - TETAP DI KIRI */
.modal-section-title {
  font-size: 18px;
  font-weight: 600;
  color: #000000ff;
  margin: 0 0 15px 0;
  display: flex;
  align-items: center;
  gap: 10px;
}

.section-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 32px;
  height: 32px;
}

.section-icon {
  width: 30px;
  height: 30px;
  display: block;
}

/* DESKRIPSI - GESER KE KANAN (HANYA KONTEN) */
.modal-desc {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  margin: 0;
  text-align: justify;
  padding-left: 42px; /* Geser konten ke kanan */
  padding-right: 10px; /* Tambah padding kanan untuk seimbang */
  margin-top: -5px;
  margin-bottom: 15px;
}

/* PERSYARATAN LIST - GESER KE KANAN (HANYA KONTEN) */
.persyaratan-list {
  margin: 0;
  padding-left: 42px; /* Geser list ke kanan */
  padding-right: 10px; /* Tambah padding kanan untuk seimbang */
  list-style: none;
}

.persyaratan-item {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  margin-bottom: 15px;
  padding-left: 35px;
  position: relative;
}

.persyaratan-item:before {
  content: "•";
  color: #333;
  font-size: 24px;
  position: absolute;
  left: 10px;
  top: -7px;
}

/* SISTEM MEKANISME ONLINE/OFFLINE - GESER KE KANAN (HANYA KONTEN) */
.mekanisme-wrapper {
  margin-bottom: 20px;
  padding: 20px;
  border-radius: 8px;
  margin-left: 42px; /* Geser konten mekanisme ke kanan */
  margin-right: 10px; /* Tambah margin kanan untuk seimbang */
}

.mekanisme-wrapper.offline {
  border: 2px solid #0817B8;
  background-color: rgba(0, 123, 255, 0.05);
}

.mekanisme-wrapper.online {
  border: 2px solid #0C8C00;
  background-color: rgba(40, 167, 69, 0.05);
}

.mekanisme-wrapper:last-child {
  margin-bottom: 10;
}

.mekanisme-header {
  display: flex;
  align-items: center;
  justify-content: center;   /* PUSATKAN */
  gap: 0px;
  margin-bottom: 15px;
  text-align: center;
}

.mekanisme-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: transparan;
  border-radius: 50%;
  padding: 8px;
}

.mekanisme-icon {
  width: 32px;
  height: 32px;
  display: block;
}

.mekanisme-title {
  font-size: 16px;
  font-weight: 600;
  margin: 0;
}

.mekanisme-wrapper.offline .mekanisme-title {
  color: #0817B8;
}

.mekanisme-wrapper.online .mekanisme-title {
  color: #0C8C00;
}

/* PROSEDUR LIST */
.prosedur-list {
  margin: 0;
  padding-left: 0;
  list-style: none;
}

.prosedur-item {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  margin-bottom: 12px;
  display: flex;
  align-items: flex-start;
  gap: 10px;
}

.step-number {
  font-weight: 600;
  min-width: 25px;
  flex-shrink: 0;
}

.mekanisme-wrapper.offline .step-number {
  color: #0817B8;
}

.mekanisme-wrapper.online .step-number {
  color: #0C8C00;
}

.step-text {
  flex: 1;
}

/* FORMULIR - GESER KE KANAN (HANYA KONTEN) */
.formulir-wrapper {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-left: 42px; /* Geser formulir ke kanan */
  padding-right: 10px; /* Tambah padding kanan untuk seimbang */
}

.formulir-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 15px 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px solid #dee2e6;
  transition: background-color 0.3s;
  margin-bottom: 15px;
}

.formulir-item:hover {
  background-color: #e9ecef;
}

.formulir-info {
  display: flex;
  align-items: center;
  gap: 15px;
  flex: 1;
}

.formulir-details {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.formulir-name {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.formulir-size {
  font-size: 16px;
  color: #333;
}

.download-btn {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
  flex-shrink: 0;
}

.download-btn:hover {
  background-color: #0056b3;
  transform: translateY(-1px);
}

.download-btn:active {
  transform: translateY(0);
}

.download-icon {
  display: flex;
  align-items: center;
  justify-content: center;
}

.download-icon img {
  width: 22px;
  height: 22px;
  display: block;
}

/* PESAN TIDAK ADA FORMULIR - GESER KE KANAN (HANYA KONTEN) */
.no-formulir-message {
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px dashed #dee2e6;
  text-align: center;
  margin-left: 42px; /* Geser ke kanan */
  margin-right: 10px; /* Tambah margin kanan untuk seimbang */
}

.no-formulir-message p {
  font-size: 16px;
  color: #333;
  margin: 0;
  line-height: 1.6;
}


/* ===============================
   DURASI SECTION - SPECIAL STYLE
=============================== */
/* DURASI SECTION - SEJAJAR DENGAN MEKANISME */
.durasi-section {
  border: none !important;
  padding-bottom: 0;
}

.durasi-content {
  background: #fefcf3ff;
  border: 2px solid #FF813C;
  border-radius: 8px;
  padding: 20px 24px;

  /* INI KUNCINYA */
  margin-left: 42px;   /* sejajar mekanisme */
  margin-right: 10px;  /* seimbang kanan */
  margin-top: 0px;
  margin-bottom: 20px;
} 

/* HEADER */
.durasi-header {
  display: flex;
  align-items: center;
  justify-content: center; 
  gap: 0px;
  margin-bottom: 0px;
}

.durasi-title {
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  color: #FF813C;
  margin: 5;
}

.durasi-icon-wrapper {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  background-color: transparan;
  border-radius: 50%;
  border: none;
  flex-shrink: 0;
}

/* ICON DI DALAM */
.durasi-icon {
  width: 32px;
  height: 32px;
  display: block;
}

/* INFO */
.durasi-info {
  padding-left: 10px;
}

.durasi-value {
  display: block;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #000000ff;
  margin-bottom: 7px;
}

.durasi-note {
  display: block;
  text-align: center;
  font-size: 15px;
  color: #333;
  line-height: 1.6;
  margin-top: 6px;
  font-style: italic;
}


/* ==============================================================
   TOMBOL TUTUP MODAL (X) DI HEADER - VERSI MINIMALIS
=============================================================== */
.modal-close-x-btn {
  position: absolute;
  top: 20px;
  right: 25px;
  width: 20px;
  height: 32px;
  background: none !important;
  border: none !important;
  border-radius: 0 !important;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  transition: all 0.3s ease;
  z-index: 10;
  padding: 0;
  margin: 0;
  box-shadow: none !important;
}

.modal-close-x-btn:hover {
  background: none !important;
  border: none !important;
  transform: scale(1.2);
  opacity: 0.8;
}

.modal-close-x-btn img {
  width: 45px;
  height: 45px;
  display: block;
  /* PUTIH AGAR TERLIHAT DI ATAS HEADER BERWARNA */
  filter: brightness(0) invert(1);
}




/* ==============================================================
   RESPONSIVE DESIGN
=============================================================== */
@media (max-width: 1200px) {
  .kategori-wrapper {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .layanan-grid {
    grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
  }
}

@media (max-width: 992px) {
  .layanan-hero-title {
    font-size: 28px;
  }
  
  .layanan-hero-desc {
    font-size: 16px;
  }
  
  .kategori-wrapper {
    grid-template-columns: 1fr;
  }
  
  .layanan-grid {
    grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
  }
  
  .info-banner {
    flex-direction: column;
    align-items: center;
    text-align: center;
  }
}

@media (max-width: 768px) {
  .layanan-modal-content {
    max-width: 95%;
    max-height: 92vh;
  }
  
  .layanan-modal-header {
    padding: 20px;
    min-height: 80px;
  }
  
  .layanan-modal-title {
    font-size: 20px;
  }
  
  .layanan-modal-body {
    padding: 20px;
  }
  
  .modal-section {
    margin-bottom: 25px;
    padding-bottom: 20px;
  }
  
  .modal-section-title {
    font-size: 16px;
    margin-bottom: 15px;
  }
  
  .modal-desc,
  .persyaratan-item,
  .prosedur-item {
    font-size: 14px;
  }
  
  .mekanisme-wrapper {
    padding: 15px;
  }
  
  .formulir-item {
    flex-direction: column;
    gap: 15px;
    align-items: stretch;
  }
  
  .formulir-info {
    justify-content: center;
    text-align: center;
  }
  
  .download-btn {
    width: 100%;
    justify-content: center;
  }
  
  .layanan-card-title {
    font-size: 16px;
  }
  
  .layanan-card-desc {
    font-size: 14px;
    -webkit-line-clamp: 3;
  }
  
  .durasi-value {
    font-size: 24px;
  }
  
  .durasi-note {
    font-size: 13px;
  }
  
  .no-layanan-container {
    padding: 40px 20px;
  }
  
  .no-layanan-icon {
    width: 80px;
    height: 80px;
  }
  
  .no-layanan-title {
    font-size: 18px;
  }
  
  .no-layanan-description {
    font-size: 14px;
  }
  
  .no-formulir-message {
    padding: 15px;
  }
  
  .no-formulir-message p {
    font-size: 14px;
  }
}

@media (max-width: 576px) {
  .layanan-hero-title {
    font-size: 24px;
  }
  
  .layanan-hero-desc {
    font-size: 14px;
  }
  
  .kategori-title,
  .kategori-value {
    font-size: 16px;
  }
  
  .layanan-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .search-input-wrapper {
    min-width: 100%;
  }
  
  .pagination-wrapper {
    flex-wrap: wrap;
  }
  
  .mekanisme-header {
    flex-direction: column;
    text-align: center;
    gap: 8px;
  }
  
  .mekanisme-icon-wrapper {
    align-self: center;
  }
  
  .durasi-header {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .durasi-value {
    font-size: 22px;
  }
  
  .modal-close-btn {
    width: 100%;
  }
  
  .persyaratan-item {
    padding-left: 24px;
  }
  
  .prosedur-item {
    align-items: flex-start;
  }
  
  .step-number {
    margin-top: 2px;
  }
}

@media (max-width: 480px) {
  .layanan-modal {
    padding: 10px;
  }
  
  .layanan-modal-header {
    padding: 15px;
    min-height: 70px;
  }
  
  .layanan-modal-title {
    font-size: 18px;
  }
  
  .modal-section {
    margin-bottom: 20px;
    padding-bottom: 15px;
  }
  
  .formulir-info {
    flex-direction: column;
    text-align: center;
    gap: 10px;
  }
  
  .formulir-details {
    align-items: center;
  }
  
  .download-btn {
    width: 100%;
    justify-content: center;
  }
  
  .info-banner {
    padding: 20px;
  }
  
  .info-banner-content h4 {
    font-size: 16px;
  }
  
  .info-banner-content p {
    font-size: 14px;
  }
  
  .durasi-section {
    padding: 20px;
  }
  
  .durasi-value {
    font-size: 20px;
  }
  
  .no-layanan-container {
    padding: 30px 15px;
  }
  
  .no-layanan-icon {
    width: 60px;
    height: 60px;
  }
  
  .no-layanan-title {
    font-size: 16px;
  }
  
  .no-layanan-description {
    font-size: 13px;
  }
}

/* Print Styles */
@media print {
  .layanan-modal {
    position: static;
    background: none;
    padding: 0;
  }
  
  .layanan-modal-content {
    max-width: 100%;
    max-height: none;
    box-shadow: none;
    border: 1px solid #000;
  }
  
  .modal-close-btn,
  .download-btn {
    display: none !important;
  }
  
  .layanan-modal-body {
    overflow: visible;
  }
  
  .mekanisme-wrapper {
    break-inside: avoid;
  }
  
  .formulir-item {
    break-inside: avoid;
  }
}
</style>

