<template>
  <div class="berita-page-wrapper">

    <!-- Hero Banner -->
    <section class="berita-hero">
      <div class="main-container">
        <h1 class="berita-hero-title">AGENDA & BERITA</h1>
        <p class="berita-hero-desc">
          Beragam agenda yang akan datang serta berita terkini yang diselenggarakan oleh Kelurahan
        </p>
      </div>
    </section>

    <!-- =============================== 
         AGENDA KELURAHAN
    ================================= -->
    <section id="agenda" class="main-section-agenda">
      <div class="main-container">

        <!-- JUDUL -->
        <h2 class="section-title">Agenda Kelurahan</h2>
        <p class="section-subtitle">
          Ikuti berbagai kegiatan yang tersedia di Kelurahan
        </p>

        <!-- BOX -->
        <div class="agenda-box">

          <!-- ================= CONTROLS ================= -->
          <div class="calendar-controls">

            <!-- TAB -->
            <div class="calendar-tabs-wrapper">
              <div class="calendar-tabs-slider" :class="viewMode"></div>
              
              <button
                class="calendar-tab"
                :class="{ active: viewMode === 'calendar' }"
                @click="toggleView('calendar')"
              >
                <img
                  src="@/assets/icons-agenda-berita/switch-kalender.svg"
                  class="tab-icon"
                  alt="Kalender"
                />
                <span class="tab-text">Kalender Agenda</span>
              </button>
              
              <button
                class="calendar-tab"
                :class="{ active: viewMode === 'list' }"
                @click="toggleView('list')"
              >
                <img
                  src="@/assets/icons-agenda-berita/switch-daftar.svg"
                  class="tab-icon"
                  alt="Daftar"
                />
                <span class="tab-text">Daftar Agenda</span>
              </button>
            </div>

            <!-- MONTH NAVIGATOR -->
            <div class="month-nav">
              <!-- ARROW KIRI -->
              <button
                class="month-nav-arrow"
                :class="{ disabled: !hasPrevMonth }"
                @click="prevMonth"
                :disabled="!hasPrevMonth"
              >
                <img src="@/assets/icons-agenda-berita/prev.svg" />
              </button>

              <!-- DROPDOWN BULAN -->
              <div
                class="month-nav-label month-dropdown-container"
                @click="toggleMonthSelect"
              >
                {{ selectedMonthLabel }}
                
                <!-- DROPDOWN BULAN -->
                <ul
                  v-if="showMonthSelect"
                  class="month-dropdown"
                  @click.stop
                >
                  <li
                    v-for="month in monthList"
                    :key="month.value"
                    :class="{ active: month.value === selectedMonth }"
                    @click="selectMonth(month.value)"
                  >
                    {{ month.label }}
                  </li>
                </ul>
              </div>

              <!-- DROPDOWN TAHUN -->
              <div
                class="year-nav-label year-dropdown-container"
                @click="toggleYearSelect"
              >
                {{ selectedYear }}
                
                <!-- DROPDOWN TAHUN -->
                <ul
                  v-if="showYearSelect"
                  class="year-dropdown"
                  @click.stop
                >
                  <li
                    v-for="year in yearList"
                    :key="year"
                    :class="{ active: year === selectedYear }"
                    @click="selectYear(year)"
                  >
                    {{ year }}
                  </li>
                </ul>
              </div>

              <!-- ARROW KANAN -->
              <button
                class="month-nav-arrow"
                :class="{ disabled: !hasNextMonth }"
                @click="nextMonth"
                :disabled="!hasNextMonth"
              >
                <img src="@/assets/icons-agenda-berita/next.svg" />
              </button>
            </div>
          </div>

          <!-- ================= MODE LIST ================= -->
          <div v-if="viewMode === 'list'" class="agenda-list-wrapper">
            <!-- CONTAINER SCROLL -->
            <div class="agenda-list-scroll-container">
              
              <!-- TAMPILKAN JIKA ADA EVENT -->
              <div v-if="listEvents.length > 0" class="agenda-list-content">
                <div 
                  v-for="item in listEvents" 
                  :key="item.id" 
                  class="agenda-list-item" 
                  :class="item.color"
                  :data-status="getStatusText(item.color)"
                  @click="openEvent(item, item.day)"
                >
                  <!-- JUDUL DENGAN INDIKATOR WARNA - STRUKTUR BARU -->
                  <div class="agenda-list-header">
                    <!-- INDIKATOR DI KIRI -->
                    <div class="header-left">
                      <span class="status-indicator" :class="item.color"></span>
                    </div>
                    
                    <!-- JUDUL DI TENGAH (FLEKSIBEL) -->
                    <div class="header-center">
                      <h3 class="agenda-list-title">{{ item.title }}</h3>
                    </div>
                    
                    <!-- STATUS BADGE DI KANAN -->
                    <div class="header-right">
                      <span class="status-badge" :class="item.color">{{ getStatusText(item.color) }}</span>
                    </div>
                  </div>

                  <!-- DESKRIPSI (1 BARIS) -->
                  <p class="agenda-list-desc line-clamp">{{ item.description }}</p>

                  <!-- META + FOOTER -->
                  <div class="agenda-list-footer">
                    <!-- META -->
                    <div class="agenda-list-meta">
                      <span class="agenda-meta-item">
                        <img src="@/assets/icons-agenda-berita/agenda-kalender.svg" class="meta-icon" />
                        {{ formatEventDate(item.startDate, item.endDate) }}
                        <span 
                          v-if="item.duration" 
                          class="duration-info" 
                          :data-days="item.duration"
                        >
                          ({{ item.duration }} hari)
                        </span>
                      </span>

                      <span class="agenda-meta-item">
                        <img src="@/assets/icons-agenda-berita/agenda-jam.svg" class="meta-icon" />
                        {{ item.time }}
                      </span>

                      <span class="agenda-meta-item location-clamp">
                        <img src="@/assets/icons-agenda-berita/agenda-lokasi.svg" class="meta-icon" />
                        <span class="location-text">
                          {{ item.location }}
                        </span>
                      </span>
                    </div>

                    <!-- DETAIL LINK -->
                    <span class="detail-link" :class="item.color">
                      Lihat Detail
                      <img src="@/assets/icons-agenda-berita/panah-kanan.svg" class="arrow-icon" />
                    </span>
                  </div>
                </div>
              </div>

              <!-- TAMPILKAN JIKA TIDAK ADA EVENT -->
              <div v-else class="no-agenda-container">
                <div class="no-agenda-icon">
                  <img src="@/assets/icons-agenda-berita/no-agenda.svg" alt="No Agenda" />
                </div>
                <h3 class="no-agenda-title">Jadwal Agenda Kosong</h3>
                <p class="no-agenda-description">
                  Saat ini belum ada kegiatan yang terjadwal pada bulan {{ monthName }}.
                </p>
              </div>
              
            </div> <!-- TUTUP .agenda-list-scroll-container -->
          </div>

          <!-- ================= MODE KALENDER ================= -->
          <div v-if="viewMode === 'calendar'" class="calendar-wrapper">
            <div class="calendar-header">
              <div v-for="d in daysName" :key="d" class="calendar-day-name">
                {{ d }}
              </div>
            </div>

            <div class="calendar-grid">
              <div v-for="day in calendarDays" :key="day.id" 
                   :class="['calendar-cell', day.class, getDayCellClass(day)]">
                <div class="day-header">
                  <span class="day-number">{{ day.number }}</span>
                </div>

                <div v-if="day.events.length" class="day-events">
                  <div v-for="event in day.events" :key="event.id" 
                       class="calendar-event-item" :class="event.color" 
                       @click="openEvent(event, day.number)">
                    <!-- HAPUS INDIKATOR BULAT, TAMPILKAN LANGSUNG TEKS -->
                    <span class="event-title-text">{{ event.title }}</span>
                  </div>
                </div>
              </div>
            </div>

            <!-- LEGEND 3 WARNA -->
            <div class="calendar-legend">
              <span class="legend-item">
                <span class="legend-dot red"></span> Agenda sudah berlalu
              </span>
              <span class="legend-item">
                <span class="legend-dot orange"></span> Agenda sedang berlangsung
              </span>
              <span class="legend-item">
                <span class="legend-dot green"></span> Agenda akan datang
              </span>
            </div>
          </div>
        </div>

        <!-- ================= MODAL AGENDA ================= -->
        <div v-if="activeEvent" class="agenda-modal" @click.self="activeEvent = null">
          <div class="agenda-modal-content">
            <!-- HEADER DENGAN INDIKATOR DI KANAN ATAS -->
            <div class="agenda-modal-header">
              <!-- INDIKATOR STATUS DI KANAN ATAS -->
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

            <!-- PERSYARATAN - AKAN TAMPIL JIKA ADA -->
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
      </div>
    </section>

    <!-- =============================== 
        BERITA KELURAHAN
    ================================= -->
    <section id="berita" class="main-section2-agenda">
      <div class="main-container">
        <h2 class="section-title">Berita Kelurahan</h2>
        <p class="section-subtitle">
          Kumpulan informasi terbaru dan pengumuman penting dari kelurahan
        </p>

        <!-- Berita Grid -->
        <div class="berita-wrapper">
          <!-- TAMPILKAN JIKA ADA BERITA -->
          <div v-if="beritaList.length > 0" class="berita-content">
            <div 
              v-for="berita in paginatedBerita" 
              :key="berita.id" 
              class="berita-item"
              @click="openBerita(berita)" 
            >
              <!-- IMAGE -->
              <div class="berita-item-img">
                <img :src="berita.image" :alt="berita.title" />
              </div>

              <!-- CONTENT -->
              <div class="berita-item-content">
                <h3 class="berita-item-title">{{ berita.title }}</h3>
                <p class="berita-item-excerpt">{{ berita.excerpt }}</p>

                <div class="berita-item-footer">
                  <span class="berita-item-date">
                    <img src="@/assets/icons-agenda-berita/agenda-kalender.svg" alt="Tanggal" class="meta-icon" />
                    {{ berita.formattedDate }}
                  </span>

                  <!-- LINK DETAIL -->
                  <a href="#" class="detail-link" @click.stop.prevent="openBerita(berita)">
                    Lihat Detail
                    <img src="@/assets/icons-agenda-berita/panah-kanan.svg" alt="Detail" class="arrow-icon" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <!-- TAMPILKAN JIKA TIDAK ADA BERITA -->
          <div v-else class="no-berita-container">
            <div class="no-berita-icon">
              <img src="@/assets/icons-agenda-berita/no-berita.svg" alt="No Berita" />
            </div>
            <h3 class="no-berita-title">Tidak ada berita saat ini</h3>
            <p class="no-berita-description">
              Silakan periksa kembali halaman ini secara berkala untuk pembaruan.
            </p>
          </div>
        </div>

        <!-- Pagination - HANYA TAMPIL JIKA ADA BERITA -->
        <div v-if="beritaList.length > 0 && totalPages > 1" class="pagination-wrapper">
          <!-- Prev -->
          <button 
            @click="goToPage(currentPage - 1)" 
            :class="['pagination-btn', 'prev', { invisible: currentPage === 1 }]">
            <img src="@/assets/icons-agenda-berita/prev.svg" alt="Prev" />
          </button>

          <!-- Nomor Halaman -->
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
            :class="['pagination-btn', 'next', { invisible: currentPage === totalPages }]">
            <img src="@/assets/icons-agenda-berita/next.svg" alt="Next" />
          </button>
        </div>
      </div>

      <!-- MODAL BERITA -->
      <div v-if="activeBerita" class="berita-modal" @click.self="activeBerita = null">
        <div class="berita-modal-content">
          <!-- Judul -->
          <h2 class="berita-modal-title">{{ activeBerita.title }}</h2>

          <!-- Gambar Berita -->
          <div v-if="activeBerita.image" class="berita-modal-image">
            <img :src="activeBerita.image" :alt="activeBerita.title" />
          </div>

          <!-- Deskripsi lengkap -->
          <p class="berita-modal-desc">{{ activeBerita.excerpt }}</p>

          <!-- Tanggal -->
          <div class="berita-modal-meta">
            <div class="berita-modal-meta-item">
              <img 
                src="@/assets/icons-agenda-berita/agenda-kalender.svg" 
                alt="Tanggal" 
                class="modal-icon" 
              />

              <span class="berita-meta-label">Tanggal :</span>
              <span class="berita-meta-value">{{ formatDate(activeBerita.date) }}</span>
            </div>
          </div>

          <!-- Tombol Tutup -->
          <button class="modal-close-btn" @click="activeBerita = null">
            Tutup
          </button>
        </div>
      </div>
    </section>

  </div>
