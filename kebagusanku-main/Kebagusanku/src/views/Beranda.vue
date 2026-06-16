<template>
  <div class="homepage-wrapper">

    <!-- ==============================================================
         HERO BANNER
    =============================================================== -->
    <section class="hero-section">
      <div class="main-container">
        <h1 class="hero-main-title">SELAMAT DATANG</h1>
        <h2 class="hero-sub-title">DI SISTEM INFORMASI KELURAHAN KEBAGUSAN</h2>
        <p class="hero-description">
          Pusat Informasi Layanan Kelurahan Kebagusan untuk kemudahan akses bagi seluruh masyarakat
        </p>

        <!-- SEARCH BOX -->
        <div class="hero-search-box">
          <div class="hero-search-input-wrapper">
            <img src="@/assets/icons-beranda/pencarian.svg" alt="Cari" class="search-icon" />
            <input
              type="text"
              v-model="searchQuery"
              placeholder="Cari layanan atau informasi yang Anda butuhkan disini"
              class="hero-search-input"
              @keyup.enter="handleSearch"
            />
            <button
              v-if="searchQuery"
              class="clear-search-btn"
              @click="clearSearch"
              aria-label="Hapus pencarian"
            >
              <img src="@/assets/icons-beranda/hapus.svg" alt="Hapus" class="clear-icon" />
            </button>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         SAMBUTAN LURAH
    =============================================================== -->
    <section id="sambutan-lurah" class="sambutan-section">
      <div class="main-container">
        <div class="sambutan-wrapper">
          <h2 class="section-title sambutan-title">Sambutan Lurah Kebagusan</h2>
          
          <div class="sambutan-profile">
            
            <div class="profile-photo">
              <img 
                src="@/assets/icons-profil-kelurahan/foto-orang.jpg" 
                alt="Foto Lurah Kebagusan"
                class="profile-photo-img"
              />
            </div>

            <p class="profile-name">
              Rudi Budijanto, S.,F.<br />
              <span class="profile-title">Lurah Kebagusan</span>
            </p>

          </div>

          <div class="sambutan-content">
            <p>Assalamu'alaikum Warahmatullahi Wabarakatuh,</p>
            <p>
              Puji syukur kita panjatkan kehadirat Allah SWT yang telah memberikan
              rahmat dan karunia-Nya kepada kita semua. Selamat datang di website
              resmi Kelurahan Kebagusan.
            </p>
            <p>
              Website ini kami hadirkan sebagai sarana informasi dan komunikasi
              antara pemerintah kelurahan dengan masyarakat. Melalui website ini,
              kami berharap dapat memberikan pelayanan yang lebih baik, transparan,
              dan mudah diakses oleh seluruh masyarakat Kelurahan Kebagusan.
            </p>
            <p>
              Kami senantiasa berupaya untuk terus meningkatkan kualitas pelayanan
              publik dan pembangunan di wilayah Kelurahan Kebagusan. Kritik dan
              saran dari masyarakat sangat kami harapkan demi kemajuan bersama.
            </p>
            <p>Wassalamu'alaikum Warahmatullahi Wabarakatuh</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         LAYANAN POPULER - SAMA PERSIS DENGAN LAYANAN PUBLIK
    =============================================================== -->
    <section id="layanan-populer" class="main-section2">
      <div class="main-container">
        <h2 class="section-title">Layanan Populer</h2>
        <p class="section-subtitle">Layanan yang paling sering diakses oleh warga</p>

        <!-- 3 GRID LAYANAN POPULER - SAMA PERSIS DENGAN LAYANAN PUBLIK -->
        <div v-if="topLayanan.length > 0" class="layanan-grid">
          <div 
            v-for="layanan in topLayanan" 
            :key="layanan.id"
            class="layanan-card"
            :class="'layanan-' + layanan.color"
            @click="openLayanan(layanan)"
          >
            <!-- Card Header - SAMA PERSIS -->
            <div class="layanan-card-header" :style="{ backgroundColor: getColor(layanan.color) }">
              <h3 class="layanan-card-title">{{ layanan.title }}</h3>
            </div>

            <!-- Card Body - SAMA PERSIS -->
            <div class="layanan-card-body">
              <p class="layanan-card-desc">{{ truncateText(layanan.description, 100) }}</p>

              <!-- Meta: Jenis & Lama Proses - SAMA PERSIS -->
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

              <!-- Link Lihat Detail - SAMA PERSIS -->
              <a href="#" class="layanan-card-link" @click.prevent="openLayanan(layanan)">
                Lihat detail
                <span class="link-icon">
                  <img src="@/assets/icons-layanan-publik/panah-kanan.svg" alt="Arrow Right" />
                </span>
              </a>
            </div>
          </div>
        </div>

        <!-- TAMPILAN JIKA TIDAK ADA LAYANAN POPULER -->
        <div v-else class="no-layanan-container">
          <div class="no-layanan-icon">
            <img src="@/assets/icons-layanan-publik/no-layanan.svg" alt="Tidak Ditemukan" />
          </div>
          <h3 class="no-layanan-title">Belum Ada Data Layanan Populer</h3>
          <p class="no-layanan-description">
            Data statistik akses layanan akan muncul setelah warga mulai mengakses layanan.
          </p>
        </div>

        <div class="layanan-btn-wrapper">
          <p class="main-more-text">Ingin melihat semua layanan yang tersedia?</p>
          
          <router-link
            to="/layanan-publik"
            class="main-btn-more"
          >
            <img src="@/assets/icons-beranda/lihat-layanan.svg" class="btn-icon svg-icon" />
            Lihat Semua Layanan
          </router-link>

        </div>
      </div>
    </section>

    <!-- ==============================================================
         MODAL LAYANAN - SAMA PERSIS DENGAN LAYANAN PUBLIK
    =============================================================== -->
    <transition name="modal">
      <div v-if="activeLayanan" class="layanan-modal" @click.self="closeLayananModal">
        <div class="layanan-modal-content">
          
          <!-- HEADER dengan warna sesuai layanan + TOMBOL TUTUP - SAMA PERSIS -->
          <div class="layanan-modal-header" :style="{ backgroundColor: getColor(activeLayanan.color) }">
            <!-- TOMBOL TUTUP DI KANAN ATAS - SAMA PERSIS -->
            <button class="modal-close-x-btn" @click="closeLayananModal">
              <img src="@/assets/icons-layanan-publik/tutup.svg" alt="Tutup" />
            </button>
            <h2 class="layanan-modal-title">{{ activeLayanan.title }}</h2>
          </div>

          <!-- KONTEN UTAMA - SAMA PERSIS DENGAN LAYANAN PUBLIK -->
          <div class="layanan-modal-body">
            
            <!-- Deskripsi Layanan - SAMA PERSIS -->
            <div class="modal-section">
              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-deskripsi.svg" alt="Deskripsi" class="section-icon" />
                </span>
                Deskripsi Layanan
              </h3>
              <p class="modal-desc">{{ activeLayanan.description }}</p>
            </div>

            <!-- Persyaratan - SAMA PERSIS -->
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

            <!-- Formulir yang Diperlukan - SAMA PERSIS -->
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
                  <button class="download-btn" @click="downloadFormulir(form)">
                    <span class="download-icon">
                      <img src="@/assets/icons-layanan-publik/modal-unduh.svg" alt="Download" />
                    </span>
                    Unduh
                  </button>
                </div>
              </div>
              <div v-else class="no-formulir-message">
                <p>Tidak ada formulir yang perlu diunduh untuk layanan ini</p>
              </div>
            </div>
            
            <!-- Sistem Mekanisme - SAMA PERSIS -->
            <div class="modal-section">
              <h3 class="modal-section-title">
                <span class="section-icon-wrapper">
                  <img src="@/assets/icons-layanan-publik/modal-mekanisme.svg" alt="Prosedur" class="section-icon" />
                </span>
                Sistem Mekanisme Layanan
              </h3>
              
              <!-- Sistem Mekanisme Offline - SAMA PERSIS -->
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

              <!-- Sistem Mekanisme Online - SAMA PERSIS -->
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

            <!-- Durasi Proses - SAMA PERSIS -->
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

    <!-- ==============================================================
         AGENDA TERDEKAT - DIAMBIL DARI HALAMAN AGENDA
    =============================================================== -->
    <section id="agenda-terdekat" class="main-section">
      <div class="main-container">
        <h2 class="section-title">Agenda Terdekat</h2>
        <p class="section-subtitle">Jadwal kegiatan kelurahan yang akan datang untuk warga</p>

        <!-- AGENDA GRID - 3 KOLOM -->
        <div v-if="upcomingEvents.length > 0" class="agenda-grid">
          <div 
            v-for="event in upcomingEvents" 
            :key="event.id" 
            class="agenda-card"
            :class="event.color"
            @click="openEvent(event)"
          >
            <div class="agenda-card-header">
              <div class="header-left">
                <span class="status-indicator" :class="event.color"></span>
              </div>
              <div class="header-center">
                <h3 class="agenda-card-title">{{ event.title }}</h3>
              </div>
              <div class="header-right">
                <span class="status-badge" :class="event.color">{{ getStatusText(event.color) }}</span>
              </div>
            </div>

            <p class="agenda-card-desc">{{ truncateText(event.description, 100) }}</p>

            <div class="agenda-card-meta">
              <span class="agenda-meta-item">
                <img src="@/assets/icons-agenda-berita/agenda-kalender.svg" class="meta-icon" />
                {{ formatEventDate(event.startDate, event.endDate) }}
              </span>
              <span class="agenda-meta-item">
                <img src="@/assets/icons-agenda-berita/agenda-jam.svg" class="meta-icon" />
                {{ event.time }}
              </span>
              <span class="agenda-meta-item">
                <img src="@/assets/icons-agenda-berita/agenda-lokasi.svg" class="meta-icon" />
                <span class="location-text">{{ truncateText(event.location, 30) }}</span>
              </span>
            </div>

            <span class="detail-link" :class="event.color">
              Lihat Detail
              <img src="@/assets/icons-agenda-berita/panah-kanan.svg" class="arrow-icon" />
            </span>
          </div>
        </div>

        <!-- TAMPILAN JIKA TIDAK ADA AGENDA -->
        <div v-else class="no-agenda">
          <div class="no-agenda-icon">
            <img src="@/assets/icons-agenda-berita/no-agenda.svg" alt="No Agenda" />
          </div>
          <h3 class="no-agenda-title">Tidak Ada Agenda Terdekat</h3>
          <p class="no-agenda-description">
            Saat ini belum ada agenda yang akan datang dalam waktu dekat.
          </p>
        </div>

        <div class="agenda-more-wrapper">
          <p class="main-more-text">Mau tahu seluruh agenda kelurahan?</p>

          <router-link
            to="/agenda-berita#agenda"
            class="main-btn-more"
          >
            <img src="@/assets/icons-beranda/lihat-agenda.svg" class="btn-icon svg-icon" />
            Telusuri Semua Agenda
          </router-link>

        </div>
      </div>

      <!-- MODAL AGENDA -->
      <div v-if="activeEvent" class="agenda-modal" @click.self="activeEvent = null">
        <div class="agenda-modal-content">
          <div class="agenda-modal-header">
            <span class="modal-status-indicator" :class="activeEvent.color">
              {{ getStatusText(activeEvent.color) }}
            </span>
          </div>

          <h3 class="agenda-modal-title">{{ activeEvent.title }}</h3>

          <div class="agenda-modal-desc-wrapper">
            <span class="agenda-modal-desc-label">Deskripsi Agenda</span>
            <p class="agenda-modal-desc">
              {{ activeEvent.description }}
            </p>
          </div>

          <div class="agenda-modal-meta">
            <div class="agenda-modal-meta-item">
              <img src="@/assets/icons-agenda-berita/agenda-kalender.svg" class="modal-icon" />
              <div class="agenda-modal-meta-text">
                <span class="agenda-meta-label">Tanggal</span>
                <span class="agenda-meta-value">
                  {{ formatEventDate(activeEvent.startDate, activeEvent.endDate) }}
                  <span 
                    v-if="activeEvent.duration" 
                    class="duration-badge" 
                    :data-days="activeEvent.duration"
                  >
                    ({{ activeEvent.duration }} hari)
                  </span>
                </span>
              </div>
            </div>

            <div class="agenda-modal-meta-item">
              <img src="@/assets/icons-agenda-berita/agenda-jam.svg" class="modal-icon" />
              <div class="agenda-modal-meta-text">
                <span class="agenda-meta-label">Jam</span>
                <span class="agenda-meta-value">{{ activeEvent.time }}</span>
              </div>
            </div>

            <div class="agenda-modal-meta-item">
              <img src="@/assets/icons-agenda-berita/agenda-lokasi.svg" class="modal-icon" />
              <div class="agenda-modal-meta-text">
                <span class="agenda-meta-label">Tempat</span>
                <span class="agenda-meta-value">{{ activeEvent.location }}</span>
              </div>
            </div>
          </div>

          <div 
            class="agenda-modal-extra"
            v-if="activeEvent.requirements && activeEvent.requirements.length"
          >
            <div class="agenda-modal-extra-header">
              Persyaratan
            </div>

            <ul class="agenda-modal-requirements">
              <li 
                v-for="(req, index) in activeEvent.requirements" 
                :key="index"
                class="agenda-modal-requirement-item"
              >
                {{ req }}
              </li>
            </ul>
          </div>

          <button class="modal-close-btn" @click="activeEvent = null">Tutup</button>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         BERITA TERBARU - DIAMBIL DARI HALAMAN BERITA
    =============================================================== -->
    <section id="berita-terbaru" class="main-section2">
      <div class="main-container">
        <h2 class="section-title">Berita Terbaru</h2>
        <p class="section-subtitle">Dapatkan berita terbaru dan informasi penting seputar kelurahan</p>

        <!-- BERITA GRID - 3 KOLOM -->
        <div v-if="latestBerita.length > 0" class="berita-grid">
          <div 
            v-for="berita in latestBerita" 
            :key="berita.id" 
            class="berita-card"
            @click="openBerita(berita)"
          >
            <div class="berita-card-image">
              <img :src="berita.image" :alt="berita.title" />
            </div>

            <div class="berita-card-content">
              <h3 class="berita-card-title">{{ berita.title }}</h3>
              <p class="berita-card-excerpt">{{ truncateText(berita.excerpt, 120) }}</p>
              
              <div class="berita-card-footer">
                <span class="berita-card-date">
                  <img src="@/assets/icons-beranda/kalender.svg" alt="Tanggal" class="meta-icon" />
                  {{ formatDate(berita.date) }}
                </span>
                <span class="berita-card-link">
                  Lihat Detail
                  <img src="@/assets/icons-beranda/panah-kanan.svg" alt="Detail" class="arrow-icon" />
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- TAMPILAN JIKA TIDAK ADA BERITA -->
        <div v-else class="no-berita">
          <div class="no-berita-icon">
            <img src="@/assets/icons-agenda-berita/no-berita.svg" alt="No Berita" />
          </div>
          <h3 class="no-berita-title">Tidak ada berita terbaru saat ini</h3>
          <p class="no-berita-description">
            Silakan periksa kembali halaman ini secara berkala untuk pembaruan.
          </p>
        </div>

        <div class="berita-more-wrapper">
          <p class="main-more-text">Butuh berita lebih lengkap dari kelurahan?</p>
          
          <router-link
            to="/agenda-berita#berita"
            class="main-btn-more"
          >
            <img src="@/assets/icons-beranda/lihat-berita.svg" class="btn-icon svg-icon" />
            Lihat Berita Lainnya
          </router-link>

        </div>
      </div>

      <!-- MODAL BERITA -->
      <div v-if="activeBerita" class="berita-modal" @click.self="activeBerita = null">
        <div class="berita-modal-content">
          <h2 class="berita-modal-title">{{ activeBerita.title }}</h2>
          
          <div v-if="activeBerita.image" class="berita-modal-image">
            <img :src="activeBerita.image" :alt="activeBerita.title" />
          </div>
          
          <p class="berita-modal-desc">{{ activeBerita.excerpt }}</p>
          
          <div class="berita-modal-meta">
            <div class="berita-modal-meta-item">
              <img src="@/assets/icons-agenda-berita/agenda-kalender.svg" alt="Tanggal" class="modal-icon" />
              <span class="berita-meta-label">Tanggal :</span>
              <span class="berita-meta-value">{{ formatDate(activeBerita.date) }}</span>
            </div>
          </div>
          
          <button class="modal-close-btn" @click="activeBerita = null">Tutup</button>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         MENGENAL KELURAHAN
    =============================================================== -->
    <section id="mengenal-kelurahan" class="main-section">
      <div class="main-container">
        <h2 class="section-title">Mengenal Kelurahan</h2>
        <p class="section-subtitle">Informasi ringkas mengenai kelurahan dan berbagai aspek pendukungnya</p>

        <div class="info-card">
          <div class="info-image-box">
            <img src="@/assets/icons-profil-kelurahan/foto-kelurahan-1.jpg" alt="Kantor Kelurahan" class="info-image" />
          </div>

          <div class="info-desc-box">
            <h3 class="info-desc-title">Kelurahan Kebagusan</h3>

            <p class="info-desc-text">
              Kelurahan Kebagusan didirikan pada 15 Maret 1985 dengan luas wilayah sekitar
              4,2 km². Kantor kelurahan beberapa kali berpindah lokasi sebelum akhirnya
              menetap secara permanen di Jalan Kebagusan Raya. Nama "Kebagusan" berasal dari
              kata <em>bagus</em> yang menggambarkan keindahan alam wilayah tersebut.
            </p>

            <p class="info-desc-text">
              Kelurahan Kebagusan memiliki visi menjadi wilayah yang maju, sejahtera, dan
              berkeadilan, yang diwujudkan melalui peningkatan kualitas sumber daya manusia,
              pembangunan infrastruktur berkelanjutan, pemberdayaan UMKM, tata kelola
              pemerintahan yang baik, layanan kesehatan, serta pelestarian nilai budaya dan
              keagamaan.
            </p>
          </div>
        </div>

        <div class="info-btn-wrapper">
          <p class="main-more-text">Ingin mengetahui informasi lengkap mengenai kelurahan?</p>

          <router-link
            to="/profil-kelurahan"
            class="main-btn-more footer-title-link"
            active-class="active"
          >
            <img src="@/assets/icons-beranda/lihat-profil.svg" class="btn-icon svg-icon" />
            Pelajari Lebih Lanjut
          </router-link>

        </div>
      </div>
    </section>

    <!-- ==============================================================
         PERTANYAAN UMUM
    =============================================================== -->
    <section id="pertanyaan-umum" class="main-section2">
      <div class="main-container">
        <h2 class="section-title">Pertanyaan Umum</h2>
        <p class="section-subtitle">Temukan jawaban cepat untuk pertanyaan umum seputar layanan kelurahan</p>
        
        <div class="faq-wrapper">
          <div 
            v-for="(faq, index) in faqList" 
            :key="index"
            class="faq-box"
            :class="{ 'faq-active': activeFaq === index }"
          >
            <button class="faq-question-btn" @click="toggleFaq(index)">
              <span>{{ faq.question }}</span>
              <span class="faq-toggle-icon">{{ activeFaq === index ? '−' : '+' }}</span>
            </button>
            <div v-show="activeFaq === index" class="faq-answer-text">{{ faq.answer }}</div>
          </div>
        </div>

        <div class="faq-more-wrapper">
          <p class="main-more-text">Tidak menemukan jawaban yang Anda cari?</p>

          <router-link
            to="/kontak-alamat"
            class="main-btn-more footer-title-link"
            active-class="active"
          >
            <img src="@/assets/icons-beranda/lihat-nanya.svg" class="btn-icon svg-icon" />
            Ajukan Pertanyaan
          </router-link>

        </div>
      </div>
    </section>

  </div>
