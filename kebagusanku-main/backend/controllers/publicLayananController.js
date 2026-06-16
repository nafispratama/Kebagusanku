// backend/controllers/publicLayananController.js
import pool from "../config/database.js";

// =========================
// GET ALL LAYANAN PUBLIK (aktif)
// =========================
export const getAllDocuments = async (req, res) => {
  try {
    const result = await pool.query(`
      SELECT 
        lp.id_layanan,
        lp.id_kategori,
        lp.deskripsi_layanan,
        lp.estimasi_waktu,
        lp.jenis_layanan,
        lp.status_layanan,
        lp.dibuat_pada,
        kl.nama_kategori AS kategori_nama,
        kl.warna_kategori AS kategori_warna
      FROM layanan_publik lp
      LEFT JOIN kategori_layanan kl ON lp.id_kategori = kl.id_kategori
      WHERE lp.status_layanan = 'aktif'
      ORDER BY lp.dibuat_pada DESC
    `);

    return res.json({ success: true, data: result.rows });
  } catch (err) {
    console.error("ERROR getAllDocuments public:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};

// =========================
// GET DETAIL LAYANAN PUBLIK BY ID
// =========================
export const getDocumentById = async (req, res) => {
  try {
    const { id } = req.params;

    const layananRes = await pool.query(
      `
      SELECT 
        lp.*,
        kl.nama_kategori AS kategori_nama,
        kl.warna_kategori AS kategori_warna
      FROM layanan_publik lp
      LEFT JOIN kategori_layanan kl ON lp.id_kategori = kl.id_kategori
      WHERE lp.id_layanan = $1 AND lp.status_layanan = 'aktif'
      `,
      [id]
    );

    if (layananRes.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Layanan tidak ditemukan",
      });
    }

    const persyaratanRes = await pool.query(
      `
      SELECT *
      FROM persyaratan_layanan
      WHERE id_layanan = $1
      ORDER BY id_persyaratan ASC
      `,
      [id]
    );

    // ✅ split mekanisme
    const mekanismeOfflineRes = await pool.query(
      `
      SELECT *
      FROM mekanisme_layanan
      WHERE id_layanan = $1 AND LOWER(COALESCE(jenis_mekanisme,'offline')) = 'offline'
      ORDER BY nomor_urutan ASC
      `,
      [id]
    );

    const mekanismeOnlineRes = await pool.query(
      `
      SELECT *
      FROM mekanisme_layanan
      WHERE id_layanan = $1 AND LOWER(COALESCE(jenis_mekanisme,'')) = 'online'
      ORDER BY nomor_urutan ASC
      `,
      [id]
    );

    const formulirRes = await pool.query(
      `
      SELECT *
      FROM formulir_layanan
      WHERE id_layanan = $1
      ORDER BY id_formulir ASC
      `,
      [id]
    );

    return res.json({
      success: true,
      data: {
        layanan: layananRes.rows[0],
        persyaratan: persyaratanRes.rows,

        // ✅ split
        mekanisme_offline: mekanismeOfflineRes.rows,
        mekanisme_online: mekanismeOnlineRes.rows,

        formulir: formulirRes.rows,
      },
    });
  } catch (err) {
    console.error("ERROR getDocumentById public:", err);
    return res.status(500).json({ success: false, message: err.message });
  }
};