</template>





<script>
export default {
  name: 'BeritaPage',
  
  data() {
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    const currentMonthKey = `${currentYear}-${currentMonth.toString().padStart(2, '0')}`;
    
    const generateMonthData = (year, month, events = {}) => {
      const date = new Date(year, month - 1, 1);
      return {
        startDay: date.getDay(),
        totalDays: new Date(year, month, 0).getDate(),
        events: events
      };
    };
    
    return {
      viewMode: 'calendar',
      selectedMonth: currentMonthKey,
      selectedYear: currentYear,
      activeEvent: null,
      showMonthSelect: false,
      showYearSelect: false,
      activeBerita: null,
      
      daysName: ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'],
      months: [],
      
      eventsData: {

        '2025-04': generateMonthData(2025, 12, {
          20: [{
            id: 101,
            title: 'Natal Kelurahan 2025',
            description: 'Perayaan Natal bersama warga kelurahan dengan berbagai acara menarik.',
            startDate: '2025-04-20',
            endDate: '2025-04-20',
            time: '19.00 - 22.00',
            location: 'Gereja Kelurahan Kebagusan',
            requirements: []
          }]
        }),

        // =========== 2025 - EVENT SUDAH BERLALU ===========
        '2025-12': generateMonthData(2025, 12, {
          20: [{
            id: 101,
            title: 'Natal Kelurahan 2025',
            description: 'Perayaan Natal bersama warga kelurahan dengan berbagai acara menarik.',
            startDate: '2025-12-20',
            endDate: '2025-12-20',
            time: '19.00 - 22.00',
            location: 'Gereja Kelurahan Kebagusan',
            requirements: []
          }],
          25: [{
            id: 102,
            title: 'Tahun Baru Persiapan',
            description: 'Persiapan menyambut tahun baru 2026 dengan dekorasi dan persiapan acara.',
            startDate: '2025-12-25',
            endDate: '2025-12-30',
            time: '09.00 - 17.00',
            location: 'Balai Kelurahan',
            requirements: ['Bawa peralatan dekorasi', 'Sukarela']
          }],
          28: [{
            id: 103,
            title: 'Malam Tahun Baru 2025',
            description: 'Perayaan malam tahun baru bersama warga dengan kembang api dan hiburan.',
            startDate: '2025-12-28',
            endDate: '2026-01-01',
            time: '22.00 - 02.00',
            location: 'Lapangan Kelurahan',
            requirements: ['Bawa makanan sendiri', 'Wajib pakai atribut tahun baru']
          }]
        }),
        
        // =========== 2026 JANUARI - BULAN SEKARANG ===========
        '2026-01': generateMonthData(2026, 1, {
          // ===== SUDAH BERLALU (sebelum 8 Januari) =====
          1: [{
            id: 1,
            title: 'Tahun Baru 2026',
            description: 'Perayaan tahun baru bersama warga dengan berbagai acara hiburan.',
            startDate: '2026-01-01',
            endDate: '2026-01-01',
            time: '00.00 - 02.00',
            location: 'Lapangan Kelurahan',
            requirements: ['Bawa makanan/minuman sendiri', 'Pakai baju merah']
          }],
          2: [{
            id: 2,
            title: 'Libur Nasional',
            description: 'Hari libur nasional, kantor kelurahan tutup.',
            startDate: '2026-01-02',
            endDate: '2026-01-02',
            time: '00.00 - 23.59',
            location: 'Kantor Kelurahan',
            requirements: []
          }],
          3: [{
            id: 3,
            title: 'Rapat Perencanaan Tahunan',
            description: 'Rapat perencanaan kegiatan kelurahan untuk tahun 2026.',
            startDate: '2026-01-03',
            endDate: '2026-01-05',
            time: '09.00 - 16.00',
            location: 'Ruang Rapat Kelurahan',
            requirements: ['Membawa proposal', 'Laptop', 'Data warga']
          }],
          4: [{
            id: 4,
            title: 'Posyandu Balita',
            description: 'Pemeriksaan kesehatan dan imunisasi untuk balita.',
            startDate: '2026-01-04',
            endDate: '2026-01-04',
            time: '08.00 - 12.00',
            location: 'Posyandu Mawar',
            requirements: ['Bawa buku KIA', 'Kartu imunisasi']
          }],
          5: [{
            id: 5,
            title: 'Senam Lansia',
            description: 'Senam sehat untuk lansia dengan instruktur profesional.',
            startDate: '2026-01-05',
            endDate: '2026-01-05',
            time: '06.30 - 08.00',
            location: 'Lapangan Olahraga',
            requirements: ['Bawa handuk', 'Air minum', 'Sepatu olahraga']
          }],
          6: [{
            id: 6,
            title: 'Pembersihan Lingkungan',
            description: 'Gotong royong membersihkan lingkungan RT 01-03.',
            startDate: '2026-01-06',
            endDate: '2026-01-06',
            time: '07.00 - 10.00',
            location: 'RT 01-03 Kelurahan Kebagusan',
            requirements: ['Bawa alat kebersihan', 'Sarung tangan']
          }],
          7: [{
            id: 7,
            title: 'Pelatihan Komputer Dasar',
            description: 'Pelatihan komputer dasar untuk warga yang belum melek teknologi.',
            startDate: '2026-01-07',
            endDate: '2026-01-09',
            time: '13.00 - 16.00',
            location: 'Lab Komputer Kelurahan',
            requirements: ['Pendaftaran online', 'Membawa laptop jika punya']
          }],
          
          // ===== SEDANG BERLANGSUNG (8 Januari - sekarang) =====
          8: [{
            id: 8,
            title: 'Workshop Kewirausahaan',
            description: 'Pelatihan kewirausahaan untuk pemuda dengan materi pembuatan business plan.',
            startDate: '2026-01-08', // HARI INI - MULAI
            endDate: '2026-01-10', // BERAKHIR 2 HARI LAGI
            time: '09.00 - 16.00',
            location: 'Gedung Serbaguna Kelurahan',
            requirements: ['Minimal SMA', 'Membawa laptop', 'Ide bisnis']
          }],
          
          // ===== AKAN DATANG (setelah 8 Januari) =====
          9: [{
            id: 9,
            title: 'Bazaar UMKM Kelurahan',
            description: 'Pameran dan penjualan produk UMKM warga kelurahan.',
            startDate: '2026-01-09',
            endDate: '2026-01-12',
            time: '10.00 - 20.00',
            location: 'Halaman Kantor Kelurahan',
            requirements: ['Pendaftaran sebelumnya', 'Stand disediakan']
          }],
          10: [{
            id: 10,
            title: 'Donor Darah',
            description: 'Aksi donor darah bekerja sama dengan PMI setempat.',
            startDate: '2026-01-10',
            endDate: '2026-01-10',
            time: '08.00 - 14.00',
            location: 'Balai Warga',
            requirements: ['Sehat jasmani', 'Makan sebelum donor', 'Bawa KTP']
          }],
          11: [{
            id: 11,
            title: 'Rapat RW',
            description: 'Rapat koordinasi seluruh RW di kelurahan.',
            startDate: '2026-01-11',
            endDate: '2026-01-11',
            time: '19.00 - 21.00',
            location: 'Aula Kelurahan',
            requirements: ['Ketua RW wajib hadir', 'Membawa laporan']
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
          }],
          18: [{
            id: 14,
            title: 'Lomba Olahraga Tradisional',
            description: 'Lomba egrang, balap karung, dan tarik tambang antar RT.',
            startDate: '2026-01-18',
            endDate: '2026-01-18',
            time: '07.00 - 15.00',
            location: 'Lapangan Sepak Bola',
            requirements: ['Pendaftaran tim', 'Kostum seragam']
          }],
          20: [{
            id: 15,
            title: 'Seminar Kesehatan Jantung',
            description: 'Edukasi pencegahan penyakit jantung dengan dokter spesialis.',
            startDate: '2026-01-20',
            endDate: '2026-01-20',
            time: '13.00 - 16.00',
            location: 'Aula Puskesmas',
            requirements: ['Pendaftaran gratis', 'Usia 40+ diprioritaskan']
          }],
          22: [{
            id: 16,
            title: 'Pameran Seni Budaya',
            description: 'Pameran lukisan, kerajinan tangan, dan pentas seni tradisional.',
            startDate: '2026-01-22',
            endDate: '2026-01-24',
            time: '09.00 - 18.00',
            location: 'Galeri Seni Kelurahan',
            requirements: ['Karya asli', 'Pendaftaran 2 minggu sebelumnya']
          }],
          30: [{
            id: 19,
            title: 'Malam Keakraban',
            description: 'Acara silaturahmi dan hiburan untuk mempererat hubungan warga.',
            startDate: '2026-01-30',
            endDate: '2026-01-30',
            time: '19.00 - 22.00',
            location: 'Lapangan Kelurahan',
            requirements: ['Bawa makanan untuk dibagi', 'Kostum bebas rapi']
          }],
          31: [{
            id: 20,
            title: 'Evaluasi Bulanan',
            description: 'Rapat evaluasi kegiatan bulan Januari dan perencanaan Februari.',
            startDate: '2026-01-31',
            endDate: '2026-01-31',
            time: '09.00 - 12.00',
            location: 'Ruang Rapat Kelurahan',
            requirements: ['Perangkat kelurahan', 'Laporan kegiatan']
          }]
        }),
        
        // =========== 2026 FEBRUARI - AKAN DATANG ===========
        '2026-02': generateMonthData(2026, 2, {
          1: [{
            id: 21,
            title: 'Imunisasi Anak Sekolah',
            description: 'Program imunisasi untuk siswa SD dan SMP di kelurahan.',
            startDate: '2026-02-01',
            endDate: '2026-02-03',
            time: '08.00 - 14.00',
            location: 'Sekolah Dasar Negeri 01',
            requirements: ['Surat izin orang tua', 'Buku kesehatan']
          }],
          5: [{
            id: 22,
            title: 'Workshop Daur Ulang',
            description: 'Pelatihan membuat kerajinan dari barang bekas.',
            startDate: '2026-02-05',
            endDate: '2026-02-05',
            time: '13.00 - 16.00',
            location: 'Workshop Kreatif',
            requirements: ['Bawa botol plastik bekas', 'Gunting/cutter']
          }],
          10: [{
            id: 23,
            title: 'Konsultasi Hukum Gratis',
            description: 'Konsultasi masalah hukum dengan pengacara relawan.',
            startDate: '2026-02-10',
            endDate: '2026-02-10',
            time: '10.00 - 15.00',
            location: 'Posbakum Kelurahan',
            requirements: ['Membawa dokumen terkait', 'Pendaftaran online']
          }],
          14: [{
            id: 24,
            title: 'Valentine for Elderly',
            description: 'Penghormatan dan pemberian bunga untuk lansia di panti jompo.',
            startDate: '2026-02-14',
            endDate: '2026-02-14',
            time: '09.00 - 12.00',
            location: 'Panti Jompo Kasih Ibu',
            requirements: ['Sumbangan sukarela', 'Bunga/makanan']
          }],
          20: [{
            id: 25,
            title: 'Pelatihan P3K',
            description: 'Pelatihan pertolongan pertama pada kecelakaan.',
            startDate: '2026-02-20',
            endDate: '2026-02-21',
            time: '09.00 - 15.00',
            location: 'Aula Puskesmas',
            requirements: ['Usia minimal 17 tahun', 'Membawa alat tulis']
          }]
        }),
        
        // =========== 2026 MARET - AKAN DATANG ===========
        '2026-03': generateMonthData(2026, 3, {
          1: [{
            id: 26,
            title: 'Penghijauan Lingkungan',
            description: 'Penanaman 1000 pohon di area kelurahan.',
            startDate: '2026-03-01',
            endDate: '2026-03-01',
            time: '07.00 - 11.00',
            location: 'Taman Kota Kebagusan',
            requirements: ['Bawa cangkul/sekop', 'Pakaian lapangan']
          }],
          8: [{
            id: 27,
            title: 'Seminar Hari Perempuan',
            description: 'Seminar pemberdayaan perempuan dalam ekonomi dan pendidikan.',
            startDate: '2026-03-08',
            endDate: '2026-03-08',
            time: '09.00 - 13.00',
            location: 'Aula Kelurahan',
            requirements: ['Perempuan semua usia', 'Pendaftaran gratis']
          }],
          15: [{
            id: 28,
            title: 'Pasar Murah',
            description: 'Penjualan kebutuhan pokok dengan harga khusus untuk warga.',
            startDate: '2026-03-15',
            endDate: '2026-03-17',
            time: '06.00 - 12.00',
            location: 'Pasar Kelurahan',
            requirements: ['Kartu Keluarga', 'Khusus warga kelurahan']
          }],
          22: [{
            id: 29,
            title: 'Festival Musik Tradisional',
            description: 'Pentas musik tradisional dari berbagai daerah di Indonesia.',
            startDate: '2026-03-22',
            endDate: '2026-03-24',
            time: '18.00 - 22.00',
            location: 'Panggung Terbuka Kelurahan',
            requirements: ['Tiket gratis', 'Duduk lesehan']
          }],
          29: [{
            id: 30,
            title: 'Lomba Cerdas Cermat',
            description: 'Lomba pengetahuan umum untuk pelajar SD-SMP.',
            startDate: '2026-03-29',
            endDate: '2026-03-29',
            time: '08.00 - 15.00',
            location: 'SMP Negeri 5',
            requirements: ['Pendaftaran sekolah', '3 orang per tim']
          }]
        }),
        
        // =========== 2026 APRIL - AKAN DATANG ===========
        '2026-04': generateMonthData(2026, 4, {
          1: [{
            id: 31,
            title: 'April Mop Comedy Show',
            description: 'Pertunjukan komedi dan hiburan ringan untuk menghibur warga.',
            startDate: '2026-04-01',
            endDate: '2026-04-01',
            time: '19.00 - 21.00',
            location: 'Balai Warga',
            requirements: ['Tiket gratis', 'Usia 13+']
          }],
          10: [{
            id: 32,
            title: 'Workshop Fotografi',
            description: 'Pelatihan fotografi dasar untuk pemula.',
            startDate: '2026-04-10',
            endDate: '2026-04-12',
            time: '13.00 - 17.00',
            location: 'Studio Foto Kelurahan',
            requirements: ['Bawa kamera/HP', 'Basic photography']
          }],
          17: [{
            id: 33,
            title: 'Bazaar Buku Murah',
            description: 'Penjualan buku bekas dan baru dengan harga terjangkau.',
            startDate: '2026-04-17',
            endDate: '2026-04-19',
            time: '09.00 - 18.00',
            location: 'Perpustakaan Kelurahan',
            requirements: ['Donasi buku diterima', 'Cashless available']
          }],
          25: [{
            id: 34,
            title: 'Seminar Parenting',
            description: 'Edukasi pengasuhan anak di era digital.',
            startDate: '2026-04-25',
            endDate: '2026-04-25',
            time: '09.00 - 12.00',
            location: 'Aula Kelurahan',
            requirements: ['Orang tua/wali', 'Gratis']
          }],
          27: [{
            id: 35,
            title: 'Posyandu',
            description: 'Edukasi pengasuhan anak di era digital.',
            startDate: '2026-04-27',
            endDate: '2026-04-27',
            time: '09.00 - 12.00',
            location: 'Aula Kelurahan',
            requirements: ['Orang tua/wali', 'Gratis']
          }]
        })
      },

      beritaList: [
        {
          id: 1,
          title: 'Kegiatan Gotong Royong Membersihkan Lingkungan RT 05',
          date: new Date(Date.UTC(2026, 0, 5)),
          excerpt: 'Warga RT 05 melaksanakan kegiatan gotong royong membersihkan lingkungan sekitar dengan penuh antusias...',
          image: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=400&h=250&fit=crop',
          content: 'Warga RT 05 menunjukkan semangat gotong royong yang tinggi dalam membersihkan lingkungan sekitar. Kegiatan ini diikuti oleh seluruh warga mulai dari anak-anak hingga orang dewasa. Tidak hanya membersihkan sampah, warga juga menanam tanaman hijau untuk memperindah lingkungan.'
        },
        {
          id: 2,
          title: 'Peluncuran Program Kelurahan Sehat 2026',
          date: new Date(Date.UTC(2026, 0, 3)),
          excerpt: 'Kelurahan Kebagusan resmi meluncurkan program kelurahan sehat untuk meningkatkan kesejahteraan masyarakat...',
          image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=400&h=250&fit=crop',
          content: 'Program Kelurahan Sehat 2026 resmi diluncurkan dengan fokus pada peningkatan kesehatan lingkungan dan masyarakat. Program ini mencakup pemeriksaan kesehatan gratis, edukasi gizi, dan pembangunan fasilitas olahraga umum.'
        },
        {
          id: 3,
          title: 'Pelatihan UMKM untuk Warga Kelurahan 2026',
          date: new Date(Date.UTC(2026, 0, 1)),
          excerpt: 'Dinas terkait mengadakan pelatihan UMKM untuk memberdayakan ekonomi warga kelurahan...',
          image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=400&h=250&fit=crop',
          content: 'Pelatihan UMKM ini diikuti oleh 50 warga yang memiliki usaha kecil. Pelatihan mencakup manajemen keuangan, pemasaran digital, dan pengembangan produk. Para peserta mendapatkan sertifikat yang dapat digunakan untuk mengajukan pinjaman modal.'
        },
        {
          id: 4,
          title: 'Workshop Kewirausahaan Sukses Digelar',
          date: new Date(Date.UTC(2025, 11, 28)),
          excerpt: 'Workshop kewirausahaan yang diadakan kelurahan mendapat respons positif dari warga...',
          image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400&h=250&fit=crop',
          content: 'Workshop kewirausahaan yang digelar selama 3 hari sukses menarik minat 75 peserta. Para peserta diajarkan cara membuat business plan dan strategi pemasaran digital.'
        },
        {
          id: 5,
          title: 'Vaksinasi Booster Tahap 3 Dimulai',
          date: new Date(Date.UTC(2025, 11, 25)),
          excerpt: 'Program vaksinasi booster tahap 3 dimulai di kelurahan dengan target 500 warga...',
          image: 'https://images.unsplash.com/photo-1584515933487-779824d29309?w=400&h=250&fit=crop',
          content: 'Vaksinasi booster tahap 3 menyasar warga usia 18-59 tahun. Tenaga medis dari puskesmas setempat turun langsung memberikan pelayanan di 5 titik berbeda.'
        },
        {
          id: 6,
          title: 'Penghijauan Taman Kota Selesai',
          date: new Date(Date.UTC(2025, 11, 20)),
          excerpt: 'Program penghijauan taman kota kelurahan telah selesai dengan penanaman 500 pohon...',
          image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?w=400&h=250&fit=crop',
          content: 'Program penghijauan yang dimulai bulan November lalu akhirnya selesai. Sebanyak 500 pohon berbagai jenis berhasil ditanam di area taman kota.'
        },
        {
          id: 7,
          title: 'Perbaikan Jalan Lingkungan Selesai',
          date: new Date(Date.UTC(2025, 11, 15)),
          excerpt: 'Proyek perbaikan jalan lingkungan di 3 RT telah selesai sebelum akhir tahun...',
          image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&h=250&fit=crop',
          content: 'Perbaikan jalan sepanjang 2 km di 3 RT telah selesai tepat waktu. Warga kini bisa menikmati jalan yang lebih mulus dan aman.'
        },
        {
          id: 8,
          title: 'Festival Budaya Kelurahan Sukses',
          date: new Date(Date.UTC(2025, 11, 10)),
          excerpt: 'Festival budaya yang digelar kelurahan sukses menarik pengunjung dari berbagai daerah...',
          image: 'https://images.unsplash.com/photo-1608889175112-4c8cb0a8e0d6?w=400&h=250&fit=crop',
          content: 'Festival budaya selama 3 hari sukses digelar dengan menampilkan berbagai kesenian tradisional. Acara ini dihadiri oleh lebih dari 5000 pengunjung.'
        },
        {
          id: 9,
          title: 'Peluncuran Aplikasi Layanan Digital',
          date: new Date(Date.UTC(2025, 11, 5)),
          excerpt: 'Kelurahan meluncurkan aplikasi layanan digital untuk memudahkan warga mengurus administrasi...',
          image: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=400&h=250&fit=crop',
          content: 'Aplikasi "Kelurahan Digital" resmi diluncurkan untuk memudahkan warga mengurus KTP, KK, dan layanan lainnya secara online.'
        },
        {
          id: 10,
          title: 'Penghargaan Kelurahan Terbaik 2025',
          date: new Date(Date.UTC(2025, 10, 30)),
          excerpt: 'Kelurahan Kebagusan meraih penghargaan sebagai kelurahan terbaik tingkat kota...',
          image: 'https://images.unsplash.com/photo-1605478032027-ccfa7d4f1b39?w=400&h=250&fit=crop',
          content: 'Atas prestasi dalam pelayanan publik dan program pemberdayaan masyarakat, Kelurahan Kebagusan meraih penghargaan kelurahan terbaik tahun 2025.'
        }
      ],
      
      currentPage: 1,
      perPage: 6
    }
  },

  computed: {
    selectedMonthLabel() {
      if (!this.selectedMonth) return 'Pilih Bulan';
      const [, month] = this.selectedMonth.split('-');
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      return monthNames[parseInt(month) - 1];
    },

    monthName() {
      if (!this.selectedMonth) return '';
      const [year, month] = this.selectedMonth.split('-');
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      return `${monthNames[parseInt(month) - 1]} ${year}`;
    },

    monthList() {
      const monthNames = [
        { value: '01', label: 'Januari' },
        { value: '02', label: 'Februari' },
        { value: '03', label: 'Maret' },
        { value: '04', label: 'April' },
        { value: '05', label: 'Mei' },
        { value: '06', label: 'Juni' },
        { value: '07', label: 'Juli' },
        { value: '08', label: 'Agustus' },
        { value: '09', label: 'September' },
        { value: '10', label: 'Oktober' },
        { value: '11', label: 'November' },
        { value: '12', label: 'Desember' }
      ];
      
      if (this.selectedYear) {
        return monthNames.filter(month => {
          const key = `${this.selectedYear}-${month.value}`;
          const monthData = this.eventsData[key];
          
          return monthData && 
                 monthData.events && 
                 Object.keys(monthData.events).length > 0;
        });
      }
      
      return [];
    },

    yearList() {
      const years = new Set();
      
      Object.keys(this.eventsData).forEach(key => {
        const monthData = this.eventsData[key];
        if (monthData && monthData.events && Object.keys(monthData.events).length > 0) {
          const [year] = key.split('-');
          years.add(parseInt(year));
        }
      });
      
      return Array.from(years).sort((a, b) => a - b);
    },

    monthIndex() {
      if (this.months.length === 0) return -1;
      return this.months.findIndex(m => m.value === this.selectedMonth);
    },

    hasPrevMonth() {
      return this.monthIndex > 0;
    },

    hasNextMonth() {
      return this.monthIndex < this.months.length - 1;
    },
    
    calendarDays() {
    if (!this.selectedMonth) return [];

    const [year, month] = this.selectedMonth.split('-').map(Number);

    // 🔹 fallback data walau event kosong
    const data = this.eventsData[this.selectedMonth] || {
      startDay: new Date(year, month - 1, 1).getDay(),
      totalDays: new Date(year, month, 0).getDate(),
      events: {}
    };

    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let id = 1;

    // =========================
    // 1. EMPTY CELL AWAL BULAN
    // =========================
    for (let i = 0; i < data.startDay; i++) {
      days.push({
        id: id++,
        number: '',
        class: 'empty',
        events: []
      });
    }

    // =========================
    // 2. TANGGAL BULAN AKTIF
    // =========================
    for (let d = 1; d <= data.totalDays; d++) {
      const eventDate = new Date(year, month - 1, d);
      eventDate.setHours(0, 0, 0, 0);

      const isToday = eventDate.getTime() === today.getTime();
      const events = [];

      if (data.events && data.events[d]) {
        data.events[d].forEach(event => {
          const startDate = new Date(event.startDate);
          const endDate = new Date(event.endDate);
          startDate.setHours(0, 0, 0, 0);
          endDate.setHours(0, 0, 0, 0);

          let color = 'green';
          if (today > endDate) color = 'red';
          else if (today >= startDate && today <= endDate) color = 'orange';

          // hanya tampil di tanggal mulai
          if (eventDate.toDateString() === startDate.toDateString()) {
            events.push({
              ...event,
              color,
              duration:
                Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
            });
          }
        });
      }

      days.push({
        id: id++,
        number: d,
        class: `
          ${events.length ? 'has-event' : ''}
          ${isToday ? 'today' : ''}
        `.trim(),
        events,
        isToday
      });
    }

    // =========================
    // 3. NEXT MONTH (PENGISI GRID)
    // =========================
    const totalCells = days.length;
    const rowsNeeded = Math.ceil(totalCells / 7);
    const targetRows = Math.min(Math.max(rowsNeeded, 5), 6);
    const targetCells = targetRows * 7;

    let nextDay = 1;
    while (days.length < targetCells) {
      days.push({
        id: id++,
        number: nextDay++,
        class: 'next-month',
        events: []
      });
    }

    return days;
  },

    
    listEvents() {
      const data = this.eventsData[this.selectedMonth];
      if (!data || !data.events) return [];

      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const list = [];

      Object.keys(data.events).forEach(day => {
        data.events[day].forEach(event => {
          const startDate = new Date(event.startDate);
          startDate.setHours(0, 0, 0, 0);
          const endDate = new Date(event.endDate);
          endDate.setHours(0, 0, 0, 0);
          
          let color = 'green';
          
          if (today > endDate) {
            color = 'red';
          } else if (today >= startDate && today <= endDate) {
            color = 'orange';
          }
          
          const duration = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
          
          list.push({
            ...event,
            day: parseInt(day),
            color: color,
            duration: duration
          });
        });
      });

      return list.sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
    },
    
    totalPages() {
      return Math.ceil(this.beritaList.length / this.perPage);
    },
    
    paginatedBerita() {
      const start = (this.currentPage - 1) * this.perPage;
      const end = start + this.perPage;
      
      return this.beritaList
        .slice(start, end)
        .map(berita => ({
          ...berita,
          formattedDate: this.formatDate(berita.date)
        }));
    },
    
    visiblePages() {
      let start = Math.max(this.currentPage - 1, 1);
      let end = Math.min(start + 2, this.totalPages);
      if (end - start < 2) {
        start = Math.max(end - 2, 1);
      }
      let pages = [];
      for (let i = start; i <= end; i++) pages.push(i);
      return pages;
    }
  },
  
  mounted() {
    this.generateMonths();
    if (this.selectedMonth) {
      const [year] = this.selectedMonth.split('-');
      this.selectedYear = parseInt(year);
    }
  },
  
  methods: {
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
    
    formatEventDate(startDate, endDate) {
      const start = new Date(startDate);
      const end = new Date(endDate);
      
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      
      const startDay = start.getDate();
      const endDay = end.getDate();
      const startMonth = monthNames[start.getMonth()];
      const endMonth = monthNames[end.getMonth()];
      const year = start.getFullYear();
      
      if (start.toDateString() === end.toDateString()) {
        return `${startDay} ${startMonth} ${year}`;
      } else if (startMonth === endMonth) {
        return `${startDay}-${endDay} ${startMonth} ${year}`;
      } else {
        return `${startDay} ${startMonth} - ${endDay} ${endMonth} ${year}`;
      }
    },

    getStatusText(color) {
      const statusMap = {
        'red': 'Sudah Berlalu',
        'orange': 'Sedang Berlangsung',
        'green': 'Akan Datang'
      };
      return statusMap[color] || '';
    },

    getDayCellClass(day) {
      if (day.events && day.events.length > 0) {
        const firstEvent = day.events[0];
        return `has-event ${firstEvent.color}`;
      }
      return '';
    },
    
    generateMonths() {
      const now = new Date();
      const currentYear = now.getFullYear();
      const currentMonth = now.getMonth() + 1;
      
      const monthNames = [
        'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
        'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
      ];
      
      const months = [];
      
      Object.keys(this.eventsData).forEach(key => {
        const [year, month] = key.split('-').map(Number);
        const monthData = this.eventsData[key];
        
        if (monthData && monthData.events && Object.keys(monthData.events).length > 0) {
          const existing = months.find(m => m.value === key);
          if (!existing) {
            months.push({
              value: key,
              label: `${monthNames[month - 1]} ${year}`
            });
          }
        }
      });
      
      months.sort((a, b) => {
        const [yearA, monthA] = a.value.split('-').map(Number);
        const [yearB, monthB] = b.value.split('-').map(Number);
        
        if (yearA !== yearB) return yearA - yearB;
        return monthA - monthB;
      });
      
      this.months = months;
      
      if (!this.selectedMonth && months.length > 0) {
        const currentKey = `${currentYear}-${currentMonth.toString().padStart(2, '0')}`;
        const currentMonthInList = months.find(m => m.value === currentKey);
        this.selectedMonth = currentMonthInList ? currentKey : months[0].value;
      }
    },

    toggleMonthSelect() {
      if (this.monthList.length === 0) return;
      this.showMonthSelect = !this.showMonthSelect;
      this.showYearSelect = false;
    },

    toggleYearSelect() {
      if (this.yearList.length === 0) return;
      this.showYearSelect = !this.showYearSelect;
      this.showMonthSelect = false;
    },

    selectMonth(monthValue) {
      if (this.selectedYear) {
        this.selectedMonth = `${this.selectedYear}-${monthValue}`;
      }
      this.showMonthSelect = false;
    },

    selectYear(year) {
      this.selectedYear = year;
      this.showYearSelect = false;
      
      const [, currentMonth] = this.selectedMonth.split('-');
      const newMonthKey = `${year}-${currentMonth}`;
      
      if (!this.eventsData[newMonthKey] || 
          !this.eventsData[newMonthKey].events || 
          Object.keys(this.eventsData[newMonthKey].events).length === 0) {
        
        if (this.monthList.length > 0) {
          this.selectedMonth = `${year}-${this.monthList[0].value}`;
        } else {
          const availableYear = this.findNearestYearWithEvents(year);
          if (availableYear) {
            this.selectedYear = availableYear;
            const firstMonth = this.getFirstMonthWithEvents(availableYear);
            if (firstMonth) {
              this.selectedMonth = `${availableYear}-${firstMonth}`;
            }
          }
        }
      } else {
        this.selectedMonth = newMonthKey;
      }
    },

    toggleView(mode) {
      this.viewMode = mode;
    },

    openEvent(event, day = null) {
      const startDate = new Date(event.startDate);
      const endDate = new Date(event.endDate);
      const duration = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1;
      
      this.activeEvent = {
        ...event,
        day: day || event.day,
        duration: duration,
      };
    },
    
    prevMonth() {
      const currentIndex = this.monthIndex;
      if (currentIndex > 0 && this.months.length > 0) {
        const prevMonth = this.months[currentIndex - 1];
        const [year] = prevMonth.value.split('-').map(Number);
        this.selectedYear = year;
        this.selectedMonth = prevMonth.value;
      }
    },

    nextMonth() {
      const currentIndex = this.monthIndex;
      if (currentIndex < this.months.length - 1 && this.months.length > 0) {
        const nextMonth = this.months[currentIndex + 1];
        const [year] = nextMonth.value.split('-').map(Number);
        this.selectedYear = year;
        this.selectedMonth = nextMonth.value;
      }
    },

    goToPage(page) {
      if (page < 1 || page > this.totalPages) return;
      this.currentPage = page;
      
      const container = this.$el?.querySelector('.berita-wrapper');
      if (container) {
        container.scrollIntoView({ behavior: 'smooth' });
      }
    },

    openBerita(berita) {
      this.activeBerita = berita;
    },

    formatEventDateForModal(startDateStr, endDateStr) {
      return this.formatEventDate(startDateStr, endDateStr);
    },
    
    findNearestYearWithEvents(startYear) {
      const years = this.yearList;
      if (years.length === 0) return null;
      
      let nearestYear = years[0];
      let minDiff = Math.abs(startYear - nearestYear);
      
      for (let i = 1; i < years.length; i++) {
        const diff = Math.abs(startYear - years[i]);
        if (diff < minDiff) {
          minDiff = diff;
          nearestYear = years[i];
        }
      }
      
      return nearestYear;
    },
    
    getFirstMonthWithEvents(year) {
      for (let month = 1; month <= 12; month++) {
        const monthStr = month.toString().padStart(2, '0');
        const key = `${year}-${monthStr}`;
        const monthData = this.eventsData[key];
        
        if (monthData && monthData.events && Object.keys(monthData.events).length > 0) {
          return monthStr;
        }
      }
      return null;
    }
  }
}
</script>