</template>

<script>
export default {
  name: 'HomePage',
  data() {
    return {
      searchQuery: '',
      activeFaq: null,
      activeBerita: null,
      activeEvent: null,
      activeLayanan: null,
      scrollPosition: 0,
      
      // Data FAQ
      faqList: [
        {
          question: 'Apa saja layanan administrasi yang tersedia di kelurahan?',
          answer: 'Kelurahan menyediakan berbagai layanan administrasi seperti surat pengantar, surat keterangan domisili, surat keterangan usaha, legalisir dokumen, serta pelayanan data kependudukan lainnya.'
        },
        {
          question: 'Apakah pengurusan surat bisa diwakilkan oleh anggota keluarga?',
          answer: 'Bisa. Pengurusan surat dapat diwakilkan dengan membawa surat kuasa bermaterai serta fotokopi KTP pemohon dan yang mewakili.'
        },
        {
          question: 'Kapan jam operasional pelayanan di kantor kelurahan?',
          answer: 'Pelayanan kelurahan buka Senin–Jumat, pukul 08.00–16.00 WIB (Senin–Kamis) dan 08.00–16.30 WIB (Jumat), serta tutup pada hari libur.'
        },
        {
          question: 'Apakah kelurahan melayani pengaduan atau aspirasi warga?',
          answer: 'Ya. Kelurahan menerima pengaduan, saran, dan aspirasi warga secara langsung di kantor kelurahan maupun melalui kanal pengaduan yang tersedia.'
        },
        {
          question: 'Bagaimana cara mengetahui informasi kegiatan atau pengumuman kelurahan terbaru?',
          answer: 'Informasi kegiatan dan pengumuman kelurahan dapat dilihat melalui website resmi kelurahan, papan pengumuman, atau media sosial resmi kelurahan.'
        }
      ]
    }
  },

  computed: {
    // Ambil 3 berita terbaru
    latestBerita() {
      const beritaData = this.loadBeritaFromStorage();
      return [...beritaData]
        .map(berita => ({
          ...berita,
          formattedDate: this.formatDate(berita.date)
        }))
        .sort((a, b) => b.date - a.date)
        .slice(0, 3);
    },

    // Ambil 3 agenda terdekat
    upcomingEvents() {
      const eventsData = this.loadEventsFromStorage();
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      
      const allEvents = [];
      
      // Loop melalui semua bulan dalam eventsData
      Object.keys(eventsData).forEach(monthKey => {
        const data = eventsData[monthKey];
        if (data && data.events) {
          Object.keys(data.events).forEach(day => {
            data.events[day].forEach(event => {
              const startDate = new Date(event.startDate);
              startDate.setHours(0, 0, 0, 0);
              const endDate = new Date(event.endDate);
              endDate.setHours(0, 0, 0, 0);
              
              let color = 'green'; // default: akan datang
              
              if (today > endDate) {
                color = 'red'; // sudah berlalu
              } else if (today >= startDate && today <= endDate) {
                color = 'orange'; // sedang berlangsung
              }
              
              // Hanya ambil event yang akan datang atau sedang berlangsung
              if (color === 'green' || color === 'orange') {
                const duration = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
                
                allEvents.push({
                  ...event,
                  day: parseInt(day),
                  color: color,
                  duration: duration
                });
              }
            });
          });
        }
      });
      
      // Urutkan berdasarkan tanggal mulai (terdekat dulu) dan ambil 3 teratas
      return allEvents
        .sort((a, b) => new Date(a.startDate) - new Date(b.startDate))
        .slice(0, 3);
    },

    // Ambil 3 layanan dengan count tertinggi - SAMA PERSIS DENGAN LAYANAN PUBLIK
    topLayanan() {
      const layananData = this.loadLayananFromStorage();
      const sorted = [...layananData]
        .sort((a, b) => b.clickCount - a.clickCount)
        .slice(0, 3);
      
      return sorted.map((layanan, index) => ({
        ...layanan,
        ranking: index + 1
      }));
    }
  },

  watch: {
    /* SCROLL LOCK UNTUK MODAL */
    activeLayanan(newVal) {
      if (newVal) {
        this.scrollPosition = window.pageYOffset;
        document.body.style.overflow = 'hidden';
        document.body.style.position = 'fixed';
        document.body.style.top = `-${this.scrollPosition}px`;
        document.body.style.width = '100%';
      } else {
        document.body.style.overflow = '';
        document.body.style.position = '';
        document.body.style.top = '';
        document.body.style.width = '';
        window.scrollTo(0, this.scrollPosition);
      }
    }
  },

  mounted() {
    document.addEventListener('keydown', this.handleKeydown);
  },

  beforeDestroy() {
    document.removeEventListener('keydown', this.handleKeydown);
    document.body.style.overflow = '';
    document.body.style.position = '';
    document.body.style.top = '';
    document.body.style.width = '';
  },

  methods: {
    // ============================================
    // DATA LOADING METHODS
    // ============================================
    loadBeritaFromStorage() {
      // Simulasi data berita dari halaman berita
      return [
        {
          id: 1,
          title: 'Kegiatan Gotong Royong Membersihkan Lingkungan RT 05',
          date: new Date(Date.UTC(2026, 0, 5)),
          excerpt: 'Warga RT 05 melaksanakan kegiatan gotong royong membersihkan lingkungan sekitar dengan penuh antusias. Kegiatan ini diikuti oleh seluruh warga mulai dari anak-anak hingga orang dewasa.',
          image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop',
          content: 'Warga RT 05 menunjukkan semangat gotong royong yang tinggi dalam membersihkan lingkungan sekitar.'
        },
        {
          id: 2,
          title: 'Peluncuran Program Kelurahan Sehat 2026',
          date: new Date(Date.UTC(2026, 0, 3)),
          excerpt: 'Kelurahan Kebagusan resmi meluncurkan program kelurahan sehat untuk meningkatkan kesejahteraan masyarakat dengan fokus pada kesehatan lingkungan.',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop',
          content: 'Program Kelurahan Sehat 2026 resmi diluncurkan dengan fokus pada peningkatan kesehatan lingkungan.'
        },
        {
          id: 3,
          title: 'Pelatihan UMKM untuk Warga Kelurahan 2026',
          date: new Date(Date.UTC(2026, 0, 1)),
          excerpt: 'Dinas terkait mengadakan pelatihan UMKM untuk memberdayakan ekonomi warga kelurahan dengan materi manajemen keuangan dan pemasaran digital.',
          image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop',
          content: 'Pelatihan UMKM ini diikuti oleh 50 warga yang memiliki usaha kecil.'
        }
      ];
    },

    loadEventsFromStorage() {
      // Simulasi data events dari halaman agenda
      const generateMonthData = (year, month, events = {}) => {
        const date = new Date(year, month - 1, 1);
        return {
          startDay: date.getDay(),
          totalDays: new Date(year, month, 0).getDate(),
          events: events
        };
      };

      return {
        '2026-01': generateMonthData(2026, 1, {
          8: [{
            id: 8,
            title: 'Workshop Kewirausahaan',
            description: 'Pelatihan kewirausahaan untuk pemuda dengan materi pembuatan business plan dan strategi pemasaran digital.',
            startDate: '2026-01-08',
            endDate: '2026-01-10',
            time: '09.00 - 16.00',
            location: 'Gedung Serbaguna Kelurahan',
            requirements: ['Minimal SMA', 'Membawa laptop', 'Ide bisnis']
          }],
          9: [{
            id: 9,
            title: 'Bazaar UMKM Kelurahan',
            description: 'Pameran dan penjualan produk UMKM warga kelurahan selama 4 hari dengan berbagai produk lokal.',
            startDate: '2026-01-09',
            endDate: '2026-01-12',
            time: '10.00 - 20.00',
            location: 'Halaman Kantor Kelurahan',
            requirements: ['Pendaftaran sebelumnya', 'Stand disediakan']
          }],
          10: [{
            id: 10,
            title: 'Donor Darah',
            description: 'Aksi donor darah bekerja sama dengan PMI setempat untuk membantu sesama yang membutuhkan.',
            startDate: '2026-01-10',
            endDate: '2026-01-10',
            time: '08.00 - 14.00',
            location: 'Balai Warga Kelurahan Kebagusan',
            requirements: ['Sehat jasmani', 'Makan sebelum donor', 'Bawa KTP']
          }],
          12: [{
            id: 12,
            title: 'Festival Kuliner',
            description: 'Festival makanan tradisional dari berbagai daerah.',
            startDate: '2026-01-12',
            endDate: '2026-01-14',
            time: '12.00 - 22.00',
            location: 'Food Court Kelurahan',
            requirements: ['Sertifikat higienis', 'Pendaftaran booth']
          }],
          15: [{
            id: 13,
            title: 'Pelatihan Pertanian Urban',
            description: 'Pelatihan menanam sayur di lahan terbatas untuk warga perkotaan.',
            startDate: '2026-01-15',
            endDate: '2026-01-17',
            time: '08.00 - 12.00',
            location: 'Kebun Percobaan Kelurahan',
            requirements: ['Bibit disediakan', 'Membawa pot jika ada']
          }]
        })
      };
    },

    loadLayananFromStorage() {
      // Simulasi data layanan dari halaman layanan publik
      // Data lengkap sama dengan halaman layanan publik
      return [
        { 
          id: 2, 
          title: 'KARTU KELUARGA', 
          description: 'Pelayanan penerbitan Kartu Keluarga (KK) untuk keluarga baru, perubahan data keluarga, atau penggantian karena hilang/rusak. Layanan ini dapat dilakukan secara online maupun offline di kantor kelurahan.', 
          jenis: ['offline', 'online'], 
          hariMin: 2,
          hariMax: 3,
          color: 'hijau',
          clickCount: 250,
          persyaratan: [
            'Surat pengantar dari RT/RW yang diketahui lurah',
            'Fotokopi KTP seluruh anggota keluarga (usia 17 tahun ke atas)',
            'Surat nikah/akta perkawinan yang sah',
            'Akta kelahiran anak'
          ],
          formulir: [
            { nama: 'Formulir Permohonan Kartu Keluarga (F-1.01)', ukuran: '180 KB', url: '/formulir/permohonan-kk.pdf' }
          ],
          prosedurOffline: [
            'Datang ke kantor kelurahan dengan dokumen asli dan fotokopi',
            'Ambil nomor antrian di loket layanan KK',
            'Serahkan dokumen untuk verifikasi kelengkapan',
            'Mengisi formulir permohonan KK yang disediakan',
            'Verifikasi data oleh petugas kelurahan',
            'Tunggu proses penerbitan oleh Dinas Kependudukan',
            'Ambil KK yang sudah jadi di loket pengambilan'
          ],
          prosedurOnline: [
            'Akses portal https://layanan.kelurahankebagusan.go.id/kk',
            'Registrasi akun atau login jika sudah memiliki akun',
            'Pilih layanan penerbitan Kartu Keluarga',
            'Upload scan dokumen persyaratan',
            'Isi formulir data keluarga secara digital',
            'Submit permohonan dan dapatkan kode referensi',
            'Pantau status permohonan melalui dashboard akun'
          ]
        },
        { 
          id: 3, 
          title: 'KTP ELEKTRONIK (KTP-EL)', 
          description: 'Pelayanan perekaman KTP-el baru untuk penduduk yang telah berusia 17 tahun atau belum memiliki KTP-el. Perekaman dilakukan di kantor kelurahan dengan sistem biometrik.', 
          jenis: ['offline', 'online'], 
          hariMin: 3,
          hariMax: 3,
          color: 'hijauGelap',
          clickCount: 210,
          persyaratan: [
            'Fotokopi Kartu Keluarga yang masih berlaku',
            'Surat pengantar dari kelurahan dengan nomor register',
            'Fotokopi akta kelahiran yang dilegalisir',
            'Pas foto 4x6 latar merah (2 lembar)'
          ],
          formulir: [],
          prosedurOffline: [
            'Datang langsung ke kantor kelurahan',
            'Bawa semua dokumen persyaratan asli',
            'Ambil nomor antrian untuk pendaftaran',
            'Mengisi formulir permohonan KTP-el',
            'Verifikasi dokumen oleh petugas',
            'Perekaman biometrik di lokasi yang disediakan',
            'Tunggu proses pencetakan KTP-el'
          ],
          prosedurOnline: [
            'Daftar melalui aplikasi KTP-el Dukcapil atau website resmi',
            'Isi data diri secara online',
            'Dapatkan kode booking untuk perekaman biometrik',
            'Datang ke lokasi perekaman sesuai jadwal yang ditentukan',
            'Lakukan perekaman biometrik (sidik jari, iris, foto)',
            'Tunggu proses pencetakan dan pemasangan chip',
            'Pantau status KTP-el melalui aplikasi/website'
          ]
        },
        { 
          id: 11, 
          title: 'SURAT KETERANGAN DOMISILI', 
          description: 'Pelayanan penerbitan surat keterangan domisili bagi penduduk yang berdomisili sementara atau tetap di wilayah kelurahan untuk berbagai keperluan administrasi.', 
          jenis: ['offline'], 
          hariMin: 1,
          hariMax: 1,
          color: 'biruLaut',
          clickCount: 195,
          persyaratan: [
            'Surat pengantar dari RT/RW setempat',
            'Fotokopi KTP pemohon',
            'Fotokopi Kartu Keluarga',
            'Surat pernyataan domisili bermaterai'
          ],
          formulir: [],
          prosedurOffline: [
            'Datang ke kelurahan dengan membawa dokumen persyaratan',
            'Ambil nomor antrian layanan',
            'Menyerahkan dokumen ke petugas',
            'Verifikasi data oleh petugas',
            'Penerbitan surat keterangan domisili'
          ]
        }
      ];
    },

    // ============================================
    // UTILITY METHODS - SAMA DENGAN LAYANAN PUBLIK
    // ============================================
    getColor(colorName) {
      const colors = {
        merah: '#D80000',
        hijau: '#008426',
        hijauGelap: '#006F8A',
        ungu: '#640594',
        coklat: '#A05E01',
        merahMuda: '#970077',
        oranye: '#DA7F00',
        biruTua: '#3000CD',
        biruLaut: '#0077B6',
        emas: '#FFD700',
        abuAbu: '#6C757D',
        unguMuda: '#9D4EDD',
        hijauMuda: '#4CAF50',
        hitam: '#212529'
      };
      return colors[colorName] || '#007bff';
    },

    formatJenisLayanan(jenis) {
      const sorted = [...jenis].sort((a, b) => {
        if (a === 'offline') return -1;
        if (b === 'offline') return 1;
        return 0;
      });
      return sorted.map(j => j.charAt(0).toUpperCase() + j.slice(1)).join(' & ');
    },

    formatDurasi(hariMin, hariMax) {
      if (hariMin === hariMax) {
        return `${hariMin} Hari`;
      } else {
        return `${hariMin}-${hariMax} Hari`;
      }
    },

    truncateText(text, maxLength) {
      if (!text) return '';
      if (text.length <= maxLength) return text;
      return text.substring(0, maxLength) + '...';
    },

    // ============================================
    // FORMAT METHODS
    // ============================================
    formatDate(date) {
      if (!(date instanceof Date)) {
        date = new Date(date);
      }
      
      const options = { 
        day: 'numeric', 
        month: 'short', 
        year: 'numeric' 
      };
      return date.toLocaleDateString('id-ID', options);
    },

    getStatusText(color) {
      const statusMap = {
        'red': 'Sudah Berlalu',
        'orange': 'Sedang Berlangsung',
        'green': 'Akan Datang'
      };
      return statusMap[color] || '';
    },

    formatEventDate(startDateStr, endDateStr) {
      const startDate = new Date(startDateStr);
      const endDate = new Date(endDateStr);
      
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      
      const startDay = startDate.getDate();
      const endDay = endDate.getDate();
      const startMonth = monthNames[startDate.getMonth()];
      const endMonth = monthNames[endDate.getMonth()];
      const year = startDate.getFullYear();
      
      let dateString = '';
      
      if (startDate.toDateString() === endDate.toDateString()) {
        dateString = `${startDay} ${startMonth} ${year}`;
      } else if (startMonth === endMonth) {
        dateString = `${startDay}-${endDay} ${startMonth} ${year}`;
      } else {
        dateString = `${startDay} ${startMonth} - ${endDay} ${endMonth} ${year}`;
      }
      
      return dateString;
    },

    // ============================================
    // MODAL METHODS
    // ============================================
    openBerita(berita) {
      this.activeBerita = berita;
    },

    openEvent(event) {
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);
      const duration = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      
      this.activeEvent = {
        ...event,
        day: event.day,
        duration: duration,
      };
    },

    openLayanan(layanan) {
      // Increment click count untuk statistik
      console.log('Layanan populer dibuka:', layanan.title, 'Klik ke:', layanan.clickCount + 1);
      
      // Buka modal layanan - SAMA PERSIS
      this.activeLayanan = { ...layanan };
    },

    closeLayananModal() {
      this.activeLayanan = null;
    },

    downloadFormulir(form) {
      console.log('Downloading:', form.nama, 'from:', form.url);
      alert(`Formulir "${form.nama}" akan diunduh.\n\nUkuran: ${form.ukuran}`);
      
      const link = document.createElement('a');
      link.href = form.url;
      link.download = form.nama.replace(/\s+/g, '_') + '.pdf';
      link.target = '_blank';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    },

    // ============================================
    // NAVIGATION METHODS
    // ============================================
    goToLayananPage() {
      this.$router.push('/layanan-publik');
    },

    goToAgendaPage() {
      this.$router.push('/berita-agenda');
    },

    goToBeritaPage() {
      this.$router.push('/berita-agenda');
    },

    goToProfilePage() {
      this.$router.push('/profil-kelurahan');
    },

    goToContactPage() {
      this.$router.push('/kontak');
    },

    // ============================================
    // UI METHODS
    // ============================================
    toggleFaq(index) {
      this.activeFaq = this.activeFaq === index ? null : index;
    },

    handleSearch() {
      if (!this.searchQuery.trim()) return;
      console.log('Search:', this.searchQuery);
      // Implementasi pencarian
    },

    clearSearch() {
      this.searchQuery = '';
    },

    // ============================================
    // KEYBOARD HANDLING
    // ============================================
    handleKeydown(event) {
      if (event.key === 'Escape' && this.activeLayanan) {
        this.closeLayananModal();
      }
    }
  }
}
</script>

