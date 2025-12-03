'use client';

import { useState } from 'react';
import { Menu, X, FileText, ArrowLeft, Home, Shield } from 'lucide-react';
import Link from 'next/link';

export default function Terms() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Navigation */}
      <nav className="bg-white shadow-lg sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16">
            <div className="flex items-center">
              <img src="/logo.png" alt="CV MITRA WAHANA TRITUNGGAL" className="h-12 w-auto mr-3" />
              <div>
                <h1 className="text-xl font-bold text-slate-900">CV MITRA WAHANA TRITUNGGAL</h1>
                <p className="text-xs text-slate-600">Terms and Conditions</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center">
                <Home size={16} className="mr-1" />
                Beranda
              </Link>
              <Link href="/privacy" className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center">
                <Shield size={16} className="mr-1" />
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-900 hover:text-blue-600 font-medium transition-colors flex items-center">
                <FileText size={16} className="mr-1" />
                Terms & Conditions
              </Link>
            </div>

            <div className="md:hidden flex items-center">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-slate-600 hover:text-slate-900"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t">
            <div className="px-2 pt-2 pb-3 space-y-1">
              <Link href="/" className="block px-3 py-2 text-slate-600 hover:text-blue-600 font-medium">Beranda</Link>
              <Link href="/privacy" className="block px-3 py-2 text-slate-600 hover:text-blue-600 font-medium">Privacy Policy</Link>
              <Link href="/terms" className="block px-3 py-2 text-slate-900 hover:text-blue-600 font-medium">Terms & Conditions</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="mb-8">
            <Link href="/" className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium mb-6">
              <ArrowLeft size={16} className="mr-2" />
              Kembali ke Beranda
            </Link>
            
            <div className="flex items-center mb-6">
              <div className="bg-blue-100 p-3 rounded-full mr-4">
                <FileText className="text-blue-600" size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Terms and Conditions</h1>
                <p className="text-slate-600">Syarat dan Ketentuan Layanan CV MITRA WAHANA TRITUNGGAL</p>
              </div>
            </div>
          </div>

          <div className="prose prose-slate max-w-none">
            <div className="bg-blue-50 border-l-4 border-blue-600 p-4 mb-8">
              <p className="text-sm text-blue-800">
                <strong>Terakhir diperbarui:</strong> {new Date().toLocaleDateString('id-ID', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Penerimaan Syarat dan Ketentuan</h2>
              <p className="text-slate-600 mb-4">
                Selamat datang di CV MITRA WAHANA TRITUNGGAL. Syarat dan Ketentuan ini ("Syarat") 
                mengatur penggunaan layanan transportasi dan logistik yang kami sediakan. Dengan 
                mengakses atau menggunakan layanan kami, Anda setuju untuk terikat oleh Syarat ini.
              </p>
              <p className="text-slate-600">
                Jika Anda tidak setuju dengan Syarat ini, jangan gunakan layanan kami.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Definisi</h2>
              <ul className="list-disc pl-6 text-slate-600">
                <li><strong>"Perusahaan"</strong> merujuk pada CV MITRA WAHANA TRITUNGGAL</li>
                <li><strong>"Pelanggan"</strong> merujuk pada individu atau entitas yang menggunakan layanan kami</li>
                <li><strong>"Layanan"</strong> merujuk pada semua layanan transportasi dan logistik yang kami sediakan</li>
                <li><strong>"Barang"</strong> merujuk pada barang atau kargo yang akan diangkut</li>
                <li><strong>"Pengiriman"</strong> merujuk pada proses pengangkutan barang dari titik asal ke tujuan</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Layanan yang Kami Sediakan</h2>
              <p className="text-slate-600 mb-4">
                CV MITRA WAHANA TRITUNGGAL menyediakan layanan berikut:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-4">
                <li>Transportasi barang antar kota dan provinsi</li>
                <li>Layanan logistik terpadu</li>
                <li>Sewa kendaraan untuk keperluan bisnis</li>
                <li>Jasa pengiriman dokumen dan paket</li>
                <li>Konsultasi logistik dan transportasi</li>
              </ul>
              <p className="text-slate-600">
                Kami berhak mengubah atau menambah layanan yang tersedia sewaktu-waktu dengan pemberitahuan sebelumnya.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Kewajiban Pelanggan</h2>
              <p className="text-slate-600 mb-4">
                Sebagai Pelanggan, Anda setuju untuk:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Memberikan informasi yang akurat dan lengkap untuk pengiriman</li>
                <li>Memastikan barang yang dikirim legal dan tidak melanggar hukum</li>
                <li>Membayar biaya layanan sesuai dengan tarif yang berlaku</li>
                <li>Memberikan informasi kontak yang valid</li>
                <li>Mematuhi semua peraturan yang berlaku terkait barang yang dikirim</li>
                <li>Memberitahukan kami jika terjadi perubahan jadwal atau alamat</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Barang yang Dilarang</h2>
              <p className="text-slate-600 mb-4">
                Pelanggan dilarang mengirimkan barang-barang berikut:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Narkotika dan obat-obatan terlarang</li>
                <li>Senjata api dan bahan peledak</li>
                <li>Barang curian atau hasil kejahatan</li>
                <li>Hewan liar yang dilindungi</li>
                <li>Bahan berbahaya dan beracun</li>
                <li>Barang yang melanggar hak kekayaan intelektual</li>
                <li>Barang lainnya yang dilarang oleh hukum yang berlaku</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Harga dan Pembayaran</h2>
              <p className="text-slate-600 mb-4">
                Harga layanan ditentukan berdasarkan:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-4">
                <li>Jarak tempuh pengiriman</li>
                <li>Berat dan volume barang</li>
                <li>Jenis layanan yang dipilih</li>
                <li>Urgensi pengiriman</li>
              </ul>
              <p className="text-slate-600 mb-4">
                Pembayaran dapat dilakukan melalui:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Tunai</li>
                <li>Transfer bank</li>
                <li>Metode pembayaran lain yang disetujui</li>
              </ul>
              <p className="text-slate-600">
                Pembayaran harus dilunasi sebelum atau saat barang diserahkan untuk pengiriman.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Tanggung Jawab dan Kewajiban Perusahaan</h2>
              <p className="text-slate-600 mb-4">
                CV MITRA WAHANA TRITUNGGAL berkomitmen untuk:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Memberikan layanan transportasi yang profesional</li>
                <li>Memastikan keselamatan barang selama pengiriman</li>
                <li>Mengirimkan barang tepat waktu sesuai kesepakatan</li>
                <li>Memberikan informasi status pengiriman secara berkala</li>
                <li>Menangani keluhan dengan cepat dan profesional</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Batasan Tanggung Jawab</h2>
              <p className="text-slate-600 mb-4">
                CV MITRA WAHANA TRITUNGGAL tidak bertanggung jawab atas:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Keterlambatan yang disebabkan oleh force majeure (bencana alam, kerusuhan, dll)</li>
                <li>Kerusakan yang disebabkan oleh cacat barang dari pengirim</li>
                <li>Kehilangan atau kerusakan barang berharga tinggi yang tidak diasuransikan</li>
                <li>Kerugian tidak langsung atau konsekuensial</li>
                <li>Pelanggaran hak pihak ketiga yang dilakukan oleh Pelanggan</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Asuransi</h2>
              <p className="text-slate-600 mb-4">
                Pelanggan dapat memilih untuk mengasuransikan barang yang dikirim. 
                Klaim asuransi akan diproses sesuai dengan ketentuan polis asuransi yang berlaku. 
                Perusahaan tidak bertanggung jawab atas barang yang tidak diasuransikan.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">10. Pembatalan dan Pengembalian</h2>
              <p className="text-slate-600 mb-4">
                Pembatalan pengiriman dapat dilakukan dengan ketentuan:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Pembatalan sebelum penjemputan: biaya administrasi 10% dari total biaya</li>
                <li>Pembatalan setelah penjemputan: biaya 50% dari total biaya</li>
                <li>Pembatalan karena kesalahan Perusahaan: pengembalian penuh</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">11. Privasi Data</h2>
              <p className="text-slate-600">
                Kami menjaga kerahasiaan data pribadi Pelanggan sesuai dengan Kebijakan Privasi kami. 
                Data Pelanggan hanya akan digunakan untuk keperluan layanan dan tidak akan dibagikan 
                kepada pihak ketiga tanpa persetujuan, kecuali diwajibkan oleh hukum.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">12. Sengketa</h2>
              <p className="text-slate-600 mb-4">
                Setiap sengketa yang timbul dari penggunaan layanan kami akan diselesaikan melalui:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Musyawarah dan mufakat terlebih dahulu</li>
                <li>Mediasi jika musyawarah tidak mencapai kesepakatan</li>
                <li>Penyelesaian melalui pengadilan di wilayah hukum Pematangsiantar</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">13. Perubahan Syarat dan Ketentuan</h2>
              <p className="text-slate-600">
                Kami berhak mengubah Syarat dan Ketentuan ini sewaktu-waktu. Perubahan akan 
                diberitahukan melalui website atau kontak Pelanggan. Penggunaan layanan setelah 
                perubahan dianggap sebagai persetujuan terhadap Syarat yang baru.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">14. Kontak Kami</h2>
              <p className="text-slate-600 mb-4">
                Untuk pertanyaan atau informasi lebih lanjut tentang Syarat dan Ketentuan ini, 
                silakan hubungi kami:
              </p>
              <div className="bg-slate-50 rounded-lg p-4">
                <p className="text-slate-700 mb-2">
                  <strong>CV MITRA WAHANA TRITUNGGAL</strong>
                </p>
                <p className="text-slate-600 mb-1">
                  JALAN BAH LIAS NOMOR 5, Desa/Kelurahan Sigulanggulang
                </p>
                <p className="text-slate-600 mb-1">
                  Kec. Siantar Utara, Kota Pematangsiantar
                </p>
                <p className="text-slate-600 mb-1">
                  Provinsi Sumatera Utara, 21141
                </p>
                <p className="text-slate-600 mb-1">
                  Telepon: 082382466327
                </p>
                <p className="text-slate-600">
                  Email: info@mitra-wahana.com
                </p>
              </div>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">15. Pernyataan Persetujuan</h2>
              <p className="text-slate-600">
                Dengan menggunakan layanan CV MITRA WAHANA TRITUNGGAL, Anda menyatakan bahwa telah 
                membaca, memahami, dan setuju untuk terikat oleh Syarat dan Ketentuan ini.
              </p>
            </section>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-slate-400">
            &copy; 2024 CV MITRA WAHANA TRITUNGGAL. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}