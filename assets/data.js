/* =========================================================
   DATA SKILL
   Edit teks di sini, dan halaman depan + halaman skill
   otomatis ikut berubah.
   Kalau 'highlight' dikosongkan [], bagian Pencapaian otomatis disembunyikan.
   ========================================================= */

const ICONS = {
  payroll: '<ellipse cx="9" cy="5.5" rx="6" ry="2.5"/><path d="M3 5.5v4c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5v-4"/><path d="M3 9.5v4c0 1.4 2.7 2.5 6 2.5"/><path d="M3 13.5v4c0 1.4 2.7 2.5 6 2.5"/><circle cx="17" cy="16" r="5"/><path d="M18.6 14.2h-2.1a1 1 0 0 0 0 2h1a1 1 0 0 1 0 2h-2.1M17 13.2v1M17 18.2v1"/>',
  hris: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/><circle cx="12" cy="10" r="2.2"/><path d="M12 5.8v1.4M12 12.8v1.4M7.8 10h1.4M14.8 10h1.4M9 7l1 1M14 12l1 1M9 13l1-1M14 8l1-1"/>',
  recruitment: '<circle cx="9" cy="7.5" r="3.5"/><path d="M2.5 20c0-3.6 2.9-6.5 6.5-6.5s6.5 2.9 6.5 6.5"/><circle cx="17.5" cy="8.5" r="2.6"/><path d="M17.8 13.6c2.3.3 3.9 2.6 3.9 5.4"/>',
  ir: '<path d="M12 3v17M8 20.5h8M5 6.5h14"/><path d="M5 6.5 2 13h6z"/><path d="M2 13a3 3 0 0 0 6 0"/><path d="M19 6.5 16 13h6z"/><path d="M16 13a3 3 0 0 0 6 0"/>',
  javascript: '<path d="m8 7-5 5 5 5M16 7l5 5-5 5M14 4l-4 16"/>',
  data: '<path d="M3 21h18"/><rect x="4.5" y="12" width="3.5" height="7" rx=".6"/><rect x="10.25" y="7" width="3.5" height="12" rx=".6"/><rect x="16" y="3" width="3.5" height="16" rx=".6"/>',
  python: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9.5 3 2.5-3 2.5M12 15h5"/>',
  appscript: '<circle cx="6" cy="6" r="2.6"/><circle cx="18" cy="6" r="2.6"/><circle cx="12" cy="18" r="2.6"/><path d="M8.6 6h6.8M7.3 8.3l3.4 7.4M16.7 8.3l-3.4 7.4"/>',
  vba: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M3 15h18M9 3v18"/>'
};