<style scoped>
/* =====================================================
   GLOBAL & RESET
===================================================== */
.berita-page-wrapper * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.berita-page-wrapper {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  background-color: #f5f5f5;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

.main-section-agenda {
  padding-top: 40px;
  padding-bottom: 60px;
  background-color: #fafdffff;
}

.main-section2-agenda {
  padding-top: 40px;
  padding-bottom: 60px;
  background-color: #f2f6fbff;
}


/* =====================================================
   HERO BANNER
===================================================== */
.berita-hero {
  background-color: #043873;
  color: white;
  padding: 50px 0;
  text-align: center;
}

.berita-hero-title {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 15px;
  letter-spacing: 2px;
}

.berita-hero-desc {
  font-size: 18px;
  line-height: 1.5;
  max-width: 1200px;
  margin: 0 auto;
  opacity: 0.95;
}

/* =====================================================
   SECTION TITLE & SUBTITLE
===================================================== */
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
  margin: 0 0 25px 0;
  text-align: center;
}

/* =====================================================
   AGENDA BOX (dulunya ACARA-BOX)
===================================================== */
.agenda-box {
  background: #ffffff;
  border-radius: 18px;
  padding: 30px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  min-height: 550px;
  display: flex;
  flex-direction: column;
}

/* =====================================================
   CALENDAR CONTROLS
===================================================== */
.calendar-controls {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 15px;
  flex-wrap: wrap;
  margin-bottom: 25px;
}

