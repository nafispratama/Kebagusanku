<template>
  <div class="profil-kelurahan-wrapper">

    <!-- ==============================================================
         HERO BANNER
    =============================================================== -->
    <section class="profil-hero">
      <div class="main-container">
        <h1 class="profil-hero-title">PROFIL KELURAHAN</h1>
        <p class="profil-hero-desc">
          Gambaran umum Kelurahan yang mencakup sejarah, visi misi, struktur organisasi, serta galeri pegawai
        </p>
      </div>
    </section>

    <!-- ==============================================================
         KANTOR KELURAHAN - SLIDESHOW
    =============================================================== -->
    <section id="kantor-kelurahan" class="kantor-section">
      <div class="main-container">
        <div class="kantor-image-wrapper">
          
          <!-- SLIDESHOW CONTAINER -->
          <div class="kantor-slideshow">
            <!-- SLIDE 1 -->
            <div class="slide fade" v-if="currentSlide === 0">
              <img
                src="@/assets/icons-profil-kelurahan/foto-kelurahan-1.jpg"
                alt="Kantor Kelurahan Kebagusan - Tampak Depan"
                class="kantor-image"
              />
              <div class="slide-caption">Tampak Depan Kantor Kelurahan</div>
            </div>
            
            <!-- SLIDE 2 -->
            <div class="slide fade" v-if="currentSlide === 1">
              <img
                src="@/assets/icons-profil-kelurahan/foto-kelurahan-2.jpg"
                alt="Kantor Kelurahan Kebagusan - Ruang Pelayanan"
                class="kantor-image"
              />
              <div class="slide-caption">Ruang Pelayanan Masyarakat</div>
            </div>
            
            <!-- SLIDE 3 -->
            <div class="slide fade" v-if="currentSlide === 2">
              <img
                src="@/assets/icons-profil-kelurahan/foto-kelurahan-3.jpg"
                alt="Kantor Kelurahan Kebagusan - Ruang Rapat"
                class="kantor-image"
              />
              <div class="slide-caption">Ruang Rapat Kelurahan</div>
            </div>
            
            <!-- SLIDE 4 -->
            <div class="slide fade" v-if="currentSlide === 3">
              <img
                src="@/assets/icons-profil-kelurahan/foto-kelurahan-4.jpg"
                alt="Kantor Kelurahan Kebagusan - Taman"
                class="kantor-image"
              />
              <div class="slide-caption">Taman Kantor Kelurahan</div>
            </div>
            
            <!-- SLIDE 5 -->
            <div class="slide fade" v-if="currentSlide === 4">
              <img
                src="@/assets/icons-profil-kelurahan/foto-kelurahan-5.jpg"
                alt="Kantor Kelurahan Kebagusan - Perpustakaan"
                class="kantor-image"
              />
              <div class="slide-caption">Perpustakaan Kelurahan</div>
            </div>

            <!-- NAVIGATION ARROWS (HANYA ICON TANPA BACKGROUND) -->
            <button class="nav-arrow prev" @click="changeSlide(-1)">
              <img src="@/assets/icons-profil-kelurahan/navigasi-kiri.svg" alt="Previous" />
            </button>
            <button class="nav-arrow next" @click="changeSlide(1)">
              <img src="@/assets/icons-profil-kelurahan/navigasi-kanan.svg" alt="Next" />
            </button>

            <!-- DOTS INDICATORS -->
            <div class="dots-container">
              <span 
                v-for="(slide, index) in 5" 
                :key="index"
                class="dot"
                :class="{ active: currentSlide === index }"
                @click="currentSlide = index"
              ></span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         SEJARAH
    =============================================================== -->
    <section id="sejarah" class="sejarah-section">
      <div class="main-container">
        <div class="sejarah-box">
          <div class="sejarah-header">
            <h2 class="sejarah-title">SEJARAH</h2>
          </div>
          <div class="sejarah-content">
            <p>Sejarah mengenai awal mula terbentuk Kelurahan Kebagusan tidak dapat dipastikan dengan akurat, 
              namun menurut para Pengganti Kelurahan (Lurah) sejak dahulu sampai dengan sekarang, 
              Dinas Kelurahan Kebagusan mengalami perpindahan lokasi sebelum ditempatkan 
              dengan alokasi seperti sekarang.</p>
            <p>Pada awalnya Kelurahan Kebagusan terletak di wilayah yang sekarang dikenal sebagai 
              Jalan Perintis Kemerdekaan. Pada tahun 1950-an, daerah tersebut masih berupa sawah 
              dan kebun yang tidak berpenghuni karena terisolasi dan belum berkembang.</p>
            <p>Pada tahun 1970-an, saat wilayah Kebagusan mulai berkembang dan ramai, kantor Kelurahan 
              dipindahkan ke lokasi yang lebih strategis di Jalan Kebagusan Raya. 
              Pada tahun 1985, dibangunlah kantor Kelurahan permanen di lokasi saat ini, 
              dengan fasilitas yang lebih memadai untuk melayani masyarakat.</p>
            <p>Nama "Kebagusan" sendiri diyakini berasal dari kata "Bagus", yang menggambarkan 
              keindahan alam wilayah tersebut pada masa itu. Seiring dengan bertambahnya penduduk 
              dan perkembangan zaman, wilayah Kebagusan berkembang menjadi kawasan pemukiman padat 
              namun tetap mempertahankan nilai kekeluargaan masyarakatnya.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         VISI DAN MISI
    =============================================================== -->
    <section id="visi-misi" class="visi-misi-section">
      <div class="main-container">
        <div class="visi-misi-grid">
          <!-- Visi -->
          <div class="visi-box">
            <div class="vm-header">
              <h3 class="vm-title">VISI</h3>
            </div>
            <div class="visi-content">
              <p>Terwujudnya Kelurahan Kebagusan yang maju, sejahtera, dan berkeadilan</p>
            </div>
          </div>
          <!-- Misi -->
          <div class="misi-box">
            <div class="vm-header">
              <h3 class="vm-title">MISI</h3>
            </div>
            <div class="visi-content">
              <ol class="misi-list">
                <li>Meningkatkan kualitas sumber daya manusia yang berilmu pengetahuan dan teknologi</li>
                <li>Mewujudkan infrastruktur berkualitas dengan tetap menjaga kelestarian lingkungan</li>
                <li>Meningkatkan perekonomian masyarakat melalui pemberdayaan UMKM</li>
                <li>Mewujudkan tata kelola pemerintahan yang baik, bersih, dan melayani</li>
                <li>Meningkatkan kualitas kesehatan masyarakat</li>
                <li>Memperkuat nilai-nilai keagamaan dan budaya lokal</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         STRUKTUR ORGANISASI
    =============================================================== -->
    <section id="struktur-organisasi" class="struktur-section">
      <div class="main-container">
        <div class="vm-blue-white-box">
          <div class="vm-box-header">
            <h2 class="struktur-box-title">STRUKTUR ORGANISASI</h2>
          </div>
          <div class="struktur-box-content">
            <div class="struktur-chart">
              <!-- LEVEL 1 -->
              <div class="struktur-level level-1">
                <div class="struktur-card">
                  <div class="card-title">LURAH</div>
                  <div class="card-name">Rudi Budijanto, S.,F.</div>
                </div>
              </div>
              <!-- LEVEL 2 -->
              <div class="struktur-level level-2">
                <div class="struktur-card">
                  <div class="card-title">PUSKESMAS KELURAHAN</div>
                  <div class="card-name">Sugeng Hariyanto, SKM.</div>
                </div>
                <div class="struktur-card">
                  <div class="card-title">SATLAK DUKCAPIL</div>
                  <div class="card-name">Moch. Adnan, SIP.</div>
                </div>
                <div class="struktur-card">
                  <div class="card-title">SEKRETARIS KELURAHAN</div>
                  <div class="card-name">Mansur, S., Spd.</div>
                </div>
                <div class="struktur-card">
                  <div class="card-title">KANIT PTSP</div>
                  <div class="card-name">Khairunisa, S.,Si.</div>
                </div>
                <div class="struktur-card">
                  <div class="card-title">SATGAS POL PP</div>
                  <div class="card-name">Soetrisno</div>
                </div>
              </div>
              <!-- LEVEL 3 -->
              <div class="struktur-level level-3">
                <div class="struktur-card">
                  <div class="card-title">PL.T SIE PEMERINTAHAN</div>
                  <div class="card-name">Asmi</div>
                </div>
                <div class="struktur-card">
                  <div class="card-title">PL.T SIE EKONOMI DAN PEMBANGUNAN</div>
                  <div class="card-name">Ida Rosanti</div>
                </div>
                <div class="struktur-card">
                  <div class="card-title">SIE KESEJAHTERAAN RAKYAT</div>
                  <div class="card-name">Yuningsih</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- ==============================================================
         GALERI PEGAWAI DENGAN FOTO JPG
    =============================================================== -->
    <section id="galeri-pegawai" class="pegawai-section">
      <div class="main-container">
        <div class="pegawai-blue-white-box">
          <div class="pegawai-box-header">
            <h2 class="pegawai-box-title">GALERI PEGAWAI</h2>
          </div>
          <div class="pegawai-box-content">
            <div class="pegawai-scroll-wrapper">
              <!-- TOMBOL KIRI (TANPA BACKGROUND) -->
              <button class="nav-icon scroll-btn" :class="{ hidden: !canScrollLeft }" @click="scrollLeft">
                <img src="@/assets/icons-profil-kelurahan/navigasi-kiri.svg" alt="Kiri" />
              </button>

              <!-- GALERI PEGAWAI DENGAN FOTO JPG -->
              <div ref="pegawaiScroll" class="pegawai-scroll">
                <!-- LURAH -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Lurah Kebagusan" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">LURAH</h4>
                    <p class="pegawai-position">Rudi Budijanto, S.,F.</p>
                  </div>
                </div>
                
                <!-- SEKRETARIS -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Sekretaris Kelurahan" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">SEKRETARIS KELURAHAN</h4>
                    <p class="pegawai-position">Mansur, S., Spd.</p>
                  </div>
                </div>
                
                <!-- PUSKESMAS -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Puskesmas Kelurahan" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">PUSKESMAS KELURAHAN</h4>
                    <p class="pegawai-position">Sugeng Hariyanto, SKM.</p>
                  </div>
                </div>
                
                <!-- SATLAK DUKCAPIL -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Satlak Dukcapil" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">SATLAK DUKCAPIL</h4>
                    <p class="pegawai-position">Moch. Adnan, SIP.</p>
                  </div>
                </div>
                
                <!-- KANIT PTSP -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Kanit PTSP" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">KANIT PTSP</h4>
                    <p class="pegawai-position">Khairunisa, S.,Si.</p>
                  </div>
                </div>
                
                <!-- SATGAS POL PP -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Satgas Pol PP" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">SATGAS POL PP</h4>
                    <p class="pegawai-position">Soetrisno</p>
                  </div>
                </div>
                
                <!-- PL.T SIE PEMERINTAHAN -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Pl.T Sie Pemerintahan" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">PL.T SIE PEMERINTAHAN</h4>
                    <p class="pegawai-position">Asmi</p>
                  </div>
                </div>
                
                <!-- PL.T SIE EKONOMI -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Pl.T Sie Ekonomi" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">PL.T SIE EKONOMI</h4>
                    <p class="pegawai-position">Ida Rosanti</p>
                  </div>
                </div>
                
                <!-- SIE KESEJAHTERAAN -->
                <div class="pegawai-card">
                  <div class="pegawai-photo">
                    <img src="@/assets/icons-profil-kelurahan/foto-orang.jpg" alt="Sie Kesejahteraan" class="pegawai-img" />
                  </div>
                  <div class="pegawai-info">
                    <h4 class="pegawai-name">SIE KESEJAHTERAAN</h4>
                    <p class="pegawai-position">Yuningsih</p>
                  </div>
                </div>
              </div>

              <!-- TOMBOL KANAN (TANPA BACKGROUND) -->
              <button class="nav-icon scroll-btn" :class="{ hidden: !canScrollRight }" @click="scrollRight">
                <img src="@/assets/icons-profil-kelurahan/navigasi-kanan.svg" alt="Kanan" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>

  </div>