<style scoped>
/* ==============================================================
   GLOBAL SECTION (css)
=============================================================== */
.homepage-wrapper * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.homepage-wrapper {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  line-height: 1.6;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.main-section {
  padding-top: 40px;
  padding-bottom: 60px;
  background-color: #fafdffff;
}

.main-section2 {
  padding-top: 40px;
  padding-bottom: 60px;
  background-color: #f2f6fbff;
}

.section-title {
  font-size: 30px;
  color: #000000ff;
  margin: 0 0 5px 0;
  text-align: center;
  font-weight: bold;
}

.section-subtitle {
  font-size: 18px;
  color: #333;
  margin: 0 auto 25px;
  text-align: center;
  max-width: 800px;
  text-indent: 0;
}

/* Button Bawah */
.main-more-text {
  text-align: center;
  font-size: 18px;
  margin-bottom: 15px;
  color: #666;
}

.main-btn-more {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  padding: 6px 23px;
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  background-color: #043873;
  color: #ffffffff;
  border: 3px solid #043873;
  border-radius: 25px;
  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.svg-icon {
  width: 30px;
  height: 30px;
  filter: invert(100%);
}

.main-btn-more:hover {
  background-color: #ffffffff;
  color: #043873;
  border-color: #043873;
}

.main-btn-more:hover .svg-icon {
  filter: invert(14%) sepia(88%) saturate(1900%) hue-rotate(205deg);
}

/* ==============================================================
   HERO BANNER
=============================================================== */
.hero-section {
  position: relative;
  background: linear-gradient(rgba(4, 56, 115, 0.85), rgba(4, 56, 115, 0.9));
  color: white;
  padding: 100px 0;
  text-align: center;
  overflow: hidden;
}

.hero-section::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: url('@/assets/icons-profil-kelurahan/foto-kelurahan-1.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: -1;
}

.hero-main-title {
  font-size: 36px;
  font-weight: bold;
  margin-bottom: 15px;
  position: relative;
  z-index: 2;
}

.hero-sub-title {
  font-size: 28px;
  font-weight: bold;
  margin-bottom: 20px;
  color: #FFD700;
  position: relative;
  z-index: 2;
}

.hero-description {
  font-size: 18px;
  margin-bottom: 40px;
  opacity: 0.95;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
  position: relative;
  z-index: 2;
}

.hero-search-box {
  max-width: 700px;
  margin: 0 auto;
  background-color: rgba(255, 255, 255, 0.95);
  padding: 0px 20px;
  border-radius: 35px;
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.2);
  position: relative;
  z-index: 2;
}

.hero-search-input-wrapper {
  display: flex;
  align-items: center;
  gap: 4px;
}

.search-icon {
  width: 28px;
  height: 28px;
  opacity: 0.7;
}

.hero-search-input {
  flex: 1;
  border: none;
  outline: none;
  font-size: 16px;
  padding: 15px 10px;
  background: transparent;
  color: #333;
  font-weight: 500;
}

.hero-search-input::placeholder {
  color: #666;
  opacity: 0.8;
}

.clear-search-btn {
  background: none;
  border: none;
  cursor: pointer;
  padding: 5px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: transform 0.2s;
}

.clear-search-btn:hover {
  transform: scale(1.1);
}

.clear-icon {
  width: 22px;
  height: 22px;
  opacity: 0.6;
  transition: opacity 0.2s;
}

.clear-search-btn:hover .clear-icon {
  opacity: 0.9;
}

/* ==============================================================
   LAYANAN POPULER - SAMA PERSIS DENGAN LAYANAN PUBLIK
=============================================================== */
.layanan-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  margin-bottom: 30px;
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
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
}

