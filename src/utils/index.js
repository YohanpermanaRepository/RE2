// Fungsi untuk memformat tanggal menjadi string yang mudah dibaca
// Contoh output: "Rabu, 23 Oktober 2025"
const showFormattedDate = (date) => {
  const options = {
    weekday: 'long', // nama hari
    year: 'numeric', // tahun 4 digit
    month: 'long',   // nama bulan
    day: 'numeric',  // tanggal
  };
  return new Date(date).toLocaleDateString('id-ID', options); // format lokal Indonesia
};

export { showFormattedDate };