/* =====================================================
   TAB SWITCH
===================================================== */
.calendar-tabs-wrapper {
  position: relative;
  display: flex;
  background: #ffffff;
  border-radius: 8px;
  padding: 6px;
  border: 2px solid #e0e0e0;
  min-width: 280px;
  width: auto;
}

.calendar-tabs-slider {
  position: absolute;
  top: 6px;
  bottom: 6px;
  width: calc(50% - 8px);
  background: #043873;
  border-radius: 5px;
  transition: all 0.35s ease;
}

.calendar-tabs-slider.calendar {
  left: 6px;
}

.calendar-tabs-slider.list {
  left: calc(50% + 3px);
}

.calendar-tab {
  padding: 10px 20px;
  background: transparent;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  color: #333;
  position: relative;
  z-index: 2;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  flex: 1;
  min-width: 0;
  white-space: nowrap;
}

.calendar-tab.active {
  color: #ffffff;
}

.tab-text {
  display: inline-block;
  white-space: nowrap;
  overflow: visible;
  text-overflow: clip;
  max-width: none;
  width: auto;
}

.tab-icon {
  width: 25px;
  height: 25px;
  flex-shrink: 0;
  transition: filter 0.3s ease;
}

.calendar-tab .tab-icon {
  filter: brightness(0) saturate(100%) invert(25%);
}