/* Card Header dengan warna - SAMA PERSIS */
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
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: calc(1.6em * 2);
}

/* Card Body - SAMA PERSIS */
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

/* Meta Data - SAMA PERSIS */
.layanan-card-meta {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 15px;
  padding-bottom: 20px;
  border-bottom: 1px solid #e0e0e0;
}

.meta-item {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 16px;
  color: #333;
}

.meta-icon img {
  width: 22px;
  height: 22px;
  display: block;
  opacity: 0.8;
}

.meta-text {
  font-size: 16px;
}

/* Link Lihat Detail - SAMA PERSIS */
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

/* TIDAK ADA LAYANAN CONTAINER - SAMA PERSIS */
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

.layanan-btn-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 25px;
}

/* ==============================================================
   AGENDA TERDEKAT (css) - GRID 3 KOLOM
=============================================================== */
.agenda-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, max-content));
  gap: 30px;
  justify-content: center;
  margin: 0 auto;
}

.agenda-card {
  background: #ffffff;
  border-radius: 18px;
  padding: 22px 24px 30px;
  border: 2px solid #e0e0e0;
  border-left: 6px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.25s ease;
  min-height: 260px;
  display: flex;
  flex-direction: column;
  position: relative;
  width: 100%;
  max-width: 370px;
  margin: 0 auto;
}

