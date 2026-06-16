import { createRouter, createWebHistory } from 'vue-router'
import Beranda from '@/views/Beranda.vue'
import LayananPublik from '@/views/LayananPublik.vue'
import AgendaBerita from '@/views/AgendaBerita.vue'
import ProfilKelurahan from '@/views/ProfilKelurahan.vue'
import KontakAlamat from '@/views/KontakAlamat.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),

  scrollBehavior(to) {
  if (to.hash) {
    const headerOffset = 90 // 🔥 SESUAIKAN TINGGI HEADER KAMU
    const el = document.querySelector(to.hash)

    if (el) {
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset

      return {
        top: offsetPosition,
        behavior: 'smooth'
      }
    }
  }

  return {
    top: 0,
    behavior: 'smooth'
  }
},


  routes: [
    {
      path: '/',
      name: 'beranda',
      component: Beranda
    },
    {
      path: '/layanan-publik',
      name: 'layanan-publik',
      component: LayananPublik
    },
    {
      path: '/agenda-berita',
      name: 'agenda-berita',
      component: AgendaBerita
    },
    {
      path: '/profil-kelurahan',
      name: 'profil-kelurahan',
      component: ProfilKelurahan
    },
    {
      path: '/kontak-alamat',
      name: 'kontak-alamat',
      component: KontakAlamat
    }
  ]
})

export default router