.calendar-tab.active .tab-icon {
  filter: brightness(0) invert(1);
}

/* =====================================================
   MONTH NAVIGATOR
===================================================== */
.month-nav {
  display: flex;
  align-items: center;
  gap: 8px;
}

.month-nav-arrow {
  height: 44px;
  width: 44px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  background: transparent;
  padding: 0;
  cursor: pointer;
}

.month-nav-arrow img {
  width: 25px;
  height: 25px;
}

.month-nav-arrow:hover {
  background: #f4f6f9;
}

/* STYLE UNTUK DROPDOWN BULAN */
.month-dropdown-container {
  position: relative;
  height: 44px;
  min-width: 140px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  background: #043873;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  cursor: pointer;
}

.month-dropdown-container:hover {
  background: #ffffff;
  border: 3px solid #043873;
  color: #043873;
}

/* STYLE UNTUK DROPDOWN TAHUN */
.year-dropdown-container {
  position: relative;
  height: 44px;
  min-width: 100px;
  padding: 0 18px;
  display: flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #e0e0e0;
  border-radius: 6px;
  background: #043873;
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  cursor: pointer;
}

.year-dropdown-container:hover {
  background: #ffffff;
  border: 3px solid #043873;
  color: #043873;
}

/* DROPDOWN LIST UNTUK BULAN */
.month-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 100%;
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
  z-index: 100;
  list-style: none;
  margin: 0;
  padding: 6px 0;
  max-height: 260px;
  overflow-y: auto;
}