.agenda-card.red {
  border-left-color: #dc3545 !important;
}

.agenda-card.orange {
  border-left-color: #fd7e14 !important;
}

.agenda-card.green {
  border-left-color: #28a745 !important;
}

.agenda-card:hover {
  border-color: #bdbdbd;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

.agenda-card-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  width: 100%;
}

.header-left {
  flex-shrink: 0;
  padding-top: 7.5px;
}

.status-indicator {
  width: 12px;
  height: 12px;
  border-radius: 50%;
  display: block;
  flex-shrink: 0;
}

.status-indicator.red {
  background: #dc3545;
  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.2);
}

.status-indicator.orange {
  background: #fd7e14;
  box-shadow: 0 0 0 3px rgba(253, 126, 20, 0.2);
}

.status-indicator.green {
  background: #28a745;
  box-shadow: 0 0 0 3px rgba(40, 167, 69, 0.2);
}

.header-center {
  flex: 1;
  min-width: 0;
  padding-right: 10px;
  overflow: hidden;
}

.agenda-card-title {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  margin: 0;
  padding: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  width: 100%;
  display: block;
  line-height: 1.4;
  max-width: 100%;
  word-wrap: normal;
}

.header-right {
  flex-shrink: 0;
  white-space: nowrap;
}

.status-badge {
  font-size: 12px;
  font-weight: 600;
  padding: 4px 10px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  display: inline-block;
  white-space: nowrap;
}

