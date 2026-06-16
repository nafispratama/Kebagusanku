<template>
  <div class="kontak-page-wrapper">
  
    <!-- ==============================================================
         HERO BANNER (html)
    =============================================================== -->

    <section class="kontak-hero">
      <div class="main-container">
        <h1 class="kontak-hero-title">KONTAK & ALAMAT</h1>
        <p class="kontak-hero-desc">
          Hubungi kami melalui kontak dan alamat berikut untuk bantuan atau informasi lebih lanjut
        </p>
      </div>
    </section>



    <!-- ==============================================================
         HUBUNGI KAMI (html)
    =============================================================== -->

    <section id="hubungi-kami" class="main-section">
      <div class="main-container">
        <h2 class="section-title">Hubungi Kami</h2>
        <p class="section-subtitle">
          Pilih metode komunikasi yang paling nyaman untuk Anda
        </p>

        <div class="cara-hubungi-grid">

          <!-- Telepon -->
          <div class="cara-card">
            <div class="cara-icon">
              <img src="@/assets/icons-kontak-alamat/telephone.svg" alt="Telepon" class="icon-img-hubungi" />
            </div>
            <div class="cara-text">
              <h3 class="cara-title">Telepon</h3>
              <p class="cara-desc">Hubungi langsung untuk bantuan cepat</p>
              <p class="cara-contact-telp">(021) 78833689</p>
            </div>
          </div>

          <!-- WhatsApp -->
          <div class="cara-card">
            <div class="cara-icon">
              <img src="@/assets/icons-kontak-alamat/whatsapp.svg" alt="WhatsApp" class="icon-img-hubungi" />
            </div>
            <div class="cara-text">
              <h3 class="cara-title">WhatsApp</h3>
              <p class="cara-desc">Chat langsung untuk konsultasi</p>
              <p class="cara-contact-wa">0812-8836-1515</p>
            </div>
          </div>

          <!-- Email -->
          <div class="cara-card">
            <div class="cara-icon">
              <img src="@/assets/icons-kontak-alamat/gmail.svg" alt="Email" class="icon-img-hubungi" />
            </div>
            <div class="cara-text">
              <h3 class="cara-title">Email</h3>
              <p class="cara-desc">Kirim untuk pertanyaan detail</p>
              <p class="cara-contact-email">kebagusan@gmail.com</p>
            </div>
          </div>

        </div>
      </div>
    </section>



    <!-- ==============================================================
         LOKASI KANTOR (html)
    =============================================================== -->

    <section id="lokasi-kantor" class="main-section2">
      <div class="main-container">

        <h2 class="section-title">Lokasi Kantor</h2>
        <p class="section-subtitle">
          Kunjungi kantor kelurahan kami untuk layanan langsung
        </p>

        <div class="lokasi-wrapper">

          <!-- Informasi Kantor -->
          <div class="lokasi-info">

            <!-- Alamat -->
            <div class="info-item">
              <div class="info-icon-box">
                <img src="@/assets/icons-kontak-alamat/lokasi.svg" alt="Lokasi Kantor" class="icon-img-lokasi">
              </div>
              <div class="info-content">
                <h4>Alamat Kantor</h4>
                <p>
                  Jl. Kebagusan IV No.1, RT.9/RW.5, Kebagusan, Ps. Minggu,
                  Kota Jakarta Selatan, Daerah Khusus Ibukota Jakarta 12520
                </p>
              </div>
            </div>

            <!-- Jam Operasional -->
            <div class="info-item">
              <div class="info-icon-box">
                <img src="@/assets/icons-kontak-alamat/jam.svg" alt="Jam Operasional" class="icon-img-lokasi">
              </div>
              <div class="info-content">
                <h4>Jam Operasional</h4>
                <p>
                  <strong>Senin – Kamis:</strong> 08.00 – 16.00 WIB<br>
                  <strong>Jumat:</strong> 08.00 – 16.30 WIB<br>
                  <strong>Sabtu, Minggu & Hari Libur:</strong> Tutup
                </p>
              </div>
            </div>

          </div>

          <!-- Google Maps -->
          <div class="lokasi-map">
            <div class="map-placeholder">
              <iframe
                src="https://www.google.com/maps?q=Kelurahan%20Kebagusan%20Jakarta&output=embed"
                width="100%"
                height="100%"
                style="border:0;"
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade">
              </iframe>
            </div>
            <p class="map-label">
              <!-- Icon dari assets -->
              <span class="map-icon">
                <img src="@/assets/icons-kontak-alamat/peta.svg" alt="Google Maps" />
              </span>
              Google Maps Kelurahan
            </p>
          </div>


        </div>
      </div>
    </section>



    <!-- ==============================================================
         DENAH KANTOR (html)
    =============================================================== -->

    <section id="denah-kantor" class="main-section">
      <div class="main-container">
        <h2 class="section-title">Denah Kantor</h2>
        <p class="section-subtitle">
          Tata letak kantor kelurahan untuk memudahkan kunjungan
        </p>

        <div class="denah-grid">

          <!-- Lantai Dasar -->
          <div class="denah-card">
            <h3 class="denah-title">Lantai Dasar</h3>
            <ul class="denah-list">
              <li>Ruang PTSP</li>
              <li>Ruang Dukcapil</li>
              <li>Ruang Satpol PP</li>
              <li>Ruang Tiga Pilar</li>
              <li>Toilet</li>
            </ul>
          </div>

          <!-- Lantai Dua -->
          <div class="denah-card">
            <h3 class="denah-title">Lantai Dua</h3>
            <ul class="denah-list">
              <li>Aula</li>
              <li>Ruang PKK</li>
              <li>Ruang LMK</li>
              <li>Ruang Pokja Sehat</li>
              <li>Gudang</li>
            </ul>
          </div>
          
          <!-- Lantai Tiga -->
          <div class="denah-card">
            <h3 class="denah-title">Lantai Tiga</h3>
            <ul class="denah-list">
              <li>Ruang Lurah</li>
              <li>Ruang Sekel</li>
              <li>Ruang Ka. Seksi</li>
              <li>Ruang Staf</li>
              <li>Toilet</li>
            </ul>
          </div>
          
          <!-- Lantai Empat -->
          <div class="denah-card">
            <h3 class="denah-title">Lantai Empat</h3>
            <ul class="denah-list">
              <li>Ruang Rapat</li>
              <li>Ruang Staf</li>
              <li>Ruang Bendahara</li>
              <li>Ruang Karang Taruna</li>
              <li>Gudang</li>
            </ul>
          </div>

        </div>
      </div>
    </section>



    <!-- ==============================================================
         FORMULIR PERMOHONAN (html)
    =============================================================== -->

    <section id="formulir-permohonan" class="main-section2">
      <div class="main-container">

        <h2 class="section-title">Formulir Permohonan</h2>
        <p class="section-subtitle">
          Isi formulir ini untuk menyampaikan pertanyaan atau keluhan
        </p>

        <form class="kontak-form" @submit.prevent="handleSubmit" enctype="multipart/form-data">

          <!-- Nama -->
          <div class="form-group">
            <label for="name">Nama Lengkap <span>*</span></label>
            <input
              id="name"
              type="text"
              v-model="formData.name"
              placeholder="Masukkan nama lengkap Anda"
              required
            />
          </div>

          <!-- Email -->
          <div class="form-group">
            <label for="email">Email <span>*</span></label>
            <input
              id="email"
              type="email"
              v-model="formData.email"
              placeholder="nama@email.com"
              required
            />
          </div>

          <!-- Telepon -->
          <div class="form-group">
            <label for="phone">Nomor Telepon <span>*</span></label>
            <input
              id="phone"
              type="tel"
              v-model="formData.phone"
              placeholder="08xxxxxxxxxx"
              required
            />
          </div>

          <!-- Subjek -->
          <div class="form-group">
            <label for="subject">Subjek <span>*</span></label>
            <input
              id="subject"
              type="text"
              v-model="formData.subject"
              placeholder="Ringkasan pertanyaan atau keluhan Anda"
              required
            />
          </div>

          <!-- Pesan -->
          <div class="form-group">
            <label for="message">Pesan <span>*</span></label>
            <textarea
              id="message"
              rows="6"
              v-model="formData.message"
              placeholder="Tuliskan pesan, pertanyaan, atau keluhan Anda di sini..."
              required
            ></textarea>
          </div>

          <!-- Upload Gambar -->
          <div class="form-group">
            <label for="image">Lampirkan File atau Gambar (Opsional)</label>
            <div class="file-upload-wrapper">
              <input
                type="file"
                id="image"
                ref="fileInput"
                @change="handleFileUpload"
                accept="image/*"
                class="file-input"
              />
              <label for="image" class="file-upload-label">
                <img
                  src="@/assets/icons-kontak-alamat/upload.svg"
                  alt="Upload"
                  class="upload-icon"
                />
                <span v-if="!formData.image" class="upload-text">Pilih Dokumen atau Gambar</span>
                <span v-else class="file-name">{{ formData.image.name }}</span>
              </label>
              <div v-if="formData.image" class="image-preview">
                <img :src="imagePreview" alt="Preview" class="preview-image" />
                <button type="button" @click="removeImage" class="remove-image-btn">
                  &times;
                </button>
              </div>
              <p class="file-info">Format: JPG, PNG, GIF (Maks. 5MB)</p>
            </div>
          </div>

          <p class="form-note">* Wajib diisi</p>

          <!-- Tombol -->
          <div class="form-actions">
            <button type="submit" class="btn-submit" :disabled="submitStatus === 'loading'">
              <img
                src="@/assets/icons-kontak-alamat/kirim.svg"
                alt="Kirim"
                class="btn-icon"
              />
              <span v-if="submitStatus === 'loading'">Mengirim...</span>
              <span v-else>Kirim Pesan</span>
            </button>
          </div>

        </form>

        <!-- Status -->
        <div v-if="submitStatus" class="submit-message" :class="submitStatus">
          {{ submitMessage }}
        </div>

      </div>
    </section>

    

    <!-- ==============================================================
         MEDIA SOSIAL (html)
    =============================================================== -->

    <section id="media-sosial" class="main-section">
    <div class="main-container">
      <h2 class="section-title">Media Sosial</h2>
      <p class="section-subtitle">
        Ikuti akun media sosial resmi untuk update terbaru
      </p>

      <div class="medsos-grid">
        
        <!-- Facebook -->
        <div class="medsos-card">
          <div class="medsos-icon">
            <img
              src="@/assets/icons-kontak-alamat/facebook.svg"
              alt="Facebook"
              class="icon-img-medsos"
            />
          </div>
          <h3 class="medsos-name">Facebook</h3>
          <p class="medsos-handle">@KelurahanKebagusan</p>
          <a href="#" class="medsos-link">
            Kunjungi Halaman
            <img src="@/assets/icons-kontak-alamat/panah-kanan.svg" alt="Panah Kanan" class="icon-link-arrow" />
          </a>
        </div>

        <!-- Instagram -->
        <div class="medsos-card">
          <div class="medsos-icon">
            <img
              src="@/assets/icons-kontak-alamat/instagram.svg"
              alt="Instagram"
              class="icon-img-medsos"
            />
          </div>
          <h3 class="medsos-name">Instagram</h3>
          <p class="medsos-handle">@kelurahan.kebagusan</p>
          <a href="#" class="medsos-link">
            Kunjungi Halaman
            <img src="@/assets/icons-kontak-alamat/panah-kanan.svg" alt="Panah Kanan" class="icon-link-arrow" />
          </a>
        </div>

      </div>
    </div>
  </section>



    <!-- ==============================================================
         KONTAK DARURAT (html)
    =============================================================== -->

    <section id="kontak-darurat" class="main-section2">
      <div class="main-container">
        <h2 class="section-title">Kontak Darurat</h2>
        <p class="section-subtitle">
          Nomor penting yang perlu diketahui untuk situasi darurat
        </p>

        <div class="darurat-grid">

          <!-- DAMKAR -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/damkar.svg" alt="Pemadam Kebakaran" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">Pemadam Kebakaran Sektor Pasar Minggu</h3>
              <p class="darurat-subtitle">Layanan penanganan kebakaran dan keadaan darurat lainnya</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 021-7817885</p>
                <p><strong>Telp:</strong> 082110091139</p>
              </div>
            </div>
          </div>

          <!-- BPBD -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/bpbd.svg" alt="BPBD" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">BPBD</h3>
              <p class="darurat-subtitle">Layanan penanganan bencana alam dan kedaruratan daerah</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 112</p>
                <p><strong>Telp:</strong> 085691511300</p>
                <p><strong>Telp:</strong> 085771752944</p>
              </div>
            </div>
          </div>

          <!-- AMBULANS -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/ambulan.svg" alt="Ambulans AGD" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">Ambulans AGD</h3>
              <p class="darurat-subtitle">Layanan ambulans gawat darurat 24 jam</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 119</p>
              </div>
            </div>
          </div>

          <!-- PMI -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/pmi.svg" alt="PMI Jakarta Selatan" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">PMI Jakarta Selatan</h3>
              <p class="darurat-subtitle">Layanan pertolongan pertama dan bantuan kemanusiaan</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 021-7980332</p>
              </div>
            </div>
          </div>

          <!-- POLISI -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/polisi.svg" alt="Polsek Pasar Minggu" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">Polsek Pasar Minggu</h3>
              <p class="darurat-subtitle">Layanan keamanan dan laporan kriminal</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 021-7218141</p>
              </div>
            </div>
          </div>

          <!-- PLN -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/pln.svg" alt="PLN" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">PLN</h3>
              <p class="darurat-subtitle">Layanan gangguan listrik dan informasi kelistrikan</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 123</p>
              </div>
            </div>
          </div>

          <!-- TELKOM -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/telkom.svg" alt="Telkom" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">Telkom</h3>
              <p class="darurat-subtitle">Layanan gangguan telepon dan internet</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 147</p>
                <p><strong>Telp:</strong> 08001835566</p>
              </div>
            </div>
          </div>

          <!-- PJU -->
          <div class="darurat-card">
            <div class="darurat-icon">
              <img src="@/assets/icons-kontak-alamat/pju.svg" alt="PJU Jakarta Selatan" class="icon-img-darurat" />
            </div>
            <div class="darurat-text">
              <h3 class="darurat-title">PJU Jakarta Selatan</h3>
              <p class="darurat-subtitle">Layanan gangguan penerangan jalan umum</p>
              <div class="darurat-contacts">
                <p><strong>Call Center:</strong> 021-7817885</p>
                <p><strong>Telp:</strong> 082110091139</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>



    <!-- ==============================================================
         PERINGATAN (html)
    =============================================================== -->

    <section id="peringatan" class="warning-section">
      <div class="main-container">
        <div class="warning-box">

          <!-- Judul Peringatan -->
          <div class="warning-header">
            <div class="warning-icon">
              <img src="@/assets/icons-kontak-alamat/warning.svg" alt="Warning" class="icon-img-warning" />
            </div>
            <h3 class="warning-title">Penting!</h3>
          </div>

          <!-- Isi Peringatan -->
          <ul class="warning-content">
            <li>Simpan nomor-nomor penting ini di ponsel Anda</li>
            <li>Hubungi segera jika ada keadaan darurat</li>
            <li>Berikan informasi lokasi yang jelas saat menghubungi</li>
            <li>Tetap tenang dan ikuti instruksi petugas</li>
          </ul>

        </div>
      </div>
    </section>

  </div>