/* DROPDOWN LIST UNTUK TAHUN */
.year-dropdown {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  width: 100%;
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.15);
  z-index: 100;
  list-style: none;
  margin: 0;
  padding: 6px 0;
  max-height: 260px;
  overflow-y: auto;
}

.month-dropdown::-webkit-scrollbar,
.year-dropdown::-webkit-scrollbar {
  width: 6px;
}

.month-dropdown::-webkit-scrollbar-thumb,
.year-dropdown::-webkit-scrollbar-thumb {
  background: #c5c5c5;
  border-radius: 6px;
}

.month-dropdown::-webkit-scrollbar-thumb:hover,
.year-dropdown::-webkit-scrollbar-thumb:hover {
  background: #333;
}

.month-dropdown li,
.year-dropdown li {
  padding: 10px 14px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
}

.month-dropdown li:hover,
.year-dropdown li:hover {
  background: #f4f6f9;
}

.month-dropdown li.active,
.year-dropdown li.active {
  background: #043873;
  color: #ffffff;
}

/* =====================================================
   MONTH NAVIGATOR ARROW - DISABLED STATE
===================================================== */
.month-nav-arrow.disabled {
  opacity: 0.5;
  cursor: not-allowed;
  pointer-events: none;
}

.month-nav-arrow.disabled img {
  opacity: 0.5;
}

/* =====================================================
   KALENDER GRID
===================================================== */
.calendar-wrapper {
  margin-top: 0px;
  flex: 1;
  display: flex;
  flex-direction: column;
}

.calendar-header {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  margin-bottom: 10px;
  border-bottom: 2px solid #e0e0e0;
  padding-bottom: 10px;
}

.calendar-day-name {
  text-align: center;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  padding: 5px 0;
}

.calendar-grid {
  display: grid;
  grid-template-columns: repeat(7, 1fr);
  gap: 8px;
  flex: 1;
  min-height: 500px;
}