.status-badge.red {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
  border: 1px solid rgba(220, 53, 69, 0.3);
}

.status-badge.orange {
  background: rgba(253, 126, 20, 0.1);
  color: #fd7e14;
  border: 1px solid rgba(253, 126, 20, 0.3);
}

.status-badge.green {
  background: rgba(40, 167, 69, 0.1);
  color: #28a745;
  border: 1px solid rgba(40, 167, 69, 0.3);
}

.agenda-card-desc {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
  overflow: hidden;
  text-overflow: ellipsis;
  margin-bottom: 12px;
  flex-grow: 1;
}

.agenda-card-meta {
  display: flex;
  flex-direction: column;
  gap: 10px;
  font-size: 16px;
  color: #333;
  margin-bottom: 15px;
  margin-top: auto;
}

.agenda-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.location-text {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 16px;
  color: #333;
  max-width: 250px;
}

.detail-link {
  position: absolute;
  right: 24px;
  bottom: 12px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #0B1DE6;
  cursor: pointer;
  white-space: nowrap;
  transition: transform 0.2s;
}

.detail-link:hover {
  transform: translateX(4px);
}

/* TIDAK ADA AGENDA */
.no-agenda {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  padding: 40px 20px;
  text-align: center;
  background: #ffffff;
  border-radius: 15px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.no-agenda-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 10px;
  opacity: 0.5;
}

