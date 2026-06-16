// frontend/src/services/publicAPI.js
import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000/api",
  withCredentials: false,
});

export const publicAPI = {
  // layanan publik
  getAllLayanan() {
    return API.get("/documents");
  },

  getDetailLayanan(id) {
    return API.get(`/documents/${id}`);
  },

  // kategori publik
  getAllKategori() {
    return API.get("/categories/all");
  },

  getLayananByKategori(idKategori) {
    return API.get(`/documents/category/${idKategori}`);
  },
};