</template>





<script>
export default {
  name: 'KontakPage',
  data() {
    return {
      formData: {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        image: null
      },
      imagePreview: null,
      submitStatus: null,
      submitMessage: ''
    }
  },
  methods: {
    handleFileUpload(event) {
      const file = event.target.files[0];
      
      if (file) {
        // Validasi ukuran file (maks 5MB)
        if (file.size > 5 * 1024 * 1024) {
          this.submitStatus = 'error';
          this.submitMessage = 'Ukuran file terlalu besar. Maksimal 5MB.';
          setTimeout(() => {
            this.submitStatus = null;
            this.submitMessage = '';
          }, 3000);
          return;
        }
        
        // Validasi tipe file
        const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/jpg'];
        if (!validTypes.includes(file.type)) {
          this.submitStatus = 'error';
          this.submitMessage = 'Format file tidak didukung. Gunakan JPG, PNG, atau GIF.';
          setTimeout(() => {
            this.submitStatus = null;
            this.submitMessage = '';
          }, 3000);
          return;
        }
        
        this.formData.image = file;
        
        // Buat preview gambar
        const reader = new FileReader();
        reader.onload = (e) => {
          this.imagePreview = e.target.result;
        };
        reader.readAsDataURL(file);
      }
    },
    
    removeImage() {
      this.formData.image = null;
      this.imagePreview = null;
      this.$refs.fileInput.value = '';
    },
    
    async handleSubmit() {
      this.submitStatus = 'loading';
      this.submitMessage = 'Mengirim pesan...';
      
      try {
        // Buat FormData untuk mengirim file
        const formData = new FormData();
        formData.append('name', this.formData.name);
        formData.append('email', this.formData.email);
        formData.append('phone', this.formData.phone);
        formData.append('subject', this.formData.subject);
        formData.append('message', this.formData.message);
        
        if (this.formData.image) {
          formData.append('image', this.formData.image);
        }
        
        // Simulasi pengiriman ke server (ganti dengan API nyata)
        await this.sendToServer(formData);
        
        this.submitStatus = 'success';
        this.submitMessage = 'Pesan berhasil dikirim! Kami akan segera menghubungi Anda.';
        
        // Reset form
        this.resetForm();
        
        // Reset status setelah 5 detik
        setTimeout(() => {
          this.submitStatus = null;
          this.submitMessage = '';
        }, 5000);
        
      } catch (error) {
        this.submitStatus = 'error';
        this.submitMessage = 'Gagal mengirim pesan. Silakan coba lagi.';
        
        setTimeout(() => {
          this.submitStatus = null;
          this.submitMessage = '';
        }, 5000);
      }
    },
    
    async sendToServer(formData) {
      // Simulasi delay server
      return new Promise((resolve) => {
        setTimeout(() => {
          // Di sini Anda bisa mengganti dengan fetch/axios ke API nyata
          console.log('Data yang dikirim:', Object.fromEntries(formData));
          resolve();
        }, 1500);
      });
    },
    
    resetForm() {
      this.formData = {
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        image: null
      };
      this.imagePreview = null;
      if (this.$refs.fileInput) {
        this.$refs.fileInput.value = '';
      }
    }
  }
}
</script>