.no-agenda-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.no-agenda-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.no-agenda-description {
  font-size: 16px;
  color: #333;
  max-width: 400px;
  line-height: 1.6;
  margin: 0 auto;
}

.agenda-more-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 25px;
}

/* ==============================================================
   BERITA TERBARU (css) - GRID 3 KOLOM
=============================================================== */
.berita-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, max-content));
  justify-content: center;
  gap: 30px;
  margin-bottom: 30px;
}

.berita-card {
  background-color: #ffffff;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
  width: 100%;
  max-width: 370px;
}

.berita-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
}

.berita-card-image {
  height: 200px;
  background-color: #ffffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.berita-card-image img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.berita-card:hover .berita-card-image img {
  transform: scale(1.05);
}

.berita-card-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.berita-card-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.berita-card-excerpt {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  flex: 1;
}

.berita-card-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.berita-card-date {
  font-size: 14px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 5px;
}

.berita-card-link {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  color: #0B1DE6;
  text-decoration: none;
  transition: transform 0.2s;
}

.berita-card-link:hover {
  transform: translateX(4px);
}

.meta-icon {
  width: 22px;
  height: 22px;
  margin-right: 1px;
  vertical-align: middle;
  opacity: 0.8;
}

.arrow-icon {
  width: 18px;
  height: 18px;
  transition: transform 0.2s;
}

.berita-card-link:hover .arrow-icon {
  transform: translateX(3px);
}

/* TIDAK ADA BERITA */
.no-berita {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  min-height: 300px;
  padding: 40px 20px;
  text-align: center;
  background: #ffffff;
  border-radius: 15px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.no-berita-icon {
  width: 80px;
  height: 80px;
  margin-bottom: 10px;
  opacity: 0.5;
}

.no-berita-icon img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.no-berita-title {
  font-size: 20px;
  font-weight: 600;
  color: #333;
  margin-bottom: 10px;
}

.no-berita-description {
  font-size: 16px;
  color: #333;
  max-width: 400px;
  line-height: 1.6;
  margin: 0 auto;
}

.berita-more-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  margin-top: 25px;
}

/* ==============================================================
   SAMBUTAN LURAH
=============================================================== */
.sambutan-section {
  padding: 60px 0;
  background-color: #fafdffff;
}

.sambutan-wrapper {
  background: #ffffff;
  padding: 40px;
  border-radius: 10px;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
  border: 2px solid #e0e0e0;
  display: grid;
  grid-template-columns: 260px 1fr;
  gap: 30px;
  align-items: start;
}

.sambutan-title {
  grid-column: 1 / -1;
  text-align: center;
  margin-bottom: 0px;
  margin-top: 0px;
}

.sambutan-profile {
  text-align: center;
}

.profile-photo {
  width: 220px;
  height: 280px;
  border-radius: 5px;
  margin: 0 auto 15px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0,0,0,0.15);
}

.profile-photo-img {
  width: 100%;
  height: 100%;
  object-fit: cover; 
  display: block;
}

.profile-name {
  margin: 10px 0 0;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  color: #000000ff;
  line-height: 1.4;
}

.profile-name .profile-title {
  display: block;
  margin-top: 4px;
  font-size: 16px;
  font-weight: 400;
  color: #333; 
}

.sambutan-content p {
  font-size: 16px;
  margin-bottom: 15px;
  line-height: 1.8;
  text-align: justify;
  color: #333;
  margin-right: 22px;
}

/* ==============================================================
   MENGENAL KELURAHAN
=============================================================== */
.info-card {
  display: grid;
  grid-template-columns: 1.3fr 1fr;
  height: 480px;
  background-color: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 25px;
}

.info-image-box {
  position: relative;
  overflow: hidden;
}

.info-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.5s ease;
}

.info-card:hover .info-image {
  transform: scale(1.08);
}

.info-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.info-desc-box {
  padding: 35px;
  display: flex;
  flex-direction: column;
  justify-content: center;
}

.info-desc-title {
  font-size: 18px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 10px;
}

.info-desc-text {
  font-size: 16px;
  line-height: 1.8;
  color: #333;
  margin-bottom: 10px;
  text-align: justify;
  text-indent: 50px;
}

.info-btn-wrapper {
  text-align: center;
}

/* ==============================================================
   PERTANYAAN UMUM
=============================================================== */
.faq-wrapper {
  max-width: 900px;
  margin: 0 auto 25px;
}

.faq-box {
  background-color: white;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  margin-bottom: 15px;
  overflow: hidden;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.faq-question-btn {
  width: 100%;
  background-color: white;
  border: none;
  padding: 20px;
  text-align: left;
  font-size: 16px;
  color: #000000ff;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background-color 0.3s;
}

.faq-question-btn:hover {
  background-color: #f8f9fa;
}

.faq-toggle-icon {
  font-size: 24px;
  color: #000000ff;
  transition: transform 0.3s;
}

.faq-active .faq-toggle-icon {
  transform: rotate(0deg);
}

.faq-answer-text {
  padding: 0 20px 20px;
  font-size: 16px;
  line-height: 1.8;
  color: #333;
}

.faq-more-wrapper {
  text-align: center;
}

/* ==============================================================
   MODAL LAYANAN - SAMA PERSIS DENGAN LAYANAN PUBLIK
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

/* HEADER MODAL - SAMA PERSIS */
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
  padding: 0 40px;
}

/* TOMBOL TUTUP MODAL (X) - SAMA PERSIS */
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
  filter: brightness(0) invert(1);
}

/* BODY MODAL - SAMA PERSIS */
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

/* SECTION STYLING - SAMA PERSIS */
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

/* DESKRIPSI - SAMA PERSIS */
.modal-desc {
  font-size: 16px;
  line-height: 1.6;
  color: #333;
  margin: 0;
  text-align: justify;
  padding-left: 42px;
  padding-right: 10px;
  margin-top: -5px;
  margin-bottom: 15px;
}