</template>

<script>
export default {
  name: 'ProfilKelurahanPage',

  data() {
    return {
      // Data untuk slideshow kantor kelurahan
      currentSlide: 0,
      totalSlides: 5,
      slideInterval: null,
      
      // Data untuk galeri pegawai
      canScrollLeft: false,
      canScrollRight: true,
      isScrolling: false
    }
  },

  mounted() {
    // Start slideshow otomatis
    this.startSlideshow();
    
    // Setup scroll untuk galeri pegawai
    const el = this.$refs.pegawaiScroll;
    this.updateScrollState();
    el.addEventListener('scroll', this.updateScrollState);
    
    // Hentikan slideshow saat komponen tidak aktif
    window.addEventListener('blur', this.stopSlideshow);
    window.addEventListener('focus', this.startSlideshow);
  },

  beforeUnmount() {
    // Bersihkan interval
    if (this.slideInterval) {
      clearInterval(this.slideInterval);
    }
    
    // Hapus event listener
    window.removeEventListener('blur', this.stopSlideshow);
    window.removeEventListener('focus', this.startSlideshow);
  },

  methods: {
    // ===== METHODS SLIDESHOW KANTOR =====
    changeSlide(n) {
      this.currentSlide = (this.currentSlide + n + this.totalSlides) % this.totalSlides;
      this.restartSlideshow();
    },
    
    startSlideshow() {
      this.stopSlideshow(); // Hentikan yang lama dulu
      this.slideInterval = setInterval(() => {
        this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
      }, 5000); // Ganti slide setiap 5 detik
    },
    
    stopSlideshow() {
      if (this.slideInterval) {
        clearInterval(this.slideInterval);
        this.slideInterval = null;
      }
    },
    
    restartSlideshow() {
      this.stopSlideshow();
      this.startSlideshow();
    },

    // ===== METHODS GALERI PEGAWAI =====
    scrollLeft() {
      if (this.isScrolling) return;
      this.isScrolling = true;
      this.$refs.pegawaiScroll.scrollLeft -= 300;
      setTimeout(() => {
        this.isScrolling = false;
      }, 200);
    },

    scrollRight() {
      if (this.isScrolling) return;
      this.isScrolling = true;
      this.$refs.pegawaiScroll.scrollLeft += 300;
      setTimeout(() => {
        this.isScrolling = false;
      }, 200);
    },

    updateScrollState() {
      const el = this.$refs.pegawaiScroll;
      this.canScrollLeft = el.scrollLeft > 0;
      this.canScrollRight = el.scrollLeft + el.clientWidth < el.scrollWidth - 1;
    }
  }
}
</script>