<style scoped>

/* ==============================================================
   GLOBAL SECTION (css)
=============================================================== */

/* ===== PAGE WRAPPER ===== */
.kontak-page-wrapper {
  background-color: #f5f5f5;
  color: #333;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

/* ===== CONTAINER ===== */
.main-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
}

/* ===== SECTION ===== */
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

/* ===== SECTION TITLE ===== */
.section-title {
  margin: 0 0 5px 0;

  font-size: 30px;
  font-weight: bold;
  text-align: center;
  color: #000;
}

/* ===== SECTION SUBTITLE ===== */
.section-subtitle {
  max-width: 700px;
  margin: 0 auto 25px;

  font-size: 18px;
  text-align: center;
  color: #333;
}



/* ==============================================================
   HERO BANNER (css)
=============================================================== */

/* ===== CONTAINER ===== */
.kontak-hero {
  background-color: #043873;
  color: white;
  padding: 50px 0;
  text-align: center;
}

/* ===== TITLE ===== */
.kontak-hero-title {
  font-size: 30px;
  font-weight: bold;
  margin-top: 0px;
  margin-bottom: 15px;
  letter-spacing: 2px;
}

/* ===== DESCRIPTION ===== */
.kontak-hero-desc {
  font-size: 18px;
  line-height: 1.5;
  max-width: 1200px;
  margin: 0 auto;
  opacity: 0.95;
}



