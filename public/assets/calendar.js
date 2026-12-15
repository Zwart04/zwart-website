// Zwart04/Zwart04 .github/banner.mjs · SKB 2026–2027, lalu perkiraan Hijriah.
// https://id.wikipedia.org/wiki/Daftar_hari_penting_di_Indonesia (kontributor Wikipedia, CC BY-SA 4.0; satu judul per tanggal).
const events = {
  "01-01": "Tahun baru Masehi",
  "01-03": "Hari Amal Bhakti Kementerian Agama Republik Indonesia",
  "01-04": "Hari Braille Sedunia",
  "01-05": "Hari Korps Wanita Angkatan Laut",
  "01-06": "Hari Ulang Tahun Provinsi Jambi",
  "01-09": "Hari Ulang Tahun Provinsi Kalimantan Timur",
  "01-10": "Hari Gerakan Satu Juta Pohon",
  "01-11": "Hari Tuli Nasional",
  "01-12": "Hari Pertama Bulan Kesehatan dan Keselamatan Kerja",
  "01-14": "Hari Ulang Tahun Djoeanda Kartawidjaja",
  "01-15": "Hari Peristiwa Laut dan Samudera atau Hari Dharma Samudera",
  "01-20": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Jepang",
  "01-22": "Hari Pejalan Kaki Nasional",
  "01-23": "Hari Ulang Tahun Megawati Soekarnoputri",
  "01-24": "Hari Pendidikan Internasional",
  "01-25": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Norwegia",
  "01-26": "Hari Kepabeanan Internasional",
  "01-28": "Hari Ulang Tahun Provinsi Kalimantan Barat",
  "02-02": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Ceko",
  "02-03": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Rusia",
  "02-04": "Hari Kanker Sedunia",
  "02-05": "Hari Peristiwa Kapal Tujuh Provinsi",
  "02-09": "Hari Pers Nasional",
  "02-12": "Milad Burhanuddin Harahap",
  "02-13": "Hari Ulang Tahun Kota Yogyakarta",
  "02-14": "Hari Peringatan Pembela Tanah Air",
  "02-15": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Denmark",
  "02-19": "Hari Komando Operasi Udara Nasional",
  "02-20": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Rumania",
  "02-21": "Hari Bahasa Ibu Internasional",
  "02-22": "Hari Kepanduan Sedunia",
  "02-25": "Hari Ulang Tahun Boediono",
  "02-27": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Irak",
  "02-28": "Hari Gizi Nasional Indonesia",
  "03-01": "Hari Kehakiman Nasional",
  "03-05": "Hari Ulang Tahun Sutan Sjahrir",
  "03-06": "Hari Komando Cadangan Strategis Angkatan Darat",
  "03-07": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Thailand",
  "03-08": "Hari Perempuan/Wanita Internasional",
  "03-09": "Hari Wanita Indonesia",
  "03-11": "Hari Lahir",
  "03-12": "Hari Ulang Tahun Soedharmono",
  "03-13": "Hari Ulang Tahun Daerah Istimewa Yogyakarta",
  "03-14": "Hari Matematika Internasional",
  "03-15": "Hari Hak Konsumen Sedunia",
  "03-16": "Hari Bakti Rimbawan",
  "03-17": "Hari Perawat Nasional dan Hari Ulang Tahun Persatuan Perawatan Nasional Indonesia",
  "03-18": "Hari Arsitektur Indonesia",
  "03-20": "Hari Dongeng Sedunia",
  "03-21": "Hari Puisi Sedunia",
  "03-22": "Hari Air Sedunia",
  "03-23": "Hari Meteorologi Sedunia",
  "03-24": "Hari Tuberkulosis Sedunia",
  "03-27": "Hari Teater Sedunia",
  "03-29": "Hari Filateli Indonesia",
  "03-30": "Hari Film Nasional",
  "03-31": "Hari Komando Pasukan Katak",
  "04-01": "Hari Bank Dunia",
  "04-02": "Hari Peduli Autisme Sedunia",
  "04-06": "Hari Nelayan Nasional",
  "04-07": "Hari Kesehatan Sedunia",
  "04-12": "Hari Ulang Tahun Sultan Hamengkubuwana IX",
  "04-13": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Tiongkok",
  "04-14": "Hari Penyakit Chagas Sedunia",
  "04-15": "Hari Ulang Tahun Provinsi Sumatera Utara",
  "04-16": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan India",
  "04-17": "Hari Lahir",
  "04-18": "Hari Peringatan Konferensi Asia–Afrika",
  "04-19": "Hari Pertahanan Sipil",
  "04-20": "Hari Konsumen Nasional",
  "04-21": "Hari Kartini",
  "04-22": "Hari Bumi",
  "04-23": "Hari Buku Sedunia",
  "04-24": "Pekan Imunisasi Sedunia",
  "04-25": "Pekan Imunisasi Sedunia",
  "04-26": "Pekan Imunisasi Sedunia",
  "04-27": "Pekan Imunisasi Sedunia",
  "04-28": "Pekan Imunisasi Sedunia",
  "04-29": "Pekan Imunisasi Sedunia",
  "04-30": "Pekan Imunisasi Sedunia",
  "05-01": "Hari Buruh Internasional",
  "05-02": "Hari Pendidikan Nasional",
  "05-03": "Hari Kebebasan Pers Sedunia",
  "05-04": "Hari Pemadaman Kebakaran Internasional",
  "05-05": "Hari Pendidikan Islam atau Milad Persatuan Tarbiyah Islamiyah",
  "05-06": "Hari Tertawa Sedunia",
  "05-07": "Hari Asma Sedunia",
  "05-08": "Hari Palang Merah dan Bulan Sabit Merah Sedunia",
  "05-10": "Hari Lupus Sedunia",
  "05-11": "Hari Polisi Militer Tentara Nasional Indonesia",
  "05-12": "Hari Peringatan Tragedi Trisakti",
  "05-13": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Portugal",
  "05-15": "Hari Ulang Tahun Provinsi Sumatera Selatan",
  "05-16": "Hari Wanadri",
  "05-17": "Hari Buku Nasional dan Hari Ulang Tahun Perpustakaan Nasional Republik Indonesia",
  "05-18": "Hari Museum Internasional",
  "05-19": "Hari Korps Cacat Veteran Indonesia",
  "05-20": "Hari Kebangkitan Nasional",
  "05-21": "Hari Ulang Tahun Ali Sastroamidjojo",
  "05-22": "Hari Keanekaragaman Hayati Internasional",
  "05-23": "Hari Ulang Tahun Provinsi Kalimantan Tengah",
  "05-25": "Hari Sepak Bola Sedunia",
  "05-26": "Hari Ulang Tahun Telkomsel",
  "05-27": "Hari Peringatan Gempa Yogyakarta",
  "05-29": "Hari Keluarga Nasional",
  "05-31": "Hari Ulang Tahun Kota Surabaya",
  "06-01": "Hari Lahir Pancasila",
  "06-03": "Hari Pasar Modal Indonesia",
  "06-04": "Hari Anak Korban Perang Internasional",
  "06-05": "Hari Lingkungan Hidup Sedunia",
  "06-06": "Hari Ulang Tahun Soekarno",
  "06-08": "Hari Ulang Tahun Soeharto",
  "06-09": "Hari Arsip Internasional",
  "06-10": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Mesir",
  "06-14": "Hari Donor Darah Sedunia",
  "06-15": "Hari Demam Berdarah Dengue ASEAN",
  "06-17": "Hari Dermaga",
  "06-19": "Milad Soekiman Wirjosandjojo",
  "06-21": "Hari Krida Pertanian",
  "06-22": "Hari Ulang Tahun Provinsi DKI Jakarta",
  "06-24": "Hari Bidan Nasional dan Hari Ulang Tahun Ikatan Bidan Indonesia",
  "06-25": "Hari Ulang Tahun B. J. Habibie",
  "06-26": "Hari Anti Narkoba Internasional",
  "06-28": "Hari UMKM Internasional",
  "06-29": "Hari Keluarga Berencana Nasional",
  "07-01": "Hari Bhayangkara",
  "07-02": "Hari Kelautan Nasional",
  "07-05": "Hari Bank Indonesia",
  "07-06": "Hari Ulang Tahun Telkom Indonesia",
  "07-07": "Hari Pustakawan Indonesia",
  "07-09": "Hari Satelit Palapa",
  "07-11": "Hari Kependudukan Dunia",
  "07-12": "Hari Koperasi Nasional",
  "07-14": "Hari Pajak Nasional",
  "07-17": "Milad Mohammad Natsir",
  "07-20": "Hari Catur Internasional",
  "07-22": "Hari Ulang Tahun Adam Malik",
  "07-23": "Hari Anak Nasional",
  "07-24": "Hari Kebaya Nasional",
  "07-25": "Hari Ulang Tahun Provinsi Papua Tengah",
  "07-26": "Hari Mangrove Sedunia",
  "07-27": "Hari Ulang Tahun Kota Kediri",
  "07-28": "Hari Hepatitis Sedunia",
  "07-29": "Hari Bhakti TNI Angkatan Udara",
  "07-30": "Hari Persahabatan Sedunia",
  "08-01": "Hari Ulang Tahun ASABRI",
  "08-05": "Hari Dharma Wanita Nasional",
  "08-06": "Hari Keantariksaan Nasional",
  "08-07": "Hari Hutan Nasional",
  "08-08": "Hari Ulang Tahun ASEAN",
  "08-09": "Hari Masyarakat Adat Internasional",
  "08-10": "Hari Veteran Nasional",
  "08-12": "Hari Ulang Tahun Mohammad Hatta",
  "08-13": "Hari Peringatan Pangkalan Brandan Lautan Api",
  "08-14": "Hari Pramuka",
  "08-15": "Hari Sidang Tahunan MPR-RI",
  "08-16": "Hari Sidang Tahunan MPR-RI",
  "08-17": "Hari Kemerdekaan Republik Indonesia",
  "08-18": "Hari Konstitusi Republik Indonesia dan Hari Ulang Tahun Majelis Permusyawaratan Rakyat Republik Indonesia",
  "08-19": "Hari Ulang Tahun Kementerian Dalam Negeri Republik Indonesia",
  "08-21": "Hari Ulang Tahun Wilopo",
  "08-24": "Hari Televisi Nasional dan Hari Ulang Tahun Televisi Republik Indonesia",
  "08-25": "Hari Perumahan Nasional",
  "08-26": "Hari Ulang Tahun Pos Indonesia",
  "08-31": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Malaysia",
  "09-01": "Hari Polisi Wanita",
  "09-04": "Hari Pelanggan Nasional",
  "09-07": "Hari Lahir",
  "09-08": "Hari Literasi Sedunia",
  "09-09": "Hari Olahraga Nasional",
  "09-11": "Hari Radio Nasional dan Hari Ulang Tahun Radio Republik Indonesia",
  "09-14": "Hari Kunjung Perpustakaan",
  "09-17": "Hari Keselamatan Pasien Sedunia",
  "09-18": "Hari Bambu Sedunia",
  "09-21": "Hari Perdamaian Dunia",
  "09-22": "Hari Ulang Tahun Provinsi Sulawesi Barat",
  "09-23": "Hari Maritim Nasional",
  "09-24": "Hari Tani Nasional",
  "09-25": "Hari Ulang Tahun Kota Bandung",
  "09-26": "Hari Statistik",
  "09-27": "Hari Pos Telekomunikasi Telegraf",
  "09-28": "Hari Ulang Tahun Kereta Api Nasional",
  "09-29": "Hari Sarjana Nasional",
  "09-30": "Hari Peringatan Gerakan 30 September 1965",
  "10-01": "Hari Kesaktian Pancasila",
  "10-02": "Hari Batik Nasional",
  "10-04": "Hari Binatang Sedunia atau Hari Hewan Sedunia",
  "10-05": "Hari Ulang Tahun Tentara Nasional Indonesia",
  "10-10": "Hari Ulang Tahun Umar Wirahadikusumah",
  "10-12": "Hari Ulang Tahun Provinsi Jawa Timur",
  "10-14": "Hari Telur Sedunia",
  "10-15": "Hari Hak Asasi Binatang",
  "10-16": "Hari Parlemen Indonesia",
  "10-17": "Hari Ulang Tahun Prabowo Subianto",
  "10-19": "Hari Ulang Tahun Provinsi Sulawesi Selatan",
  "10-22": "Hari Santri Nasional",
  "10-24": "Hari Dokter Nasional",
  "10-25": "Hari Ulang Tahun Provinsi Kalimantan Utara",
  "10-27": "Hari Penerbangan Nasional",
  "10-28": "Hari Sumpah Pemuda",
  "10-29": "Hari Stroke Sedunia",
  "10-30": "Hari Keuangan atau Hari Oeang Republik Indonesia",
  "11-01": "Hari Inovasi Indonesia",
  "11-02": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Swiss",
  "11-05": "Hari Cinta Puspa dan Satwa Nasional",
  "11-07": "Hari Wayang Nasional",
  "11-10": "Hari Pahlawan Nasional",
  "11-11": "Hari Bangunan Indonesia",
  "11-12": "Hari Kesehatan Nasional",
  "11-14": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Belgia",
  "11-15": "Hari Korps Marinir Nasional",
  "11-16": "Hari Angklung Internasional",
  "11-18": "Hari Ulang Tahun Provinsi Bengkulu",
  "11-19": "Hari Pria/Laki-laki Internasional",
  "11-20": "Hari Ulang Tahun Indosat",
  "11-21": "Hari Pohon",
  "11-22": "Hari Perhubungan Darat",
  "11-23": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Swedia",
  "11-24": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Filipina",
  "11-25": "Hari Guru atau Hari Persatuan Guru Republik Indonesia",
  "11-28": "Hari Menanam Pohon Indonesia",
  "11-29": "Hari Korps Pegawai Republik Indonesia",
  "12-01": "Hari AIDS Sedunia",
  "12-03": "Hari Penyandang Cacat Internasional",
  "12-04": "Hari Artileri Nasional",
  "12-05": "Hari Armada Republik Indonesia",
  "12-07": "Milad Provinsi Aceh",
  "12-09": "Hari Anti-Korupsi Sedunia",
  "12-10": "Hari Hak Asasi Manusia",
  "12-12": "Hari Transmigrasi",
  "12-13": "Hari Nusantara",
  "12-14": "Hari Sejarah Nasional",
  "12-15": "Hari Juang TNI AD",
  "12-17": "Hari Ulang Tahun Provinsi Nusa Tenggara Barat",
  "12-19": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Britania Raya",
  "12-20": "Hari Ulang Tahun Provinsi Nusa Tenggara Timur",
  "12-22": "Hari Ibu Nasional",
  "12-25": "Hari Natal",
  "12-26": "Hari Peringatan Tsunami Aceh",
  "12-27": "Hari Ulang Tahun Abdoel Halim",
  "12-28": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Amerika Serikat",
  "12-29": "Hari Ulang Tahun Hubungan Diplomatik Indonesia dan Italia",
  "12-30": "Hari Jadi Satuan Pengamanan"
};
const wib = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Jakarta' });
const hijri = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura', { timeZone: 'Asia/Jakarta', month: 'numeric', day: 'numeric' });
const special = {
  '01-01': 'new-year', '05-01': 'labor', '06-01': 'pancasila', '08-17': 'independence',
  '10-02': 'batik', '12-25': 'christmas',
};
// https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2026
// https://setneg.go.id/baca/index/inilah_skb_3_menteri_libur_nasional_dan_cuti_bersama_2027
const observances = [
  ['isra', 'Isra Mikraj', '01-16', '01-05', '12-26'],
  ['imlek', 'Tahun Baru Imlek', '02-17', '02-06'],
  ['nyepi', 'Hari Suci Nyepi', '03-19', '03-08'],
  ['friday', 'Wafat Yesus Kristus', '04-03', '03-26'],
  ['easter', 'Paskah', '04-05', '03-28'],
  ['ascension', 'Kenaikan Yesus Kristus', '05-14', '05-06'],
  ['vesak', 'Hari Raya Waisak', '05-31', '05-20'],
  ['muharram', 'Tahun Baru Islam', '06-16', '06-06'],
  ['maulid', 'Maulid Nabi Muhammad', '08-25', '08-15'],
];
// Penetapan Indonesia mengesampingkan perkiraan kalender Hijriah.
const dates = {
  2026: { start: '02-19', fitri: '03-21', adha: '05-27' },
  2027: { start: '02-08', fitri: '03-10', adha: '05-17' },
};
const weekly = {
  '01-0-last': 'Hari Kusta Internasional', '03-6-last': 'Earth Hour',
  '05-0-2': 'Hari Ibu Internasional', '06-0-3': 'Hari Ayah Internasional',
  '10-1-1': 'Hari Habitat Sedunia', '10-4-2': 'Hari Penglihatan Sedunia',
};

