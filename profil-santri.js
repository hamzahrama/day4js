/*
Nama File   : profil-santri.js
Dibuat oleh : Fairuz 
Tujuan      : Mensimulasikan data profil santri dan menampilkan sisa kuota kelas di aplikasi internal 
*/


// 2. Variabel & Naming Convention
let namaLengkap = "Ahmad Fauzi"; 
let kelas = "Web Development"; 
let jumlahSantri = 30; 

// Konstanta menggunakan konvensi UPPER_SNAKE_CASE
const BATAS_MAKSIMUM_SANTRI = 50; 

// Tantangan huruf besar/kecil (Hanya deklarasikan NamaLengkap yang baru)
let NamaLengkap = "Ahmad Fauzi"; 
// Menampilkan variabel pertama ke console
console.log(namaLengkap); // Output: Ahmad Fauzi
// menampilkan variabel kedua ke console
console.log(NamaLengkap); // Output: Ahmad Fauzi


// 3. Epresion & Statement 

// penjelassan :
// Statement: baris kode yang melakukan tindakan tertentu
// Expression: bagian kode yang menghasilkan nilai

// Kode Statement & Expression
let sisaKuotaKelas = BATAS_MAKSIMUM_SANTRI - jumlahSantri; // Expression: menghitung sisa kuota kelas

// 4.Even & Interaksi 

// 1. Ambil elemen HTML dengan ID-nya
// Memperbaiki typo documnet menjadi document
const tombolTampil = document.getElementById("tampil-profil"); 
const divHasil = document.getElementById("hasil-profil"); 

// 2. Tambahkan event listener untuk tombol
tombolTampil.addEventListener("click", function () {
     let pesanHasil = "";


// 3.Percabangan sederhana (if-else) untuk mengecek sisa kuota
    if (sisaKuotaKelas > 0) {
        // Teks jika kuota masih tersedia
        pesanHasil = `Nama lengkap: ${namaLengkap} terdaftar di kelas ${kelas}. Sisa kuota kelas masih ada ${sisaKuotaKelas} santri.`;
     } else { 
        // Teks jika kuota sudah habis
        pesanHasil = `Nama Lengkap: ${namaLengkap} terdaftar di kelas ${kelas}. Mohon maaf, kuota kelas sudah penuh.`;
    }
// 4. Menampilkan teks ke HTML
    divHasil.innerHTML = pesanHasil;
});