/* ==============================================================
   HUBUNGI KAMI (css)
=============================================================== */

/* ===== GRID LAYOUT (Desktop) ===== */
.cara-hubungi-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 30px;
}

/* ===== CARD ===== */
.cara-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;

  padding: 40px 10px;
  background-color: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 10px;

  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  transition: 
    transform 0.3s ease,
    box-shadow 0.3s ease,
    border-color 0.3s ease;
}

.cara-card:hover {
  transform: translateY(-8px);
  box-shadow: 0 12px 25px rgba(0, 0, 0, 0.15);
  border-color: #bdbdbd;
}

/* ===== ICON ===== */
.cara-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 20px;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;
}

.icon-img-hubungi {
  width: 90px;
  height: 90px;
  object-fit: contain;
}

/* ===== TEXT ===== */
.cara-title {
  font-size: 18px;
  font-weight: 600;
  color: #000;
}

.cara-desc {
  font-size: 16px;
  color: #333;
}

/* ===== CONTACT COLOR ===== */
.cara-contact-telp {
  font-size: 18px;
  font-weight: bold;
  color: #2563EB;
}

.cara-contact-wa {
  font-size: 18px;
  font-weight: bold;
  color: #18BB83;
}

.cara-contact-email {
  font-size: 18px;
  font-weight: bold;
  color: #F59E0B;
}



/* ==============================================================
   LOKASI KANTOR (css)
=============================================================== */

/* ===== GRID LAYOUT ===== */
.lokasi-wrapper {
  display: grid;
  grid-template-columns: 1fr 1.2fr;
  gap: 30px;
}

/* ===== INFO ===== */
.lokasi-info {
  display: flex;
  flex-direction: column;
  gap: 30px;
}

.info-item {
  background: #ffffff;
  border: 2px solid #e5e7eb;
  padding: 20px;
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(0,0,0,0.08);
  display: flex;
  gap: 20px;
  align-items: flex-start;
}