const SKILLS = [
  {
    id: "payroll",
    nama: "Payroll",
    kategori: "HR Expertise",
    ringkas: "Proses payroll menyeluruh, dari pengumpulan data, perhitungan, sampai finalisasi pembayaran gaji.",
    deskripsi: "Payroll di kontraktor tambang melibatkan banyak komponen: absensi sesuai roster, lembur, cuti, hingga iuran BPJS. Saya menangani prosesnya dari awal sampai akhir agar setiap karyawan menerima haknya dengan tepat dan tepat waktu.",
    lingkup: [
      "Pengumpulan dan validasi data absensi, lembur, dan cuti dari HRIS",
      "Perhitungan gaji, lembur, dan komponen pendapatan lainnya",
      "Finalisasi dan pengecekan sebelum pembayaran gaji",
      "Administrasi kepesertaan BPJS Ketenagakerjaan & BPJS Kesehatan (SIPP & Edabu)",
      "Penyusunan laporan travel cost untuk pengendalian budget operasional"
    ],
    tools: ["Talenta (HRIS)", "Microsoft Excel", "VBA Macro", "SIPP BPJS TK", "Edabu BPJS Kesehatan"],
    highlight: [
      "Menjalankan payroll menyeluruh sebagai Foreman HR di PT Sinar Terang Mandiri Tbk",
      "Pengalaman mengelola data lebih dari 1.600 karyawan"
    ]
  },
  {
    id: "hris",
    nama: "HRIS",
    kategori: "HR Expertise",
    ringkas: "Mengoperasikan HRIS Talenta sebagai pusat data karyawan, absensi, cuti, lembur, dan payroll.",
    deskripsi: "Data karyawan yang rapi adalah dasar dari semua proses HR. Saya menggunakan HRIS Talenta setiap hari untuk menjaga database karyawan tetap akurat dan menyajikan laporan yang dibutuhkan tiap divisi.",
    lingkup: [
      "Pengelolaan database karyawan di HRIS Talenta",
      "Pencatatan dan rekap absensi, cuti, dan lembur karyawan",
      "Kontrol data cuti karyawan sesuai roster kerja site",
      "Penyajian laporan harian absensi ke setiap divisi",
      "Integrasi data HRIS ke proses payroll"
    ],
    tools: ["Talenta (HRIS)", "Microsoft Excel", "Google Sheets"],
    highlight: [
      "Digunakan di PT Sinar Terang Mandiri Tbk dan PT Tritama Nusantara Haromain Sulawesi"
    ]
  },
  {
    id: "recruitment",
    nama: "Recruitment",
    kategori: "HR Expertise",
    ringkas: "Rekrutmen dan seleksi karyawan, termasuk promosi, mutasi, dan demosi sesuai kebutuhan perusahaan.",
    deskripsi: "Saya menangani proses rekrutmen dari koordinasi kebutuhan tenaga kerja dengan manajemen sampai kandidat terpilih. Saya juga memakai kemampuan web untuk employer branding.",
    lingkup: [
      "Koordinasi kebutuhan tenaga kerja dengan manajemen",
      "Proses rekrutmen dan seleksi kandidat",
      "Proses promosi, mutasi, dan demosi karyawan",
      "Pembuatan landing page karir perusahaan untuk employer branding",
      "Training & development karyawan"
    ],
    tools: ["Landing page karir", "Google Form", "Microsoft Excel", "Canva"],
    highlight: [
      "Membangun landing page halaman karir di PT Tritama Nusantara Haromain Sulawesi"
    ]
  },
  {
    id: "industrial-relation",
    nama: "Industrial Relation",
    kategori: "HR Expertise",
    ringkas: "Menjaga hubungan kerja yang sehat dan memastikan kepatuhan terhadap regulasi ketenagakerjaan.",
    deskripsi: "Hubungan industrial yang baik menjaga operasional tetap lancar. Saya menangani kontrak kerja, pembinaan karyawan, dan kepatuhan terhadap UU Ketenagakerjaan, PP, serta Permenaker.",
    lingkup: [
      "Pemantauan dan pengelolaan kontrak kerja karyawan",
      "Penilaian karyawan untuk promosi, demosi, atau perpanjangan kontrak",
      "Coaching dan pembinaan karyawan dengan masalah kedisiplinan atau kinerja",
      "HR compliance: UU Ketenagakerjaan, Peraturan Pemerintah, dan Permenaker",
      "Penanganan klaim BPJS karyawan"
    ],
    tools: ["Regulasi ketenagakerjaan", "Negosiasi", "Penyelesaian konflik"],
    highlight: [
      "Menangani employee relations sebagai Foreman HR di kontraktor tambang nikel, Konawe"
    ]
  },
  {
    id: "javascript",
    nama: "JavaScript",
    kategori: "Tech & Data",
    ringkas: "Membangun website dan landing page, ditambah SEO agar mudah ditemukan di Google.",
    deskripsi: "Selain HR, saya mengembangkan kemampuan website building dan SEO untuk mengikuti perkembangan teknologi digital. Website portofolio ini salah satu hasilnya.",
    lingkup: [
      "Membangun website dan landing page dengan HTML, CSS, dan JavaScript",
      "Website building & management di Blogger dan WordPress",
      "Search Engine Optimization (SEO) on-page",
      "Copywriting dan desain konten dengan Canva"
    ],
    tools: ["HTML", "CSS", "JavaScript", "Blogger", "WordPress", "Canva"],
    highlight: [
      "Mengelola website duniakangouw.com",
      "Landing page karir perusahaan untuk employer branding"
    ]
  },
  {
    id: "data-analyst",
    nama: "Data Analyst",
    kategori: "Tech & Data",
    ringkas: "HR analytics: mengolah data karyawan menjadi laporan yang membantu pengambilan keputusan.",
    deskripsi: "HR menyimpan banyak data: absensi, lembur, cuti, dan biaya perjalanan. Saya mengolahnya menjadi laporan yang akurat dan mudah dibaca oleh tiap divisi dan manajemen.",
    lingkup: [
      "Rekap dan laporan harian absensi serta lembur untuk tiap divisi",
      "Laporan travel cost untuk efisiensi biaya dan kontrol budget",
      "Rekap cuti karyawan berdasarkan roster",
      "Data management dengan Microsoft Office dan Google Workspace"
    ],
    tools: ["Microsoft Excel", "Google Sheets", "Google Workspace", "Python"],
    highlight: [
      "Menyajikan laporan harian absensi untuk memastikan akurasi data ke setiap divisi"
    ]
  },
  {
    id: "python",
    nama: "Python",
    kategori: "Tech & Data",
    ringkas: "Mengotomasi pekerjaan HR yang berulang agar lebih cepat dan minim kesalahan.",
    deskripsi: "Saya memakai Python untuk mengolah data karyawan dalam jumlah besar dan mengembangkan sistem kerja HR yang lebih efisien.",
    lingkup: [
      "Mengolah dan membersihkan data absensi atau karyawan dari banyak file",
      "Membuat rekap dan laporan otomatis",
      "Mendukung pengembangan sistem kerja HR yang lebih efisien"
    ],
    tools: ["Python", "Pandas", "Microsoft Excel"],
    highlight: []
  },
  {
    id: "app-script",
    nama: "App Script",
    kategori: "Tech & Data",
    ringkas: "Otomasi Google Workspace untuk alur kerja HR yang lebih praktis.",
    deskripsi: "Dengan Google Apps Script, saya menghubungkan Google Form, Sheets, dan Gmail menjadi sistem kerja sederhana tanpa biaya tambahan.",
    lingkup: [
      "Otomasi rekap data dari Google Form ke Google Sheets",
      "Notifikasi dan email otomatis",
      "Pengolahan data HR di Google Workspace"
    ],
    tools: ["Google Apps Script", "Google Sheets", "Google Form", "Gmail"],
    highlight: []
  },
  {
    id: "vba",
    nama: "VBA",
    kategori: "Tech & Data",
    ringkas: "Macro Excel untuk mempercepat pengolahan payroll dan laporan HR.",
    deskripsi: "Excel masih menjadi alat utama di HR. Saya membuat macro VBA untuk mengotomasi pekerjaan rutin seperti rekap data dan penyusunan laporan.",
    lingkup: [
      "Macro untuk rekap absensi, lembur, dan payroll",
      "Konsolidasi data dari banyak sheet atau file sekaligus",
      "Generate laporan dengan satu klik"
    ],
    tools: ["Excel VBA", "Microsoft Excel"],
    highlight: []
  }
];

function iconSVG(id, size) {
  return '<svg viewBox="0 0 24 24" width="' + (size || 24) + '" height="' + (size || 24) +
    '" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    (ICONS[id] || "") + "</svg>";
}
const ICON_KEY = {
  "payroll": "payroll", "hris": "hris", "recruitment": "recruitment",
  "industrial-relation": "ir", "javascript": "javascript", "data-analyst": "data",
  "python": "python", "app-script": "appscript", "vba": "vba"
};