/* PERSYARATAN LIST - SAMA PERSIS */
.persyaratan-list {
  margin: 0;
  padding-left: 42px;
  padding-right: 10px;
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

/* FORMULIR WRAPPER - SAMA PERSIS */
.formulir-wrapper {
  display: flex;
  flex-direction: column;
  gap: 15px;
  padding-left: 42px;
  padding-right: 10px;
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

/* NO FORMULIR MESSAGE - SAMA PERSIS */
.no-formulir-message {
  padding: 20px;
  background-color: #f8f9fa;
  border-radius: 8px;
  border: 1px dashed #dee2e6;
  text-align: center;
  margin-left: 42px;
  margin-right: 10px;
}

.no-formulir-message p {
  font-size: 16px;
  color: #333;
  margin: 0;
  line-height: 1.6;
}

/* SISTEM MEKANISME - SAMA PERSIS */
.mekanisme-wrapper {
  margin-bottom: 20px;
  padding: 20px;
  border-radius: 8px;
  margin-left: 42px;
  margin-right: 10px;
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
  justify-content: center;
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
  background-color: transparent;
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

/* PROSEDUR LIST - SAMA PERSIS */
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

/* DURASI SECTION - SAMA PERSIS */
.durasi-section {
  border: none !important;
  padding-bottom: 0;
}

.durasi-content {
  background: #fefcf3ff;
  border: 2px solid #FF813C;
  border-radius: 8px;
  padding: 20px 24px;
  margin-left: 42px;
  margin-right: 10px;
  margin-top: 0px;
  margin-bottom: 20px;
} 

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
  background-color: transparent;
  border-radius: 50%;
  border: none;
  flex-shrink: 0;
}

.durasi-icon {
  width: 32px;
  height: 32px;
  display: block;
}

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

/* TOMBOL TUTUP - SAMA PERSIS */
.modal-close-btn {
  margin-top: 20px;
  padding: 10px 22px;
  background: #043873;
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  width: 100%;
  transition: background 0.3s;
}

.modal-close-btn:hover {
  background: #ffffff;
  border: 3px solid #043873;
  color: #043873;
}

/* ==============================================================
   MODAL AGENDA & BERITA
=============================================================== */
.berita-modal,
.agenda-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
  padding: 20px;
}

.agenda-modal-content {
  background: #ffffff;
  border-radius: 10px;
  padding: 40px 50px;
  width: 100%;
  max-width: 600px;
  max-height: 75vh;
  overflow-y: auto;
  animation: zoomIn 0.25s ease;
  scrollbar-width: thin;
  scrollbar-color: #c9d3e0 #f4f6f9;
}

.berita-modal-content {
  background: #ffffff;
  border-radius: 10px;
  border: 2px solid #e0e0e0;
  padding: 50px;
  width: 90%;
  max-width: 550px;
  max-height: 75vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  animation: zoomIn 0.25s ease;
}

.berita-modal-content::-webkit-scrollbar,
.agenda-modal-content::-webkit-scrollbar {
  width: 8px;
}

.berita-modal-content::-webkit-scrollbar-track,
.agenda-modal-content::-webkit-scrollbar-track {
  background: #f4f6f9;
  border-radius: 10px;
  margin: 4px 0;
}

.berita-modal-content::-webkit-scrollbar-thumb,
.agenda-modal-content::-webkit-scrollbar-thumb {
  background: #c9d3e0;
  border-radius: 10px;
  border: 2px solid #f4f6f9;
}

.berita-modal-content::-webkit-scrollbar-thumb:hover,
.agenda-modal-content::-webkit-scrollbar-thumb:hover {
  background: #a8b4c5;
}

.berita-modal-title,
.agenda-modal-title {
  font-size: 30px;
  font-weight: 600;
  color: #000000;
  text-align: center;
  margin: 5px 0 15px 0;
  padding-top: 15px;
  width: 100%;
}

.berita-modal-title {
  font-size: 30px;
  font-weight: 600;
  color: #000000ff;
  text-align: center;
  margin-bottom: 15px;
}

.berita-modal-desc,
.agenda-modal-desc {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  text-align: justify;
  margin: 0;
  text-justify: inter-word;
}

.agenda-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

.modal-status-indicator {
  position: absolute;
  top: 0;
  right: 0;
  font-size: 12px;
  font-weight: 600;
  padding: 6px 12px;
  border-radius: 20px;
  text-transform: uppercase;
  letter-spacing: 0.5px;
}

.modal-status-indicator.red {
  background: rgba(220, 53, 69, 0.1);
  color: #dc3545;
  border: 1px solid rgba(220, 53, 69, 0.3);
}

.modal-status-indicator.orange {
  background: rgba(253, 126, 20, 0.1);
  color: #fd7e14;
  border: 1px solid rgba(253, 126, 20, 0.3);
}

.modal-status-indicator.green {
  background: rgba(40, 167, 69, 0.1);
  color: #28a745;
  border: 1px solid rgba(40, 167, 69, 0.3);
}

.agenda-modal-desc-wrapper {
  margin-bottom: 18px;
}

.agenda-modal-desc-label {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.agenda-modal-meta {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 20px;
}

.agenda-modal-meta-item {
  display: flex;
  align-items: flex-start;
  gap: 12px;
}

.modal-icon {
  width: 22px;
  height: 22px;
  margin-top: 2px;
  opacity: 0.8;
}

.agenda-modal-meta-text {
  display: flex;
  flex-direction: column;
}

.agenda-meta-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.agenda-meta-value {
  font-size: 16px;
  color: #333;
  text-align: justify;
  text-justify: inter-word;
}

.agenda-modal-extra {
  margin-top: 5px;
  margin-bottom: 5px;
  padding: 14px 16px;
  background: #f4f6f9;
  border-radius: 10px;
  border: 2px dashed #cbd5e1;
}

.agenda-modal-extra-header {
  font-size: 16px;
  font-weight: 600;
  color: #000000;
  margin-bottom: 10px;
}

.agenda-modal-requirements {
  padding-left: 30px;
  margin: 0;
}

.agenda-modal-requirement-item {
  font-size: 16px;
  color: #333;
  margin-bottom: 6px;
  line-height: 1.5;
}

.berita-modal-image {
  width: 100%;
  text-align: center;
  margin-bottom: 15px;
}

.berita-modal-image img {
  max-width: 100%;
  border-radius: 8px;
  object-fit: cover;
  max-height: 300px;
}

.berita-modal-meta {
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin-bottom: 0px;
}

.berita-modal-meta-item {
  display: flex;
  align-items: flex-start;
  gap: 5px;
}

.berita-meta-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
}

.berita-meta-value {
  font-size: 16px;
  color: #333;
}

@keyframes zoomIn {
  from {
    transform: scale(0.9);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}

/* ==============================================================
   RESPONSIVE DESIGN
=============================================================== */
@media (max-width: 1200px) {
  .layanan-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
  }
  
  .berita-grid,
  .agenda-grid {
    grid-template-columns: repeat(3, 1fr);
    gap: 25px;
  }
}

@media (max-width: 992px) {
  .sambutan-wrapper {
    grid-template-columns: 1fr;
    gap: 30px;
  }
  
  .layanan-grid {
    grid-template-columns: repeat(2, 1fr);
  }
  
  .berita-grid,
  .agenda-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }
  
  .info-card {
    grid-template-columns: 1fr;
    height: auto;
  }
  
  .info-image-box {
    height: 300px;
  }
  
  .peringkat-info {
    padding: 12px 15px;
  }
}

@media (max-width: 768px) {
  .hero-main-title {
    font-size: 28px;
  }
  
  .hero-sub-title {
    font-size: 24px;
  }
  
  .section-title {
    font-size: 26px;
  }
  
  .section-subtitle {
    font-size: 16px;
  }
  
  .layanan-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .berita-grid,
  .agenda-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  .berita-card-image,
  .berita-modal-image img {
    height: 180px;
  }
  
  .agenda-card {
    padding: 18px 20px;
    min-height: 220px;
  }
  
  .berita-modal-content,
  .agenda-modal-content,
  .layanan-modal-content {
    padding: 25px 30px;
    margin: 15px;
  }
  
  .sambutan-content p {
    margin-right: 0;
  }
  
  .layanan-card-title {
    font-size: 16px;
  }
  
  .layanan-card-desc,
  .meta-text {
    font-size: 14px;
  }
  
  .modal-section-title {
    font-size: 16px;
  }
  
  .modal-desc,
  .persyaratan-item {
    font-size: 14px;
  }
  
  .peringkat-title {
    font-size: 16px;
  }
  
  .peringkat-desc {
    font-size: 14px;
  }
}

@media (max-width: 576px) {
  .layanan-card-title,
  .agenda-card-title {
    font-size: 16px;
  }
  
  .layanan-card-desc,
  .agenda-card-desc,
  .agenda-meta-item,
  .detail-link {
    font-size: 14px;
  }
  
  .berita-card-title {
    font-size: 16px;
  }
  
  .berita-card-excerpt,
  .berita-card-date {
    font-size: 14px;
  }
  
  .berita-modal-title,
  .agenda-modal-title {
    font-size: 24px;
  }
  
  .berita-modal-desc,
  .agenda-modal-desc {
    font-size: 14px;
  }
  
  .main-btn-more {
    padding: 8px 20px;
    font-size: 14px;
  }
  
  .svg-icon {
    width: 25px;
    height: 25px;
  }
  
  .layanan-modal-content {
    padding: 20px;
  }
  
  .layanan-modal-title {
    font-size: 20px;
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
  
  .peringkat-info {
    padding: 10px 12px;
  }
  
  .peringkat-icon {
    width: 25px;
    height: 25px;
  }
}
</style>