/* ===== ICON BOX ===== */
.info-icon-box {
  width: 60px;
  height: 60px;
  border-radius: 0;        
  background: transparent; 
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* ===== SVG ICON ===== */
.icon-img-lokasi {
  width: 42px;
  height: 42px;
  object-fit: contain;
  filter: none; 
}

/* ===== TEXT ===== */
.info-content h4 {
  font-size: 18px;
  font-weight: 600;
  color: #000;
  margin: 0 0 8px 0;
}

.info-content p {
  font-size: 15px;
  color: #333;
  line-height: 1.7;
  margin: 0;
  max-width: 360px;
}

.info-content strong {
  font-weight: 600;
}

/* ===== MAP ===== */
.lokasi-map {
  background: #fff;
  border-radius: 12px;
  border: 2px solid #e0e0e0;
  overflow: hidden;
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
  position: relative;
}

.map-placeholder {
  width: 100%;
  flex: 1;
  min-height: 220px;
}

.map-label {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;

  font-size: 16px;
  font-weight: 600;
  line-height: 1.5;

  padding: 12px; 
  margin: 0;
  background: #ffffff;
  color: #000;
  box-sizing: border-box; 
  flex-shrink: 0;
}

.map-icon img {
  width: 40px;
  height: 40px;
  object-fit: contain;
  display: block;
}



/* ============================================================== 
   DENAH KANTOR (css)
=============================================================== */

/* ===== GRID ===== */
.denah-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 25px;
}

/* ===== CARD ===== */
.denah-card {
  position: relative; 
  padding: 10px 10px;
  background-color: #ffffffff;
  border: 2px solid #e0e0e0;
  border-radius: 10px;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

/* ===== STRIP HEADER FULL WIDTH ===== */
.denah-card::before {
  content: ""; 
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 40px;
  background-color: #043873;
  border-radius: 10px 10px 0 0;
  z-index: 1;
}

/* ===== TITLE CARD DI DALAM STRIP ===== */
.denah-title {
  position: absolute; 
  top: 0;
  left: 0;
  width: 100%; 
  height: 40px; 
  line-height: 40px; 
  text-align: center; 
  font-size: 18px;
  font-weight: 600;
  color: #ffffff;
  z-index: 2; 
  margin: 0; 
}

/* ===== LIST DI DALAM CARD ===== */
.denah-list {
  font-size: 16px;
  line-height: 2;
  text-align: left;
  color: #000000ff;
  margin-top: 50px; 
}



/* ==============================================================
   FORMULIR PERMOHONAN (css)
=============================================================== */

/* ===== FORM WRAPPER ===== */
.kontak-form {
  max-width: 800px;
  margin: 0 auto;
  padding: 40px;
  background: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  box-shadow: 0 2px 15px rgba(0,0,0,0.08);
}

/* ===== FORM GROUP ===== */
.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-bottom: 20px;
}

/* ===== LABEL ===== */
.form-group label {
  font-size: 16px;
  font-weight: 600;
  color: #000;
}

/* ===== INPUT & TEXTAREA ===== */
.form-group input,
.form-group textarea {
  padding: 12px 15px;
  font-size: 16px;
  font-family: inherit;
  border-radius: 8px;
  border: 2px solid #e0e0e0;
  transition: border-color 0.3s ease;
}

.form-group input:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #043873;
}

.form-group textarea {
  resize: vertical;
}

/* ===== NOTE ===== */
.form-note {
  font-size: 16px;
  color: #ff0000;
  margin-bottom: 10px;
}

/* ACTION */
.form-actions {
  text-align: center;
  margin-top: 25px;
}

/* ===== SUBMIT BUTTON ===== */
.btn-submit {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 10px 26px;

  font-size: 16px;
  font-weight: 700;

  background-color: #043873;
  color: #ffffff;
  border: 3px solid #043873;
  border-radius: 10px;

  cursor: pointer;
  transition: background-color 0.3s, color 0.3s;
}

.btn-icon {
  width: 28px;
  height: 28px;
  filter: invert(100%);
}

.btn-submit:hover {
  background-color: #ffffff;
  color: #043873;
}

.btn-submit:hover .btn-icon {
  filter: invert(14%) sepia(88%) saturate(1900%) hue-rotate(205deg);
}

/* ===== SUBMIT STATUS MESSAGE ===== */
.submit-message {
  max-width: 800px;
  margin: 20px auto 0;
  padding: 15px;
  border-radius: 8px;
  text-align: center;
  font-weight: 600;
}

.submit-message.loading {
  background-color: #fff3cd;
  color: #856404;
}

.submit-message.success {
  background-color: #d4edda;
  color: #155724;
}

