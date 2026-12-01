import { NEMPO_WA_URL } from "@/lib/contact";

export type PilarAlam = {
  id: string;
  nomor: string;
  judul: string;
  ringkas: string;
  detail: string;
};

export type FokusWilayah = {
  id: string;
  label: string;
  judul: string;
  ringkas: string;
};

export type JalurKolaborasi = {
  id: "relawan" | "csr" | "edukasi";
  judul: string;
  ringkas: string;
  aksi: string;
  pesanWa: string;
};

export const RAKSA_BUMI = {
  nama: "Raksa Bumi Garut",
  eyebrow: "Gerakan Lingkungan · Garut, Jawa Barat",
  judulUtama: "Merawat Alam Garut, Mulai dari Aksi Nyata.",
  subjudul:
    "Program pelestarian lingkungan yang menghubungkan komunitas, sekolah, dan mitra usaha di Garut lewat penanaman pohon, bersih sungai, dan acara minim sampah.",
  heroFoto: "/media/raksa-bumi/hero-raksa-bumi.webp",
  heroAlt: "Lanskap perbukitan hijau berkabut saat matahari terbit",
  fotoTanam: "/media/raksa-bumi/aksi-tanam-pohon.webp",
  fotoTanamAlt: "Relawan komunitas menanam bibit pohon di lereng hijau",
  fotoSungai: "/media/raksa-bumi/aksi-sungai-bersih.webp",
  fotoSungaiAlt: "Aliran sungai pegunungan jernih di antara pepohonan hijau",
  pilar: [
    {
      id: "tanam-pohon",
      nomor: "01",
      judul: "Tanam & Rawat Pohon",
      ringkas: "Penanaman bibit pohon lokal di lahan kritis dan kawasan resapan air.",
      detail: "Setiap titik tanam didampingi pemantauan berkala bersama warga sekitar.",
    },
    {
      id: "bersih-sungai",
      nomor: "02",
      judul: "Bersih Sungai & Mata Air",
      ringkas: "Aksi angkut sampah aliran sungai dan pemulihan vegetasi bantaran air.",
      detail: "Mengajak komunitas lokal menjaga sumber air bersih sejak dari hulu.",
    },
    {
      id: "acara-minim-sampah",
      nomor: "03",
      judul: "Acara Minim Sampah",
      ringkas: "Pendampingan pemilahan sampah dan pengurangan plastik sekali pakai di acara publik.",
      detail: "Bisa diterapkan pada festival, gathering perusahaan, maupun kegiatan komunitas.",
    },
    {
      id: "edukasi-hijau",
      nomor: "04",
      judul: "Edukasi & Ruang Hijau",
      ringkas: "Kelas singkat pilah sampah, kompos organik, dan kebun hijau di sekolah serta kampus.",
      detail: "Mendorong kebiasaan ramah lingkungan yang praktis untuk sehari-hari.",
    },
  ] satisfies PilarAlam[],
  fokus: [
    {
      id: "perbukitan",
      label: "Hulu & Resapan",
      judul: "Lereng & Kawasan Hijau",
      ringkas: "Pemulihan tutupan pohon bersama kelompok tani dan pengelola lahan setempat.",
    },
    {
      id: "perairan",
      label: "Sumber Air",
      judul: "Sungai & Mata Air Warga",
      ringkas: "Pembersihan rutin dan pemasangan papan ajakan jaga aliran air.",
    },
    {
      id: "publik",
      label: "Ruang Bersama",
      judul: "Sekolah, Kampus & Acara",
      ringkas: "Sistem pemilahan sampah praktis agar kegiatan ramai tetap bersih.",
    },
  ] satisfies FokusWilayah[],
  kolaborasi: [
    {
      id: "relawan",
      judul: "Relawan & Komunitas",
      ringkas: "Ikut turun langsung di agenda tanam pohon, bersih sungai, atau dokumentasi lapangan.",
      aksi: "Daftar via WhatsApp",
      pesanWa: "Halo, saya ingin bergabung sebagai relawan di program Raksa Bumi Garut.",
    },
    {
      id: "csr",
      judul: "Mitra Usaha & CSR",
      ringkas: "Rancang program lingkungan perusahaan lengkap dengan lokasi, pelaksanaan, dan laporan kegiatan.",
      aksi: "Diskusi CSR",
      pesanWa: "Halo, kami tertarik berkolaborasi CSR untuk program Raksa Bumi Garut.",
    },
    {
      id: "edukasi",
      judul: "Sekolah & Kampus",
      ringkas: "Hadirkan sesi edukasi lingkungan, pilah sampah, atau aksi tanam bersama siswa dan mahasiswa.",
      aksi: "Ajukan Kegiatan",
      pesanWa: "Halo, kami ingin mengajukan kegiatan edukasi Raksa Bumi Garut di sekolah/kampus kami.",
    },
  ] satisfies JalurKolaborasi[],
} as const;

export function raksaBumiConsultUrl(jalurId?: JalurKolaborasi["id"]): string {
  const jalur = RAKSA_BUMI.kolaborasi.find((item) => item.id === jalurId);
  const text = jalur?.pesanWa ?? "Halo, saya ingin tahu lebih lanjut tentang program lingkungan Raksa Bumi Garut.";
  return `${NEMPO_WA_URL}?text=${encodeURIComponent(text)}`;
}