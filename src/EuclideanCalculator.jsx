import React, { useState } from 'react';

const EuclideanCalculator = () => {
  // ==========================================
  // 💾 INISIALISASI STATE (MEMORI KOMPONEN)
  // ==========================================
  // State untuk menyimpan input angka dari pengguna (dalam bentuk teks/string sementara)
  const [num1, setNum1] = useState(''); 
  const [num2, setNum2] = useState(''); 
  
  // State 'result' menyimpan hasil final (berupa Object berisi FPB, KPK, dan array langkah-langkah)
  const [result, setResult] = useState(null); 
  
  // State untuk melacak apakah sistem sedang menghitung (untuk mematikan tombol dan menampilkan teks loading)
  const [isCalculating, setIsCalculating] = useState(false); 
  
  // State untuk menampung pesan error jika pengguna memasukkan data yang tidak valid
  const [errorMsg, setErrorMsg] = useState(''); 
  
  // STATE MODE: Mengatur tab mana yang sedang aktif dilihat oleh pengguna.
  // Nilai default adalah 'euclidean'. Pilihan lainnya: 'fpb', 'kpk'.
  const [mode, setMode] = useState('euclidean'); 

  // ==========================================
  // 🧠 FUNGSI UTAMA (OTAK KALKULATOR)
  // ==========================================
  // Fungsi ini dieksekusi ketika form disubmit (pengguna menekan tombol "EKSEKUSI!")
  const calculatePBB = (e) => {
    e.preventDefault(); // Mencegah halaman web ter-refresh secara otomatis saat submit form
    
    // 1. Bersihkan pesan error dan hasil sebelumnya setiap kali memulai perhitungan baru
    setErrorMsg('');
    setResult(null);

    // ------------------------------------------
    // 🛡️ BLOK VALIDASI KETAT (PENCEGAHAN ERROR)
    // ------------------------------------------
    
    // Cek apakah ada input yang kosong
    if (!num1 || !num2) {
      setErrorMsg('SYSTEM HALTED: Nilai M dan N tidak boleh kosong!');
      return; // 'return' akan menghentikan eksekusi kode di bawahnya
    }

    // Algoritma Euclidean hanya berlaku untuk bilangan bulat.
    // Cek apakah ada tanda desimal (titik atau koma).
    if (num1.includes('.') || num2.includes('.') || num1.includes(',') || num2.includes(',')) {
      setErrorMsg('INVALID FORMAT: Algoritma hanya menerima bilangan bulat (bukan desimal)!');
      return;
    }

    // Konversi nilai input (string) menjadi angka (Number) untuk perhitungan
    const mVal = Number(num1);
    const nVal = Number(num2);

    // Cek apakah angka yang dimasukkan adalah 0 atau negatif
    if (mVal <= 0 || nVal <= 0) {
      setErrorMsg('OUT OF BOUNDS: Masukkan bilangan bulat tak negatif yang lebih besar dari 0!');
      return;
    }

    // Mencegah nilai yang terlalu besar agar browser tidak freeze/crash saat melakukan looping
    if (mVal > 999999999 || nVal > 999999999) {
      setErrorMsg('OVERLOAD: Angka terlalu besar! Batas maksimal adalah 999.999.999.');
      return;
    }

    // ------------------------------------------
    // 🧮 BLOK LOGIKA MATEMATIKA
    // ------------------------------------------
    setIsCalculating(true); // Ubah state menjadi true untuk menyalakan efek loading
    
    // setTimeout memberikan jeda 600ms (0.6 detik) untuk memberi efek sistem sedang "berpikir"
    setTimeout(() => {
      // Pastikan m selalu angka yang lebih besar, dan n yang lebih kecil (syarat Euclidean)
      let m = Math.max(mVal, nVal);
      let n = Math.min(mVal, nVal);
      
      let steps = []; // Array kosong untuk menampung riwayat perhitungan tiap barisnya
      let stepCount = 1; // Penghitung urutan langkah (dimulai dari 1)

      // LOOPING ALGORITMA EUCLIDEAN: Berjalan terus selama nilai sisa (n) belum 0
      while (n !== 0) {
        let q = Math.floor(m / n); // Quotient (q) : Mencari hasil bagi (dibulatkan ke bawah)
        let r = m % n;             // Remainder (r): Mencari sisa bagi dengan operator modulo (%)
        
        // Simpan detail langkah ke dalam array steps
        steps.push({
          step: stepCount, 
          m: m,            
          n: n,            
          q: q,            
          r: r,            
          equation: `${m} = ${n} (${q}) + ${r}` // Membuat teks persamaannya
        });

        // Geser nilai untuk putaran berikutnya:
        // Angka pembagi (n) menjadi angka yang dibagi (m)
        m = n; 
        // Sisa (r) menjadi angka pembagi (n) yang baru
        n = r; 
        stepCount++; 
      }

      // Setelah looping selesai, nilai 'm' terakhir adalah FPB-nya
      const fpb = m;
      
      // Hitung KPK menggunakan rumus: (Nilai Asli 1 * Nilai Asli 2) / FPB
      const kpk = Math.abs(mVal * nVal) / fpb;

      // Simpan semua hasil ke state 'result' agar bisa ditampilkan ke UI layar
      setResult({ pbb: fpb, kpk: kpk, steps: steps });
      setIsCalculating(false); // Matikan efek loading
    }, 600); 
  };

  // ==========================================
  // 🎨 BAGIAN RENDER UI (TAMPILAN & RESPONSIVE)
  // ==========================================
  return (
    // Wrapper Utama: 
    // flex-col untuk vertikal, items-start agar di layar HP pendek elemen tidak terpotong di atas.
    <div className="min-h-screen bg-[#d4d4d8] flex items-start sm:items-center justify-center py-8 px-4 sm:p-6 font-sans text-black">
      
      {/* Container Kalkulator: 
          Lebar maksimal (max-w-2xl), shadow khas Neubrutalism yang membesar di layar laptop (sm:shadow-[...]) 
      */}
      <div className="max-w-2xl w-full bg-white border-4 border-black rounded-xl shadow-[6px_6px_0_0_rgba(0,0,0,1)] sm:shadow-[8px_8px_0_0_rgba(0,0,0,1)] overflow-hidden">
        
        {/* HEADER */}
        <div className="bg-[#b91c1c] p-4 sm:p-6 text-center border-b-4 border-black">
          <h1 className="text-2xl sm:text-3xl font-black text-white tracking-tight uppercase">
            Multi Kalkulator
          </h1>
          <p className="text-white text-xs sm:text-sm font-bold mt-2 border-2 border-white bg-black inline-block px-3 py-1 rounded-full shadow-[2px_2px_0_0_#fff]">
            FPB, KPK & Algoritma Modulo
          </p>
        </div>

        <div className="p-5 sm:p-8">

          {/* TAB PEMILIHAN MODE:
              flex-col di HP (tombol bertumpuk vertikal), dan flex-row di md (berjejer horizontal)
          */}
          <div className="mb-6 sm:mb-8 p-2 bg-[#f4f4f5] border-4 border-black rounded-xl shadow-[4px_4px_0_0_#000] flex flex-col md:flex-row gap-2">
            <button
              type="button"
              onClick={() => setMode('fpb')}
              // Gaya berubah dinamis: jika mode aktif, tombol seolah ditekan (masuk ke dalam)
              className={`flex-1 py-2 sm:py-3 px-2 text-xs sm:text-sm font-black uppercase border-4 border-black rounded-lg transition-all ${
                mode === 'fpb' 
                ? 'bg-[#1e293b] text-white shadow-none translate-x-[2px] translate-y-[2px]' 
                : 'bg-white text-black shadow-[2px_2px_0_0_#000] hover:bg-gray-100'
              }`}
            >
              FPB
            </button>
            <button
              type="button"
              onClick={() => setMode('kpk')}
              className={`flex-1 py-2 sm:py-3 px-2 text-xs sm:text-sm font-black uppercase border-4 border-black rounded-lg transition-all ${
                mode === 'kpk' 
                ? 'bg-[#ea580c] text-white shadow-none translate-x-[2px] translate-y-[2px]' 
                : 'bg-white text-black shadow-[2px_2px_0_0_#000] hover:bg-gray-100'
              }`}
            >
              KPK
            </button>
            <button
              type="button"
              onClick={() => setMode('euclidean')}
              className={`flex-1 py-2 sm:py-3 px-2 text-xs sm:text-sm font-black uppercase border-4 border-black rounded-lg transition-all ${
                mode === 'euclidean' 
                ? 'bg-[#b91c1c] text-white shadow-none translate-x-[2px] translate-y-[2px]' 
                : 'bg-white text-black shadow-[2px_2px_0_0_#000] hover:bg-gray-100'
              }`}
            >
              Euclidean & Modulo
            </button>
          </div>
          
          {/* RENDER PESAN ERROR JIKA ADA */}
          {errorMsg && (
            <div className="mb-6 bg-black border-4 border-[#eab308] p-3 sm:p-4 rounded-lg shadow-[4px_4px_0_0_#b91c1c] animate-fade-in-up">
              <div className="flex items-start sm:items-center gap-3">
                <span className="text-[#eab308] text-xl sm:text-2xl mt-0.5 sm:mt-0">⚠️</span>
                <p className="font-black text-white uppercase tracking-wide text-xs sm:text-sm">
                  {errorMsg}
                </p>
              </div>
            </div>
          )}

          {/* FORM INPUT: flex-col di HP (input atas-bawah), flex-row di PC (menyamping) */}
          <form onSubmit={calculatePBB} className="flex flex-col md:flex-row gap-4 sm:gap-6 mb-6 sm:mb-8">
            <div className="flex-1">
              <label className="block text-xs sm:text-sm font-black text-black mb-1 sm:mb-2 uppercase tracking-wide">Nilai m</label>
              <input
                type="number"
                value={num1} 
                onChange={(e) => setNum1(e.target.value)} 
                className="w-full bg-[#f4f4f5] border-4 border-black rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-black font-bold focus:outline-none focus:bg-[#e2e8f0] transition-colors shadow-[4px_4px_0_0_#000] focus:shadow-[2px_2px_0_0_#000] focus:translate-x-[2px] focus:translate-y-[2px]"
                placeholder="Contoh: 312"
              />
            </div>
            <div className="flex-1">
              <label className="block text-xs sm:text-sm font-black text-black mb-1 sm:mb-2 uppercase tracking-wide">Nilai n</label>
              <input
                type="number"
                value={num2} 
                onChange={(e) => setNum2(e.target.value)} 
                className="w-full bg-[#f4f4f5] border-4 border-black rounded-lg px-3 py-2 sm:px-4 sm:py-3 text-black font-bold focus:outline-none focus:bg-[#e2e8f0] transition-colors shadow-[4px_4px_0_0_#000] focus:shadow-[2px_2px_0_0_#000] focus:translate-x-[2px] focus:translate-y-[2px]"
                placeholder="Contoh: 70"
              />
            </div>
            <div className="flex items-end mt-2 md:mt-0">
              <button
                type="submit"
                disabled={isCalculating} 
                className="w-full md:w-auto bg-[#eab308] text-black text-sm sm:text-base font-black py-3 px-6 sm:px-8 rounded-lg border-4 border-black shadow-[4px_4px_0_0_#000] hover:bg-[#ca8a04] active:translate-x-[4px] active:translate-y-[4px] active:shadow-none transition-all duration-75 uppercase disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isCalculating ? 'PROSES...' : 'EKSEKUSI!'}
              </button>
            </div>
          </form>

          {/* RENDER BLOK HASIL (Hanya tampil jika ada result dan tidak ada error) */}
          {result && !errorMsg && (
            <div className="animate-fade-in-up border-t-4 border-black border-dashed pt-6 sm:pt-8 mt-4">
              
              {/* TAMPILAN 1: HANYA FPB */}
              {mode === 'fpb' && (
                <div className="bg-[#1e293b] border-4 border-black rounded-xl p-4 sm:p-6 text-center shadow-[4px_4px_0_0_#000] sm:shadow-[6px_6px_0_0_#000]">
                  <h2 className="text-lg sm:text-xl font-black text-white mb-2 uppercase tracking-widest">
                    Hasil FPB
                  </h2>
                  {/* break-words dan max-w-full digunakan agar angka raksasa tidak menjebol kotak di layar HP */}
                  <div className="text-5xl sm:text-7xl font-black text-black bg-white inline-block px-6 sm:px-10 py-3 sm:py-4 border-4 border-black rounded-lg shadow-[4px_4px_0_0_#eab308] mt-2 break-words max-w-full">
                    {result.pbb}
                  </div>
                </div>
              )}

              {/* TAMPILAN 2: HANYA KPK */}
              {mode === 'kpk' && (
                <div className="flex flex-col gap-4">
                  <div className="bg-[#ea580c] border-4 border-black rounded-xl p-4 sm:p-6 text-center shadow-[4px_4px_0_0_#000] sm:shadow-[6px_6px_0_0_#000]">
                    <h2 className="text-lg sm:text-xl font-black text-white mb-2 uppercase tracking-widest">
                      Hasil KPK
                    </h2>
                    <div className="text-5xl sm:text-7xl font-black text-black bg-white inline-block px-6 sm:px-10 py-3 sm:py-4 border-4 border-black rounded-lg shadow-[4px_4px_0_0_#fff] mt-2 break-words max-w-full">
                      {result.kpk}
                    </div>
                  </div>
                  {/* Edukasi Rumus KPK */}
                  <div className="p-3 sm:p-4 border-4 border-black bg-white rounded-xl shadow-[4px_4px_0_0_#000] flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
                      <span className="text-2xl hidden sm:inline-block">💡</span>
                      <p className="text-xs sm:text-sm font-bold text-gray-800 break-words w-full">
                        KPK dihitung menggunakan rumus: <br className="hidden sm:block"/> 
                        <span className="font-mono text-black bg-gray-200 px-1 sm:ml-1 border border-black inline-block mt-1 sm:mt-0 break-all sm:break-normal">({num1} × {num2}) ÷ {result.pbb} = {result.kpk}</span>
                      </p>
                  </div>
                </div>
              )}

              {/* TAMPILAN 3: EUCLIDEAN & MODULO LENGKAP */}
              {mode === 'euclidean' && (
                <div className="space-y-4 sm:space-y-6">
                  
                  {/* Kotak Ringkasan FPB */}
                  <div className="bg-[#1e293b] border-4 border-black rounded-xl p-3 sm:p-4 text-center shadow-[4px_4px_0_0_#000] sm:shadow-[6px_6px_0_0_#000]">
                    <h2 className="text-sm sm:text-lg font-black text-white uppercase tracking-widest">FPB / PBB</h2>
                    <div className="text-3xl sm:text-4xl font-black text-black bg-white inline-block px-4 py-2 border-4 border-black rounded-lg mt-1 sm:mt-2 max-w-full break-words">
                      {result.pbb}
                    </div>
                  </div>

                  {/* Render Riwayat Langkah per Langkah */}
                  <div className="space-y-3 sm:space-y-4">
                    <h3 className="text-sm sm:text-lg font-black text-white uppercase bg-[#b91c1c] inline-block px-2 sm:px-3 py-1 border-4 border-black rounded-md shadow-[4px_4px_0_0_#000]">
                      Langkah Euclidean:
                    </h3>
                    
                    {result.steps.map((step, index) => (
                      <div 
                        key={index} 
                        // Responsif: Vertikal di HP (flex-col), Horizontal di PC (md:flex-row)
                        className="bg-white p-3 sm:p-4 rounded-xl border-4 border-black flex flex-col md:flex-row items-center justify-between shadow-[4px_4px_0_0_#000] hover:bg-[#f3f4f6] transition-colors text-center md:text-left gap-3 md:gap-0"
                      >
                        {/* Wrapper untuk Bulatan Nomor Langkah & Persamaan Matematika */}
                        <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 w-full md:w-auto">
                          
                          {/* Bulatan Hitam Nomor Langkah */}
                          <span className="flex-shrink-0 flex items-center justify-center w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-[#1e293b] border-4 border-black text-white font-black text-sm sm:text-lg shadow-[2px_2px_0_0_#000]">
                            {step.step}
                          </span>
                          
                          {/* Teks Persamaan Matematika (Break-all agar melipat kalau angkanya puluhan digit di HP) */}
                          <span className="text-base sm:text-xl font-black text-black font-mono break-all sm:break-normal">
                            {step.m} = {step.n} <span className="text-gray-500 font-bold">({step.q})</span> +{' '}
                            {/* Beri highlight kuning menyala jika Sisa (r) sudah sama dengan 0 */}
                            <span className={step.r === 0 ? 'bg-[#eab308] px-2 py-0.5 border-2 border-black rounded-md inline-block' : 'text-[#b91c1c]'}>
                              {step.r}
                            </span>
                          </span>
                        </div>
                        
                        {/* Label "Sisa" (Berada di bawah pada HP, berada di ujung kanan pada PC) */}
                        <div className="text-xs sm:text-sm font-bold text-gray-200 bg-[#334155] border-2 border-black px-2 sm:px-3 py-1 rounded-md whitespace-nowrap">
                          Sisa: {step.r}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EuclideanCalculator;