/* ===== UPLOAD GAMBAR ===== */
.file-upload-wrapper {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

/* Hidden File Input */
.file-input {
  display: none;
}

/* File Upload Label */
.file-upload-label {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 12px 20px;
  background-color: #f8f9fa;
  border: 2px dashed #dee2e6;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s ease;
}

/* Target khusus teks upload */
.upload-text {
  color: #333; 
  font-size: 16px;
  font-weight: 400;
}

.file-upload-label:hover {
  background-color: #e9ecef;
  border-color: #adb5bd;
}

.upload-icon {
  width: 24px;
  height: 24px;
  opacity: 0.7;
}

.file-name {
  font-weight: 400;
  color: #333;
}

/* File Info */
.file-info {
  font-size: 14px;
  color: #333;
  margin: 0;
}

/* Image Preview */
.image-preview {
  position: relative;
  width: 150px;
  height: 150px;
  margin-top: 10px;
  border-radius: 8px;
  overflow: hidden;
  box-shadow: 0 2px 8px rgba(0,0,0,0.1);
}

.preview-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.remove-image-btn {
  position: absolute;
  top: 5px;
  right: 5px;
  width: 30px;
  height: 30px;
  background-color: rgba(0, 0, 0, 0.8);
  color: white;
  border: none;
  border-radius: 50%;
  cursor: pointer;
  font-size: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: background-color 0.3s;
}

.remove-image-btn:hover {
  background-color: rgba(0, 0, 0, 1);
}

/* Disabled Button State */
.btn-submit:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

/* Error Message Style */
.submit-message.error {
  background-color: #f8d7da;
  color: #721c24;
  border: 1px solid #f5c6cb;
}



/* ==============================================================
   MEDIA SOSIAL (css)
=============================================================== */

/* ===== GRID ===== */
.medsos-grid {
  max-width: 700px;
  margin: 0 auto;

  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 40px;
}

/* ===== CARD ===== */
.medsos-card {
  padding: 40px;

  background-color: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 15px;

  text-align: center;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

  transition: transform 0.3s ease,
              box-shadow 0.3s ease,
              border-color 0.3s ease;
}

.medsos-card:hover {
  transform: translateY(-5px);
  border-color: #bdbdbd;
  box-shadow: 0 5px 20px rgba(0, 0, 0, 0.1);
}

/* ===== ICON CONTAINER ===== */
.medsos-icon {
  width: 100px;
  height: 100px;
  margin: 0 auto 20px;

  display: flex;
  align-items: center;
  justify-content: center;
}

/* ===== SVG ICON ===== */
.icon-img-medsos {
  width: 90px;
  height: 90px;

  object-fit: contain;

  filter: none;
}

/* ===== TEXT ===== */
.medsos-name {
  margin-bottom: 6px;

  font-size: 18px;
  font-weight: 600;
  line-height: 1.2;
  color: #000;
}

.medsos-handle {
  margin-bottom: 15px;

  font-size: 16px;
  line-height: 1.2;
  color: #333;
}

/* ===== LINK ===== */
.medsos-link {
  font-size: 16px;
  font-weight: 600;
  text-decoration: none;
  color: #0B1DE6;
}

.medsos-link:hover {
  text-decoration: underline;
}

.icon-link-arrow {
  width: 18px;
  height: 18px;
  margin-left: 0px;
  vertical-align: middle;
  object-fit: contain;
  transition: transform 0.3s ease;
}

.medsos-link:hover .icon-link-arrow {
  transform: translateX(3px);
}



/* ==============================================================
   KONTAK DARURAT (css)
=============================================================== */

/* ===== GRID ===== */
.darurat-grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 20px;
}

/* ===== CARD ===== */
.darurat-card {
  background-color: #ffffff;
  border: 2px solid #e0e0e0;
  border-radius: 12px;
  padding: 25px;

  transition: transform 0.3s ease,
              box-shadow 0.3s ease,
              border-color 0.3s ease;
}

.darurat-card:hover {
  transform: translateY(-3px);
  border-color: #bdbdbd;
  box-shadow: 0 5px 15px rgba(0,0,0,0.1);
}

/* ===== ICON ===== */
.darurat-icon {
  display: flex;
  justify-content: center;
  align-items: center;
  margin: 15px 0 20px;
}

.icon-img-darurat {
  width: 60px;
  height: 60px;
  object-fit: contain;
  filter: none; 
}

/* ===== TEXT ===== */
.darurat-title {
  font-size: 18px;
  font-weight: 600;
  text-align: center;
  color: #000;
  margin-bottom: 6px;
}

.darurat-subtitle {
  font-size: 15px;
  color: #333;
  text-align: justify;
  margin-bottom: 10px;
}

/* ===== CONTACT ===== */
.darurat-contacts {
  font-size: 16px;
  color: #FF0A0A;
  line-height: 1.4;
}

.darurat-contacts strong {
  font-weight: 600;
}



/* ==============================================================
   PERINGATAN (css)
=============================================================== */

/* ===== SECTION ===== */
.warning-section {
  padding: 60px 20px;
  background-color: #fafdffff;
}

/* ===== BOX ===== */
.warning-box {
  padding: 25px;

  display: flex;
  flex-direction: column;

  background: rgba(245, 158, 11, 0.08);
  border: 3px solid #F59E0B;
  border-radius: 10px;
}

/* ===== HEADER ===== */
.warning-header {
  display: flex;
  align-items: center;
  gap: 10px;

  margin-bottom: 0px;
}

/* ===== ICON ===== */
.warning-icon {
  flex-shrink: 0;
}

.icon-img-warning {
  width: 50px;
  height: 50px;

  object-fit: contain;
}

/* ===== TITLE ===== */
.warning-title {
  font-size: 18px;
  font-weight: bold;
  line-height: 1;
  color: #F59E0B;
}

/* ===== CONTENT ===== */
.warning-content {
  margin: 0;
  padding-left: 90px;

  list-style-position: outside;
  text-align: left;

  font-size: 16px;
  line-height: 1.5;
}

.warning-content li {
  margin-bottom: 8px;
}



/* ============================================================================================================================
   RESPONSIVE MOBILE (1010, 768, 600, 480, 400, 320)
============================================================================================================================= */



/* =============================================================================================
   RESPONSIVE MOBILE 1010
============================================================================================= */