<style scoped>
/* ==============================================================
   RESET & GLOBAL STYLES
=============================================================== */
.profil-kelurahan-wrapper * {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

.profil-kelurahan-wrapper {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #333;
  background-color: #f5f5f5;
  line-height: 1.6;
}

.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* ==============================================================
   HERO BANNER
=============================================================== */
.profil-hero {
  background-color: #043873;
  color: white;
  padding: 50px 0;
  text-align: center;
}

.profil-hero-title {
  font-size: 30px;
  font-weight: bold;
  margin-bottom: 15px;
  letter-spacing: 2px;
}

.profil-hero-desc {
  font-size: 18px;
  line-height: 1.5;
  max-width: 1200px;
  margin: 0 auto;
  opacity: 0.95;
}

/* ==============================================================
   KANTOR KELURAHAN - SLIDESHOW
=============================================================== */
.kantor-section {
  padding: 50px 0;
  background-color: #fafdffff;
}

.kantor-image-wrapper {
  position: relative;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 5px 30px rgba(0,0,0,0.15);
  border: 2px solid #e0e0e0;
}

/* SLIDESHOW STYLES */
.kantor-slideshow {
  position: relative;
  width: 100%;
  height: 500px;
}

.slide {
  display: block;
  width: 100%;
  height: 100%;
  position: relative;
}

.kantor-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

/* SLIDE CAPTION - DI ATAS KANAN */
.slide-caption {
  position: absolute;
  top: 25px;
  right: 25px;
  background: #043873;
  color: white;
  padding: 12px 25px;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  border-radius: 5px;
  backdrop-filter: blur(5px);
  z-index: 20;
  line-height: 1.4;
  letter-spacing: 0.5px;
  animation: fadeInRight 0.5s ease-out;
  white-space: nowrap;
  max-width: 300px;
  min-width: 200px;
  text-align: center;
}

/* Efek animasi untuk caption */
@keyframes fadeInRight {
  from {
    opacity: 0;
    transform: translateX(30px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}

/* Efek overlay untuk meningkatkan keterbacaan */
.slide::after {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: linear-gradient(
    to bottom,
    rgba(0, 0, 0, 0.2) 0%,
    rgba(0, 0, 0, 0.1) 30%,
    rgba(0, 0, 0, 0.1) 70%,
    rgba(0, 0, 0, 0.2) 100%
  );
  z-index: 1;
  pointer-events: none;
}

/* NAVIGATION ARROWS - TANPA BACKGROUND (HANYA ICON) */
.nav-arrow {
  cursor: pointer;
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  width: 60px;
  height: 60px;
  background: transparent !important; /* Tidak ada background */
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s ease;
  user-select: none;
  z-index: 20;
  opacity: 1;
  padding: 0;
}

.nav-arrow:hover {
  opacity: 1;
  transform: translateY(-50%) scale(1.2);
}

.nav-arrow img {
  width: 80px !important;
  height: 80px !important;
  filter: brightness(0) invert(1); /* Icon putih */
}

.prev {
  left: 30px;
}

.next {
  right: 30px;
}

/* DOTS INDICATORS */
.dots-container {
  position: absolute;
  bottom: 25px;
  left: 0;
  right: 0;
  text-align: center;
  z-index: 20;
}

.dot {
  cursor: pointer;
  height: 14px;
  width: 14px;
  margin: 0 8px;
  background-color: rgba(255, 255, 255, 0.5);
  border-radius: 50%;
  display: inline-block;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.dot.active {
  background-color: white;
  transform: scale(1.2);
  border-color: rgba(255, 255, 255, 0.8);
}

.dot:hover {
  background-color: white;
  transform: scale(1.1);
}

/* ==============================================================
   SEJARAH
=============================================================== */
.sejarah-section {
  padding: 50px 0;
  background-color: #f2f6fbff;
}

.sejarah-box {
  background: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.08);
  border: 2px solid #e0e0e0;
}

.sejarah-header {
  background: #043873;
  padding: 10px 20px;
  text-align: center;
}

.sejarah-title {
  color: #ffffff;
  margin: 0;
  font-size: 30px;
  font-weight: 600;
}

.sejarah-content {
  padding: 20px 35px;
  color: #333;
  line-height: 1.8;
  font-size: 16px;
  text-align: justify;
}

.sejarah-content p {
  margin-bottom: 15px;
}

/* ==============================================================
   VISI & MISI
=============================================================== */
.visi-misi-section {
  padding: 50px 0;
  background-color: #fafdffff;
}

.visi-misi-grid {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 25px;
}

.visi-box,
.misi-box {
  background-color: white;
  border-radius: 10px;
  overflow: hidden;
  box-shadow: 0 2px 15px rgba(0,0,0,0.08);
  border: 2px solid #e0e0e0;
}

.vm-header {
  background-color: #043873;
  padding: 10px 20px;
  text-align: center;
}

.vm-title {
  color: white;
  font-size: 30px;
  font-weight: 600;
  text-align: center;
}

.visi-content {
  padding: 20px 35px;
  color: #333;
  font-size: 16px;
  line-height: 1.8;
  display: flex;
  flex-direction: column;
  justify-content: center; 
  align-items: center;    
}

.visi-content p {
  margin-bottom: 15px;
}

.misi-list {
  font-size: 16px;
  line-height: 2;
  color: #333;
  padding-left: 20px;
  margin: 0;
}

.misi-list li {
  margin-bottom: 10px;
  padding-left: 5px;
}

/* ==============================================================
   STRUKTUR ORGANISASI
=============================================================== */
.struktur-section {
  padding: 50px 0;
  background-color: #f2f6fbff;
}

.vm-blue-white-box {
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
}

.vm-box-header {
  background-color: #043873;
  padding: 10px 20px;
  text-align: center;
}

.struktur-box-title {
  color: white;
  font-size: 30px;
  font-weight: 600;
  margin: 0;
}

.struktur-box-content {
  padding: 40px 30px;
  text-align: center;
}

.struktur-chart {
  display: flex;
  flex-direction: column;
  gap: 35px;
}

.struktur-level {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 22px;
}

.struktur-card {
  background: #ffffff;       
  border: 1px solid #000000;
  padding: 18px 20px;
  border-radius: 10px;
  min-width: 150px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0,0,0,0.08);
  transition: transform 0.3s ease;
}

.struktur-card:hover {
  transform: translateY(-5px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

.card-title {
  font-weight: 600;
  margin-bottom: 4px;
  font-size: 16px;
  color: #043873;
}

.card-name {
  font-size: 16px;
  color: #333;
}

/* ==============================================================
   GALERI PEGAWAI
=============================================================== */
.pegawai-section {
  padding: 50px 0 60px;
  background-color: #fafdffff;
}

.pegawai-blue-white-box {
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  overflow: hidden;
}

.pegawai-box-header {
  background-color: #043873;
  padding: 10px 20px;
  text-align: center;
  user-select: none;
}

.pegawai-box-title {
  color: #ffffff;
  font-size: 30px;
  font-weight: 600;
  margin: 0;
  user-select: none;
}

.pegawai-box-content {
  padding: 25px 20px 30px;
}

.pegawai-scroll-wrapper {
  display: flex;
  align-items: center;
  gap: 15px;
}

.pegawai-scroll {
  flex: 1;
  display: flex;
  gap: 25px;
  padding: 10px 0;
  overflow-x: auto;
  scroll-behavior: smooth;
  scroll-snap-type: x mandatory;
  -webkit-overflow-scrolling: touch;
  overscroll-behavior: contain;
}

.pegawai-scroll::-webkit-scrollbar {
  display: none;
}

/* CARD PEGAWAI */
.pegawai-card {
  min-width: 210px;
  max-width: 210px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  background-color: #ffffff;
  border-radius: 10px;
  overflow: hidden;
  scroll-snap-align: start;
  box-shadow: 0 2px 15px rgba(0,0,0,0.1);
  transition: all 0.3s ease;
  user-select: none;
}

.pegawai-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 8px 25px rgba(0,0,0,0.15);
}

/* FOTO PEGAWAI JPG */
.pegawai-photo {
  height: 230px;
  overflow: hidden;
  background-color: #f0f0f0;
  position: relative;
}

.pegawai-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}

.pegawai-card:hover .pegawai-img {
  transform: scale(1.1);
}

/* INFO PEGAWAI */
.pegawai-info {
  padding: 15px 10px;
  background-color: #043873;
  text-align: center;
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  user-select: none;
  transition: background-color 0.3s ease;
}

.pegawai-card:hover .pegawai-info {
  background-color: #022a5c;
}

.pegawai-name {
  font-size: 16px;
  font-weight: 600;
  color: #ffffff;
  margin-bottom: 5px;
  user-select: none;
}

.pegawai-position {
  font-size: 16px;
  color: rgba(255,255,255,0.9);
  user-select: none;
  line-height: 1.4;
}

/* BUTTON NAVIGASI UNTUK GALERI (TANPA BACKGROUND) */
.nav-icon.scroll-btn {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  border: none;
  background: transparent !important; /* Tidak ada background */
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.3s ease;
  outline: none;
  user-select: none;
  -webkit-tap-highlight-color: transparent;
  opacity: 1;
}

.nav-icon.scroll-btn img {
  width: 80px;
  height: 80px;
  user-select: none;
  pointer-events: none;
  filter: brightness(0) saturate(100%) invert(15%) sepia(60%) saturate(2000%) hue-rotate(200deg) brightness(90%) contrast(90%);
}

.nav-icon.scroll-btn:hover {
  transform: scale(1.2);
  opacity: 1;
}

.nav-icon.scroll-btn.hidden {
  opacity: 0;
  pointer-events: none;
}

/* ==============================================================
   RESPONSIVE DESIGN
=============================================================== */

/* Tablet dan Mobile */
@media (max-width: 768px) {
  /* Hero */
  .profil-hero-title {
    font-size: 28px;
  }
  
  .profil-hero-desc {
    font-size: 16px;
  }
  
  /* Slideshow */
  .kantor-slideshow {
    height: 350px;
  }
  
  /* Caption untuk mobile */
  .slide-caption {
    top: 15px;
    right: 15px;
    padding: 10px 15px;
    font-size: 14px;
    max-width: 200px;
    min-width: 150px;
  }
  
  /* Navigation untuk mobile */
  .nav-arrow {
    width: 45px;
    height: 45px;
  }
  
  .nav-arrow img {
    width: 30px;
    height: 30px;
  }
  
  .prev {
    left: 15px;
  }
  
  .next {
    right: 15px;
  }
  
  /* Dots */
  .dots-container {
    bottom: 20px;
  }
  
  .dot {
    height: 12px;
    width: 12px;
    margin: 0 6px;
  }
  
  /* Judul Sections */
  .sejarah-title,
  .vm-title,
  .struktur-box-title,
  .pegawai-box-title {
    font-size: 24px;
  }
  
  /* Visi Misi */
  .visi-misi-grid {
    grid-template-columns: 1fr;
    gap: 20px;
  }
  
  /* Struktur Organisasi */
  .struktur-level {
    flex-direction: column;
    align-items: center;
    gap: 15px;
  }
  
  .struktur-card {
    width: 100%;
    max-width: 300px;
  }
  
  /* Galeri Pegawai */
  .pegawai-card {
    min-width: 180px;
    max-width: 180px;
  }
  
  .pegawai-photo {
    height: 200px;
  }
  
  .nav-icon.scroll-btn {
    width: 40px;
    height: 40px;
  }
  
  .nav-icon.scroll-btn img {
    width: 28px;
    height: 28px;
  }
}

/* Mobile Small */
@media (max-width: 576px) {
  .profil-hero {
    padding: 40px 0;
  }
  
  .profil-hero-title {
    font-size: 24px;
  }
  
  .profil-hero-desc {
    font-size: 14px;
  }
  
  .kantor-slideshow {
    height: 300px;
  }
  
  /* Caption untuk mobile kecil */
  .slide-caption {
    top: 10px;
    right: 10px;
    padding: 8px 12px;
    font-size: 12px;
    max-width: 150px;
    min-width: 120px;
  }
  
  /* Navigation untuk mobile kecil */
  .nav-arrow {
    width: 40px;
    height: 40px;
  }
  
  .nav-arrow img {
    width: 25px;
    height: 25px;
  }
  
  .prev {
    left: 10px;
  }
  
  .next {
    right: 10px;
  }
  
  /* Sembunyikan tombol scroll di mobile */
  .nav-icon.scroll-btn {
    display: none;
  }
  
  /* Konten */
  .sejarah-content,
  .visi-content {
    padding: 20px;
  }
  
  .struktur-box-content {
    padding: 30px 20px;
  }
  
  /* Galeri Pegawai */
  .pegawai-card {
    min-width: 160px;
    max-width: 160px;
  }
  
  .pegawai-photo {
    height: 180px;
  }
  
  .pegawai-name,
  .pegawai-position {
    font-size: 14px;
  }
}

/* Tablet Landscape */
@media (min-width: 769px) and (max-width: 1024px) {
  /* Caption */
  .slide-caption {
    padding: 10px 22px;
    font-size: 15px;
  }
  
  /* Navigation */
  .nav-arrow {
    width: 55px;
    height: 55px;
  }
  
  .nav-arrow img {
    width: 35px;
    height: 35px;
  }
  
  /* Galeri Pegawai */
  .pegawai-card {
    min-width: 200px;
    max-width: 200px;
  }
  
  .pegawai-photo {
    height: 220px;
  }
}

/* Desktop Large */
@media (min-width: 1200px) {
  /* Caption */
  .slide-caption {
    padding: 12px 25px;
    font-size: 16px;
  }
  
  /* Navigation */
  .nav-arrow {
    width: 65px;
    height: 65px;
  }
  
  .nav-arrow img {
    width: 40px;
    height: 40px;
  }
  
  /* Galeri Pegawai */
  .pegawai-card {
    min-width: 220px;
    max-width: 220px;
  }
  
  .pegawai-photo {
    height: 240px;
  }
}

/* Scrollbar untuk desktop */
@media (min-width: 769px) {
  .pegawai-scroll {
    scrollbar-width: thin;
    scrollbar-color: #043873 #f0f0f0;
  }
  
  .pegawai-scroll::-webkit-scrollbar {
    height: 6px;
    display: block;
  }
  
  .pegawai-scroll::-webkit-scrollbar-track {
    background: #f0f0f0;
    border-radius: 3px;
  }
  
  .pegawai-scroll::-webkit-scrollbar-thumb {
    background: #043873;
    border-radius: 3px;
  }
  
  .pegawai-scroll::-webkit-scrollbar-thumb:hover {
    background: #022a5c;
  }
}
</style>