/* =====================================================
   CALENDAR CELL
===================================================== */
.calendar-cell {
  min-height: 80px;
  padding: 8px 6px 6px 6px;
  border-radius: 8px;
  background: #ffffff;
  border: 2px solid #e0e0e0;
  position: relative;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

/* Hari kosong di awal bulan */
.calendar-cell.empty {
  background: #f9fafb;
  border: 2px dashed #e5e7eb;
}

.calendar-cell.empty .day-number {
  visibility: hidden;
}

/* Hari dari bulan berikutnya */
.calendar-cell.next-month {
  background: #f8f9fa;
  border: 2px dashed #dee2e6;
  opacity: 1;
}

.calendar-cell.next-month .day-number {
  color: #adb5bd;
  font-weight: normal;
}

/* =====================================================
   HARI DENGAN EVENT - WARNA DINAMIS
===================================================== */
.calendar-cell.has-event.red {
  border-color: #dc3545;
  background: rgba(220, 53, 69, 0.05);
  box-shadow: 0 2px 4px rgba(220, 53, 69, 0.1);
}

.calendar-cell.has-event.red .day-number {
  color: #dc3545;
  font-weight: 700;
}

.calendar-cell.has-event.orange {
  border-color: #fd7e14;
  background: rgba(253, 126, 20, 0.05);
  box-shadow: 0 2px 4px rgba(253, 126, 20, 0.1);
}

.calendar-cell.has-event.orange .day-number {
  color: #fd7e14;
  font-weight: 700;
}

.calendar-cell.has-event.green {
  border-color: #28a745;
  background: rgba(40, 167, 69, 0.05);
  box-shadow: 0 2px 4px rgba(40, 167, 69, 0.1);
}

.calendar-cell.has-event.green .day-number {
  color: #28a745;
  font-weight: 700;
}

/* Hari ini dengan event */
.calendar-cell.today.has-event.red {
  border-color: #dc3545;
  background: linear-gradient(135deg, rgba(220, 53, 69, 0.1) 0%, rgba(220, 53, 69, 0.05) 100%);
  box-shadow: 0 0 0 2px rgba(220, 53, 69, 0.2);
}

.calendar-cell.today.has-event.orange {
  border-color: #fd7e14;
  background: linear-gradient(135deg, rgba(253, 126, 20, 0.1) 0%, rgba(253, 126, 20, 0.05) 100%);
  box-shadow: 0 0 0 2px rgba(253, 126, 20, 0.2);
}

.calendar-cell.today.has-event.green {
  border-color: #28a745;
  background: linear-gradient(135deg, rgba(40, 167, 69, 0.1) 0%, rgba(40, 167, 69, 0.05) 100%);
  box-shadow: 0 0 0 2px rgba(40, 167, 69, 0.2);
}

/* =====================================================
   DAY HEADER & NUMBER
===================================================== */
.day-header {
  display: flex;
  justify-content: flex-end;
  margin-bottom: 10px;
}

.day-number {
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

/* Hari ini */
.calendar-cell.today {
  background: linear-gradient(135deg, #eaf2ff 0%, #f0f7ff 100%);
}

.calendar-cell.today .day-number {
  background: #043873;
  color: #ffffff;
  padding: 4px 8px;
  border-radius: 50%;
  width: 28px;
  height: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin: -2px;
}

.calendar-cell.today.has-event .day-number {
  background: #043873;
  color: #ffffff;
}

/* =====================================================
   DAY EVENTS CONTENT
===================================================== */
.day-events {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-top: 2px;
  max-height: 55px;
}

.day-events::-webkit-scrollbar {
  width: 3px;
}

.day-events::-webkit-scrollbar-thumb {
  background: rgba(0, 0, 0, 0.2);
  border-radius: 3px;
}

/* =====================================================
   CALENDAR EVENT ITEM
===================================================== */
.calendar-event-item {
  padding: 4px 6px;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  display: flex;
  align-items: flex-start;
  min-height: 22px;
  line-height: 1.3;
  transition: transform 0.2s, opacity 0.2s;
}

.calendar-event-item:hover {
  transform: translateY(-1px);
  opacity: 0.9;
}

.event-title-text {
  width: 100%;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 16px;
  line-height: 1.3;
  text-align: left;
  display: block;
}

/* WARNA EVENT */
.calendar-event-item.red { 
  background: rgba(220, 53, 69, 0.9);
}

.calendar-event-item.orange { 
  background: rgba(253, 126, 20, 0.9);
}

.calendar-event-item.green { 
  background: rgba(40, 167, 69, 0.9);
}

/* =====================================================
   CALENDAR LEGEND
===================================================== */
.calendar-legend {
  display: flex;
  gap: 30px;
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
}

.legend-item {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 18px;
  color: #333;
}

.legend-dot {
  width: 10px;
  height: 10px;
  border-radius: 50%;
}

.legend-dot.red { background: #dc3545; }
.legend-dot.orange { background: #fd7e14; }
.legend-dot.green { background: #28a745; }

/* =====================================================
   AGENDA LIST WRAPPER (dulunya ACARA-LIST-WRAPPER)
===================================================== */
.agenda-list-wrapper {
  display: flex;
  flex-direction: column;
  flex: 1;
  height: 480px;
  min-height: 595px;
  max-height: 615px;
  overflow: hidden;
  padding-bottom: 8px;
}

/* CONTAINER SCROLL */
.agenda-list-scroll-container {
  flex: 1;
  overflow-y: auto;
  overflow-x: hidden;
  padding-right: 10px;
  height: 100%;
  max-height: 100%;
  scrollbar-width: thin;
  scrollbar-color: #c9d3e0 #f4f6f9;
}

.agenda-list-scroll-container::-webkit-scrollbar {
  width: 8px;
}

.agenda-list-scroll-container::-webkit-scrollbar-track {
  background: #f4f6f9;
  border-radius: 10px;
  margin: 4px 0;
}

.agenda-list-scroll-container::-webkit-scrollbar-thumb {
  background: #c9d3e0;
  border-radius: 10px;
  border: 2px solid #f4f6f9;
}

.agenda-list-scroll-container::-webkit-scrollbar-thumb:hover {
  background: #a8b4c5;
}

/* =====================================================
   AGENDA LIST CONTENT (dulunya ACARA-LIST-CONTENT)
===================================================== */
.agenda-list-content {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding-top: 2px;
}

/* =====================================================
   AGENDA LIST ITEM (dulunya ACARA-LIST-ITEM)
===================================================== */
.agenda-list-item {
  background: #ffffff;
  border-radius: 18px;
  padding: 22px 24px;
  border: 2px solid #e0e0e0;
  border-left: 6px solid #e0e0e0;
  cursor: pointer;
  transition: all 0.25s ease;
  min-height: 140px;
  margin-bottom: 0;
  position: relative;
}

/* Border-left berdasarkan warna status */
.agenda-list-item.red {
  border-left-color: #dc3545 !important;
}

.agenda-list-item.orange {
  border-left-color: #fd7e14 !important;
}

.agenda-list-item.green {
  border-left-color: #28a745 !important;
}

.agenda-list-item:hover {
  border-color: #bdbdbd;
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
}

/* =====================================================
   AGENDA LIST HEADER (dulunya ACARA-LIST-HEADER)
===================================================== */
.agenda-list-header {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  width: 100%;
}

/* KIRI: INDIKATOR WARNA */
.header-left {
  flex-shrink: 0;
  padding-top: 7.5px;
}

/* INDIKATOR BULAT WARNA */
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

/* TENGAH: JUDUL (FLEKSIBEL DAN PANJANG) */
.header-center {
  flex: 1;
  min-width: 0;
  padding-right: 10px;
  overflow: hidden;
}

/* JUDUL AGENDA */
.agenda-list-title {
  font-size: 18px;
  font-weight: 600;
  color: #222;
  margin: 0;
  padding: 0;
  
  /* Ini yang penting untuk 1 baris */
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  
  width: 98%;
  display: block;
  line-height: 1.4;
  max-width: 100%;
  word-wrap: normal;
}

/* KANAN: STATUS BADGE */
.header-right {
  flex-shrink: 0;
  white-space: nowrap;
}

/* BADGE STATUS */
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

/* =====================================================
   DESKRIPSI AGENDA (dulunya ACARA-LIST-DESC)
===================================================== */
.agenda-list-desc {
  font-size: 16px;
  color: #333;
  margin-bottom: 10px;
  line-height: 1.5;
  max-width: 80%;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  word-break: break-word;
}

/* =====================================================
   META DATA DAN FOOTER AGENDA
===================================================== */
.agenda-list-meta {
  display: flex;
  flex-wrap: nowrap;
  gap: 30px;
  font-size: 16px;
  color: #333;
  flex: 1;
  min-width: 0;
}

.agenda-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  flex-shrink: 1;
  min-width: 0;
}

/* PERBAIKAN KHUSUS UNTUK LOKASI */
.agenda-meta-item.location-clamp {
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 1;
  min-width: 0;
}

/* TEKS LOKASI */
.location-text {
  display: inline-block;
  overflow: hidden;
  white-space: nowrap;
  text-overflow: ellipsis;
  font-size: 16px;
  color: #333;
  max-width: 305px;
  flex: 1;
  min-width: 0;
}

.line-clamp {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.agenda-list-footer {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 12px;
  flex-wrap: nowrap;
  gap: 15px;
  min-width: 0;
}

/* =====================================================
   DETAIL LINK
===================================================== */
.detail-link {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: none;
  color: #0B1DE6;
  transition: transform 0.2s;
  flex-shrink: 0;
  white-space: nowrap;
}

.detail-link:hover {
  transform: translateX(4px);
}

.detail-link.red,
.detail-link.orange,
.detail-link.green {
  color: #0B1DE6;
}

/* =====================================================
   TIDAK ADA AGENDA (dulunya NO-EVENTS-CONTAINER)
===================================================== */
.no-agenda-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 400px;
  padding: 170px 20px;
  text-align: center;
}

.no-agenda-icon {
  width: 100px;
  height: 100px;
  margin-bottom: 5px;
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
}

/* =====================================================
   DURASI
===================================================== */
.duration-info, .duration-badge {
  background: #e3f2fd;
  color: #1565c0;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 16px;
  margin-left: 8px;
  display: inline-block;
}

/* =====================================================
   ICONS
===================================================== */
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

.detail-link:hover .arrow-icon {
  transform: translateX(3px);
}

/* =====================================================
   MODAL AGENDA 
===================================================== */
.agenda-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
}

/* HEADER MODAL DENGAN INDIKATOR KANAN ATAS */
.agenda-modal-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  position: relative;
}

/* INDIKATOR DI KANAN ATAS */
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

/* KONTEN MODAL DENGAN SCROLLBAR */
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

.agenda-modal-content::-webkit-scrollbar {
  width: 8px;
}

.agenda-modal-content::-webkit-scrollbar-track {
  background: #f4f6f9;
  border-radius: 10px;
  margin: 4px 0;
}

.agenda-modal-content::-webkit-scrollbar-thumb {
  background: #c9d3e0;
  border-radius: 10px;
  border: 2px solid #f4f6f9;
}

.agenda-modal-content::-webkit-scrollbar-thumb:hover {
  background: #a8b4c5;
}

/* JUDUL AGENDA DI TENGAH */
.agenda-modal-title {
  font-size: 30px;
  color: #000000;
  font-weight: 600;
  text-align: center;
  margin: 5px 0 20px 0;
  padding-top: 15px;
  width: 100%;
}

.agenda-modal-desc-wrapper {
  margin-bottom:18px;
}

.agenda-modal-desc-label {
  display: block;
  font-size: 16px;
  font-weight: 600;
  color: #333;
  margin-bottom: 5px;
}

.agenda-modal-desc {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  margin: 0;
  text-align: justify;
  text-justify: inter-word;
}

.agenda-modal-meta {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-bottom: 0px;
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
  margin-bottom: 6px;
}

.agenda-meta-value {
  font-size: 16px;
  color: #333;
  text-align: justify;
  text-justify: inter-word;
}

.agenda-modal-extra {
  margin-top: 25px;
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


/* =====================================================
   BERITA CONTENT WRAPPER
===================================================== */
.berita-content {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
  width: 100%;
  margin-bottom: 0;
}

.berita-wrapper {
  display: flex;
  flex-direction: column;
  min-height: 500px;
  margin-bottom: 30px;
}

/* =====================================================
   BERITA KELURAHAN GRID
===================================================== */
.berita-item {
  background-color: #fff;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
  overflow: hidden;
  display: flex;
  flex-direction: column;
  box-shadow: 0 5px 15px rgba(0,0,0,0.08);
  transition: transform 0.3s, box-shadow 0.3s;
  cursor: pointer;
}

.berita-item:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 20px rgba(0,0,0,0.12);
}

.berita-item-img {
  height: 200px;
  background-color: #ffffffff;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
}

.berita-item-img img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform 0.3s;
}

.berita-item:hover .berita-item-img img {
  transform: scale(1.05);
}

.berita-item-content {
  padding: 20px;
  display: flex;
  flex-direction: column;
  flex: 1;
}

.berita-item-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin-bottom: 10px;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.berita-item-excerpt {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  margin-bottom: 15px;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;

  
}

.berita-item-footer {
  margin-top: auto;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.berita-item-date {
  font-size: 14px;
  color: #333;
  display: flex;
  align-items: center;
  gap: 5px;
}

/* =====================================================
   BERITA TIDAK ADA / KOSONG
===================================================== */
.no-berita-container {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  height: 100%;
  min-height: 500px;
  padding: 60px 20px;
  text-align: center;
  width: 100%;
  background: #ffffff;
  border-radius: 15px;
  border: 2px solid #e0e0e0;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 30px;
}

.no-berita-icon {
  width: 100px;
  height: 100px;
  margin-bottom: 5px;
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

/* =====================================================
   MODAL BERITA
===================================================== */
.berita-modal {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.45);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 999;
  padding: 20px;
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

.berita-modal-content::-webkit-scrollbar {
  width: 6px;
}

.berita-modal-content::-webkit-scrollbar-thumb {
  background: #c9d3e0;
  border-radius: 6px;
}

.berita-modal-content::-webkit-scrollbar-thumb:hover {
  background: #a8b3c5;
}

.berita-modal-title {
  font-size: 30px;
  font-weight: 600;
  color: #000000ff;
  text-align: center;
  margin-bottom: 15px;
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

.berita-modal-desc {
  font-size: 16px;
  color: #333;
  line-height: 1.6;
  text-align: justify;
  margin: 0;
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

.berita-meta-value {
  font-size: 16px;
  color: #333;
}

.berita-meta-label {
  font-size: 16px;
  font-weight: 600;
  color: #333;
  white-space: nowrap;
}


/* =====================================================
   PAGINATION
===================================================== */
.pagination-wrapper {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  margin-top: 25px;
}

.pagination-btn {
  width: 40px;
  height: 40px;
  border: 2px solid #e0e0e0;
  border-radius: 5px;
  background-color: #fff;
  display: flex;
  justify-content: center;
  align-items: center;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s;
}

.pagination-btn:hover {
  border-color: #003d82;
  color: #003d82;
}

.pagination-btn.active {
  background-color: #003d82;
  color: #fff;
  border-color: #003d82;
}

.pagination-btn.prev img,
.pagination-btn.next img {
  width: 25px;
  height: 25px;
}

.pagination-btn.invisible {
  visibility: hidden;
}

/* =====================================================
   SHARED MODAL STYLES
===================================================== */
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














/* =====================================================
   RESPONSIVE BREAKPOINTS
===================================================== */

/* Untuk layar di bawah 1200px */
@media (max-width: 1200px) {
  .agenda-box {
    padding: 25px;
  }
  
  .berita-content {
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
  }
}

/* UNTUK LAYAR DI BAWAH 1000px - PERBAIKAN LIHAT DETAIL */
@media (max-width: 1000px) {
  /* Perbaikan khusus untuk footer agenda list */
  .agenda-list-footer {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 15px !important;
  }
  
  .agenda-list-meta {
    width: 100%;
    flex-direction: column;
    gap: 12px;
  }
  
  .agenda-meta-item {
    width: 100%;
    justify-content: flex-start;
  }
  
  .detail-link {
    align-self: flex-end !important;
    margin-top: 10px;
    width: 100%;
    justify-content: flex-end;
  }
  
  .location-text {
    max-width: 100%;
  }
  
  /* TAMBAHKAN: Calendar controls tetap horizontal di 1000px */
  .calendar-controls {
    flex-direction: row !important;
    justify-content: space-between !important;
    align-items: center !important;
    gap: 15px !important;
  }
  
  .calendar-tabs-wrapper {
    min-width: 250px !important;
  }
  
  .month-nav {
    margin: 0 !important;
  }
}

/* Untuk layar di bawah 992px */
@media (max-width: 992px) {
  .calendar-controls {
    flex-direction: row !important; /* Tetap horizontal */
    justify-content: space-between !important; /* Kiri-kanan */
    align-items: center !important;
    gap: 15px;
  }
  
  .calendar-tabs-wrapper {
    order: 1; /* Tab di kiri */
    margin: 0 !important;
  }
  
  .month-nav {
    order: 2; /* Month-nav di kanan */
    margin: 0 !important;
    display: flex;
    gap: 8px;
  }
  
  /* Pastikan footer tetap column di bawah 992px */
  .agenda-list-footer {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 15px !important;
  }
  
  .agenda-list-meta {
    flex-direction: column;
    gap: 15px;
    width: 100%;
  }
  
  .agenda-meta-item {
    width: 100%;
  }
  
  .detail-link {
    align-self: flex-end !important;
    margin-top: 5px;
  }
}

/* UNTUK LAYAR DI BAWAH 850px - PENYESUAIAN SEBELUM 768px */
@media (max-width: 850px) {
  /* Mulai penyesuaian layout sebelum benar-benar ke mobile */
  .calendar-tabs-wrapper {
    min-width: 220px !important;
  }
  
  .tab-text {
    font-size: 14px !important;
    white-space: normal;
  }
  
  .calendar-tab {
    padding: 8px 15px !important;
  }
  
  .month-nav-label {
    min-width: 150px;
    font-size: 14px !important;
    padding: 0 12px;
  }
  
  .month-nav-arrow {
    width: 40px;
    height: 40px;
  }
}

/* UNTUK LAYAR DI BAWAH 768px - POIN UTAMA */
@media (max-width: 768px) {
  /* 1. Perkecil teks dari 18 jadi 16 dan 16 jadi 14 */
  .berita-hero-title {
    font-size: 26px !important;
  }
  
  .berita-hero-desc {
    font-size: 16px !important;
  }
  
  .section-title {
    font-size: 26px !important;
  }
  
  .section-subtitle {
    font-size: 16px !important;
  }
  
  .calendar-tab {
    font-size: 14px !important;
  }
  
  .tab-text {
    font-size: 14px !important;
  }
  
  .month-nav-label {
    font-size: 14px !important;
    min-width: 160px;
    padding: 0 15px;
  }
  
  .agenda-list-title {
    font-size: 16px !important;
  }
  
  .agenda-list-desc,
  .agenda-meta-item,
  .location-text,
  .detail-link {
    font-size: 14px !important;
  }
  
  .calendar-day-name,
  .day-number,
  .event-title-text,
  .legend-item {
    font-size: 14px !important;
  }
  
  .berita-item-title {
    font-size: 16px !important;
  }
  
  .berita-item-excerpt,
  .berita-item-date {
    font-size: 14px !important;
  }
  
  .berita-modal-title {
    font-size: 24px !important;
  }
  
  .berita-modal-desc {
    font-size: 14px !important;
  }
  
  .agenda-modal-title {
    font-size: 24px !important;
  }
  
  .agenda-modal-desc,
  .agenda-meta-label,
  .agenda-meta-value {
    font-size: 14px !important;
  }
  
  /* 2. Hilangkan mode kalender dan toggle ketika di bawah 768px */
  .calendar-tabs-wrapper {
    display: none !important;
  }
  
  .calendar-wrapper {
    display: none !important;
  }
  
  /* 3. Pastikan hanya mode list yang tampil */
  .agenda-list-wrapper {
    display: flex !important;
    opacity: 1 !important;
    visibility: visible !important;
    min-height: 500px;
    max-height: 550px;
  }
  
  /* 4. JUDUL DAN DROPDOWN SEJAJAR - BARU TURUN DI SINI (768px) */
  .calendar-controls {
    position: relative;
    padding-top: 0 !important;
    display: flex !important;
    flex-direction: row !important;
    justify-content: space-between !important;
    align-items: center !important;
    margin-bottom: 20px;
    padding-bottom: 15px;
    border-bottom: 2px solid #e0e0e0;
    flex-wrap: nowrap;
  }
  
  /* Judul dari pseudo-element */
  .calendar-controls::before {
    content: "Daftar Agenda";
    position: static !important;
    font-size: 20px;
    font-weight: 600;
    color: #333;
    display: block !important;
    margin: 0 !important;
    padding: 0 !important;
    border: none !important;
    width: auto !important;
    white-space: nowrap;
    margin-right: 15px;
  }
  
  /* Atur month-nav agar tetap di samping judul */
  .month-nav {
    margin: 0 !important;
    display: flex;
    gap: 8px;
    flex-shrink: 0;
  }
  
  /* 5. Atur ulang layout untuk mobile */
  .agenda-box {
    padding: 20px;
  }
  
  .agenda-list-item {
    padding: 18px 20px;
  }
  
  /* PERBAIKAN KHUSUS: Footer agenda list */
  .agenda-list-footer {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 15px !important;
    margin-top: 15px;
  }
  
  .agenda-list-meta {
    flex-direction: column;
    gap: 12px;
    width: 100%;
  }
  
  .agenda-meta-item {
    width: 100%;
    justify-content: flex-start;
  }
  
  .detail-link {
    align-self: flex-end !important;
    width: auto;
    margin-top: 5px;
  }
  
  /* 6. Responsif grid berita */
  .berita-content {
    grid-template-columns: 1fr !important;
    gap: 20px;
  }
  
  .berita-item-img {
    height: 180px;
  }
  
  /* 7. Responsif modal */
  .agenda-modal-content {
    padding: 25px 30px;
    margin: 15px;
  }
  
  .berita-modal-content {
    padding: 30px;
    margin: 15px;
  }
}

/* UNTUK LAYAR DI BAWAH 650px - PENYESUAIAN SETELAH 768px */
@media (max-width: 650px) {
  /* Ketika layar semakin kecil, baru atur ulang layout */
  .calendar-controls {
    flex-direction: column !important;
    align-items: flex-start !important;
    gap: 15px !important;
  }
  
  .calendar-controls::before {
    width: 100%;
    margin-bottom: 5px;
    margin-right: 0;
  }
  
  .month-nav {
    width: 100%;
    justify-content: space-between;
  }
  
  .month-nav-label {
    flex-grow: 1;
    text-align: center;
  }
}

/* UNTUK LAYAR DI BAWAH 525px - LEBIH KECIL LAGI */
@media (max-width: 525px) {
  /* Di sini ukuran teks TIDAK diperkecil lagi, tetap seperti di 768px */
  
  /* Layout lebih kompak untuk layar kecil */
  .agenda-box {
    padding: 15px;
  }
  
  .agenda-list-item {
    padding: 15px 18px;
  }
  
  .agenda-list-header {
    flex-wrap: wrap;
    gap: 8px;
  }
  
  .header-center {
    order: -1;
    width: 100%;
    margin-bottom: 8px;
  }
  
  .header-left,
  .header-right {
    align-self: flex-start;
  }
  
  .status-badge {
    font-size: 11px !important;
    padding: 3px 8px;
  }
  
  .agenda-list-desc {
    max-width: 100%;
    -webkit-line-clamp: 2;
  }
  
  /* Perbaikan layout meta untuk mobile kecil */
  .agenda-list-meta {
    gap: 10px;
  }
  
  .agenda-meta-item {
    font-size: 13px !important;
  }
  
  .location-text {
    max-width: 200px;
  }
  
  /* Month navigator lebih kompak */
  .month-nav {
    width: 100%;
    justify-content: space-between;
  }
  
  .month-nav-label {
    min-width: 140px;
    font-size: 13px !important;
  }
  
  .month-nav-arrow {
    width: 40px;
    height: 40px;
  }
  
  /* PERBAIKAN: Detail link di mobile kecil */
  .detail-link {
    align-self: stretch !important;
    justify-content: right;
    text-align: right;
    padding: 8px;
    border-radius: 6px;
    margin-top: 0px;
  }
  
  /* Modal lebih kecil */
  .agenda-modal-content,
  .berita-modal-content {
    padding: 20px;
  }
  
  .modal-close-btn {
    padding: 12px;
  }
}

/* Untuk layar sangat kecil di bawah 400px */
@media (max-width: 400px) {
  .berita-hero {
    padding: 30px 0;
  }
  
  .calendar-controls::before {
    font-size: 18px !important;
  }
  
  .agenda-meta-item {
    font-size: 12px !important;
  }
  
  .detail-link {
    font-size: 13px !important;
    padding: 6px;
  }
  
  .month-nav-label {
    min-width: 130px;
    font-size: 12px !important;
  }
}

</style>