@media (max-width: 1010px) {

  /* ==============================================================
     LOKASI KANTOR (css 1010)
  =============================================================== */

  /* Grid lokasi diubah jadi 1 kolom kiri dan 0.8 kolom kanan */
  .lokasi-wrapper {
    display: grid;
    grid-template-columns: 1fr 0.8fr;
    gap: 30px;
  }



  /* ==============================================================
     DENAH KANTOR (css 1010)
  =============================================================== */

  /* Grid denah diubah jadi 2 kolom */
  .denah-grid {
    grid-template-columns: repeat(2, 1fr);
  }



  /* ==============================================================
     KONTAK DARURAT (css 1010)
  =============================================================== */

  /* Grid darurat diubah jadi 2 kolom */
  .darurat-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
  }

}



/* =============================================================================================
   RESPONSIVE MOBILE 768
============================================================================================= */

@media (max-width: 768px) {

  /* ==============================================================
     GLOBAL SECTION (css 768)
  =============================================================== */
  
  /* Font judul dan subtitle diperkecil */
  .section-title {
    font-size: 28px;
  }

  .section-subtitle {
    font-size: 16px;
  }



  /* ==============================================================
     HERO BANNER (css 768)
  =============================================================== */
  
  /* Font judul dan deskripsi diperkecil */
  .kontak-hero-title {
    font-size: 28px;
  }

  .kontak-hero-desc {
    font-size: 16px;
  }



  /* ==============================================================
     HUBUNGI KAMI (css 768)
  =============================================================== */

  /* Grid tetap 1 kolom */
  .cara-hubungi-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  /* Card diubah ke layout horizontal */
  .cara-card {
    flex-direction: row;
    align-items: flex-start;
    text-align: left;
    gap: 16px;
    padding: 16px 18px;
  }

  /* Ukuran icon diperkecil */
  .cara-icon {
    width: 48px;
    height: 48px;
    margin: 0;
    flex-shrink: 0;
  }

  .icon-img-hubungi {
    width: 48px;
    height: 48px;
  }

  /* Font konten diperkecil */
  .cara-text {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }

  .cara-title {
    font-size: 16px;
    margin: 0;
  }

  .cara-desc {
    font-size: 14px;
    margin: 0;
  }

  .cara-contact-telp,
  .cara-contact-wa,
  .cara-contact-email {
    font-size: 16px;
    margin: 0;
  }



  /* ==============================================================
     LOKASI KANTOR (css 768)
  =============================================================== */

  /* Grid tetap 1 kolom */
  .lokasi-wrapper {
    grid-template-columns: 1fr;
  }

  /* Font konten lokasi diperkecil */
  .info-content h4 {
    font-size: 16px;
  }

  .info-content p {
    font-size: 14px;
  }

  .map-label {
    font-size: 16px;
  }



  /* ==============================================================
     DENAH KANTOR (css 768)
  =============================================================== */

  /* Padding card diperkecil */
  .denah-card {
    padding: 5px 0;
  }

  /* Font judul dan list diperkecil */
  .denah-title {
    font-size: 16px;
  }

  .denah-list {
    font-size: 14px;
  }



  /* ==============================================================
     FORMULIR PERMOHONAN (css 768)
  =============================================================== */

  /* Font label dan input diperkecil */
  .form-group label {
    font-size: 14px;
  }

  .form-group input,
  .form-group textarea {
    font-size: 14px;
  }

  .form-note {
    font-size: 14px;
  }

  /* Ukuran dan font tombol submit diperkecil */
  .btn-icon {
    width: 26px;
    height: 26px;
  }

  .btn-submit {
    padding: 8px 24px;
    font-size: 14px;
  }



  /* ==============================================================
     MEDIA SOSIAL (css 768)
  =============================================================== */

  /* Grid medsos disesuaikan untuk tampilan mobile */
  .medsos-grid {
    grid-template-columns: repeat(2, 1fr);
    gap: 25px;
    padding: 0 10px;
  }

  /* Padding card diperkecil */
  .medsos-card {
    padding: 20px;
  }

  /* Ukuran icon card disesuaikan */
  .medsos-icon {
    width: 90px;
    height: 90px;
  }

  /* Ukuran gambar icon diperkecil */
  .icon-img-medsos {
    width: 80px;
    height: 80px;
  }

  /* Font nama medsos diperkecil */
  .medsos-name {
    font-size: 16px;
  }

  /* Font handle diperkecil */
  .medsos-handle {
    font-size: 14px;
  }

  /* Font link diperkecil */
  .medsos-link {
    font-size: 14px;
  }



  /* ==============================================================
     PERINGATAN (css 768)
  =============================================================== */

  /* Container dibuat full width */
  .warning-section .main-container {
    max-width: 100%;
    padding-left: 0;
    padding-right: 0;
  }

  /* Box peringatan dirapikan untuk mobile */
  .warning-box {
    width: 100%;
    padding: 16px;
    border-radius: 10px;
    box-sizing: border-box;
  }

  /* Ukuran icon disesuaikan */
  .icon-img-warning {
    width: 40px;
    height: 40px;
  }

  /* Font judul diperkecil */
  .warning-title {
    font-size: 16px;
  }

  /* Font konten diperkecil dan spasi dirapikan */
  .warning-content {
    padding-left: 0;
    margin: 0 0 5px;
    font-size: 14px;
  }

  /* Jarak list agar tidak menabrak icon */
  .warning-content li {
    margin-left: 75px;
  }

}



/* =============================================================================================
   RESPONSIVE MOBILE 600
============================================================================================= */