function occasion(iso) {
  const date = new Date(iso + 'T00:00:00Z');
  const md = iso.slice(5);
  if (special[md]) return [special[md], events[md]];
  const year = iso.slice(0, 4);
  const local = dates[year];
  const scheduled = observances.find(([, , first, second, extra]) =>
    year === '2026' ? md === first : year === '2027' && (md === second || md === extra));
  if (scheduled) return scheduled.slice(0, 2);
  if (local) {
    if (md === local.adha) return ['eid-adha', 'Iduladha'];
    if (md === local.fitri || new Date(+date - 86400000).toISOString().slice(5, 10) === local.fitri) return ['eid-fitri', 'Idulfitri'];
    if (md >= local.start && md < local.fitri) return ['ramadan', 'Ramadan'];
  } else {
    const [month, day] = hijri.format(date).split('/').map(Number);
    if (month === 10 && day <= 2) return ['eid-fitri', 'Idulfitri'];
    if (month === 12 && day === 10) return ['eid-adha', 'Iduladha'];
    if (month === 1 && day === 1) return ['muharram', 'Tahun Baru Islam'];
    if (month === 3 && day === 12) return ['maulid', 'Maulid Nabi Muhammad'];
    if (month === 7 && day === 27) return ['isra', 'Isra Mikraj'];
    if (month === 9) return ['ramadan', 'Ramadan'];
  }
  const weekday = `${md.slice(0, 2)}-${date.getUTCDay()}-`;
  const last = new Date(+date + 7 * 86400000).getUTCMonth() !== date.getUTCMonth();
  const label = events[md]
    || weekly[weekday + Math.ceil(date.getUTCDate() / 7)] || (last && weekly[weekday + 'last']);
  return label ? ['national', label] : ['default', ''];
}

const banner = document.querySelector('.banner');
const caption = document.querySelector('#occasion');
let midnight;
function syncCalendar() {
  clearTimeout(midnight);
  const now = Date.now();
  const date = wib.format(now);
  const [theme, label] = occasion(date);
  banner.dataset.theme = theme;
  caption.textContent = label;
  // Hari berikutnya di Jakarta dimulai pukul 17.00 UTC pada tanggal ini.
  midnight = setTimeout(syncCalendar, Date.parse(date + 'T17:00:00Z') - now);
}
syncCalendar();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden) syncCalendar();
});