@media (max-width: 600px) {

  /* ==============================================================
     KONTAK DARURAT (css 600)
  =============================================================== */

  /* Grid darurat diubah jadi 1 kolom */
  .darurat-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  /* Card darurat diatur horizontal dan padding disesuaikan */
  .darurat-card {
    display: flex;
    align-items: flex-start;
    gap: 20px;
    padding: 20px;
  }

  /* Icon darurat disesuaikan agar tidak mengecil */
  .darurat-icon {
    margin: 0;
    flex-shrink: 0;
  }

  /* Font teks darurat diperkecil dan dirapikan */
  .darurat-text {
    display: flex;
    flex-direction: column;
    text-align: left;
  }

  .darurat-title {
    margin: 0 0 10px;
    font-size: 16px;
    font-weight: bold;
    text-align: left;
  }

  .darurat-subtitle {
    margin: 0 0 5px;
    font-size: 14px;
    color: #333;
    text-align: left;
  }

  .darurat-contacts {
    margin: 0;
    font-size: 14px;
    line-height: 1.8;
    text-align: left;
  }

  .darurat-contacts p {
    margin: 2px 0;
  }

}



/* =============================================================================================
   RESPONSIVE MOBILE 480
============================================================================================= */

@media (max-width: 480px) {

  /* ==============================================================
     DENAH KANTOR (css 480)
  =============================================================== */

  /* Grid denah diubah jadi 1 kolom */
  .denah-grid {
    grid-template-columns: repeat(1, 1fr);
  }

  /* Padding card denah diperkecil */
  .denah-card {
    padding: 5px 0;
  }



  /* ==============================================================
     MEDIA SOSIAL (css 480)
  =============================================================== */

  /* Grid medsos diubah jadi 1 kolom */
  .medsos-grid {
    grid-template-columns: 1fr;
    gap: 15px;
    padding: 0 8px;
  }

  /* Padding card medsos diperkecil */
  .medsos-card {
    padding: 16px;
  }

  /* Ukuran icon medsos disesuaikan */
  .medsos-icon {
    width: 90px;
    height: 90px;
  }

  .icon-img-medsos {
    width: 80px;
    height: 80px;
  }

}



/* =============================================================================================
   RESPONSIVE MOBILE 440
============================================================================================= */

@media (max-width: 440px) {

  /* ==============================================================
     LOKASI KANTOR (css 440)
    =============================================================== */

  /* Padding dan jarak info diperkecil */
  .info-item {
    padding: 10px;
    gap: 5px;
  }



  /* ==============================================================
     FORMULIR PERMOHONAN (css 440)
  =============================================================== */

  /* Padding tombol submit diperkecil */
  .btn-submit {
    padding: 6px 18px;
  }



  /* ==============================================================
     PERINGATAN (css 440)
  =============================================================== */

  /* Jarak dan font konten peringatan disesuaikan */
  .warning-header {
    margin-bottom: 10px;
  }

  .warning-content li {
    margin-left: 40px;
  }
 
}




/* =============================================================================================
   RESPONSIVE MOBILE 320
============================================================================================= */

@media (max-width: 320px) {

  /* ==============================================================
     HUBUNGI KAMI (css 320)
  =============================================================== */

  /* Grid tetap 1 kolom */
  .cara-hubungi-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  /* Card balik ke vertikal */
  .cara-card {
    flex-direction: column;
    align-items: center;
    text-align: center;
    padding: 20px 12px;
    gap: 10px;
  }

  /* Icon di tengah atas */
  .cara-icon {
    width: 48px;
    height: 48px;
    margin: 0 auto 6px;
  }

  .icon-img-hubungi {
    width: 48px;
    height: 48px;
  }

  /* Teks rata tengah */
  .cara-text {
    align-items: center;
    text-align: center;
    gap: 6px;
  }

  /* Font diperkecil */
  .cara-title {
    font-size: 16px;
  }

  .cara-desc {
    font-size: 14px;
  }

  .cara-contact-telp,
  .cara-contact-wa,
  .cara-contact-email {
    font-size: 16px;
  }

  

  /* ==============================================================
     LOKASI KANTOR (css 320)
  =============================================================== */

  /* Card jadi vertikal */
  .info-item {
    padding: 12px;
    gap: 10px;
    flex-direction: column;
    align-items: stretch;
  }

  /* ICON di tengah */
  .info-icon-box {
    margin: 0 auto;
    width: 42px;
    height: 42px;
  }

  /* BLOK TEKS di tengah */
  .info-content {
    margin: 0 auto;
    max-width: 280px;
  }

  /* JUDUL di tengah */
  .info-content h4 {
    text-align: center;
  }



  /* ==============================================================
     FORMULIR PERMOHONAN (css 320)
  =============================================================== */

  /* Ukuran padding submit button diperkecil */
  .btn-submit {
    padding: 4px 16px;
  }



  /* ==============================================================
     KONTAK DARURAT (css 320)
  =============================================================== */

  /* Grid tetap 1 kolom */
  .darurat-grid {
    grid-template-columns: 1fr;
    gap: 15px;
  }

  /* Card BALIK ke layout awal (vertikal) */
  .darurat-card {
    display: block;
    padding: 20px;
  }

  /* Icon kembali ke tengah */
  .darurat-icon {
    margin: 15px 0 20px;
    justify-content: center;
  }

  /* Text kembali ke style awal */
  .darurat-text {
    text-align: center;
  }

  .darurat-title {
    font-size: 16px;
    text-align: center;
    margin-bottom: 6px;
  }

  .darurat-subtitle {
    font-size: 14px;
    text-align: justify;
    margin-bottom: 10px;
  }

  .darurat-contacts {
    font-size: 14px;
    line-height: 1.6;
    text-align: left;
  }

}

</style>



 /* ===============================
     DONE
  ================================ */