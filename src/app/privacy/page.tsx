'use client';

import { useState } from 'react';
import { Menu, X, Shield, ArrowLeft, Home, FileText } from 'lucide-react';
import Link from 'next/link';

export default function Privacy() {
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
                <p className="text-xs text-slate-600">Privacy Policy</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center">
                <Home size={16} className="mr-1" />
                Beranda
              </Link>
              <Link href="/privacy" className="text-slate-900 hover:text-blue-600 font-medium transition-colors flex items-center">
                <Shield size={16} className="mr-1" />
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-slate-600 hover:text-blue-600 font-medium transition-colors flex items-center">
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
              <Link href="/privacy" className="block px-3 py-2 text-slate-900 hover:text-blue-600 font-medium">Privacy Policy</Link>
              <Link href="/terms" className="block px-3 py-2 text-slate-600 hover:text-blue-600 font-medium">Terms & Conditions</Link>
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
                <Shield className="text-blue-600" size={32} />
              </div>
              <div>
                <h1 className="text-3xl font-bold text-slate-900">Privacy Policy</h1>
                <p className="text-slate-600">Kebijakan Privasi CV MITRA WAHANA TRITUNGGAL</p>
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
              <h2 className="text-2xl font-bold text-slate-900 mb-4">1. Pendahuluan</h2>
              <p className="text-slate-600 mb-4">
                Selamat datang di CV MITRA WAHANA TRITUNGGAL. Kami sangat menjaga privasi Anda dan 
                berkomitmen untuk melindungi data pribadi yang Anda berikan kepada kami. Kebijakan 
                Privasi ini menjelaskan bagaimana kami mengumpulkan, menggunakan, dan melindungi 
                informasi pribadi Anda saat menggunakan layanan kami.
              </p>
              <p className="text-slate-600">
                Dengan menggunakan layanan CV MITRA WAHANA TRITUNGGAL, Anda menyetujui pengumpulan 
                dan penggunaan data sesuai dengan kebijakan ini.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">2. Informasi yang Kami Kumpulkan</h2>
              
              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.1 Informasi Pribadi</h3>
              <p className="text-slate-600 mb-4">
                Kami dapat mengumpulkan informasi pribadi berikut:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-4">
                <li>Nama lengkap</li>
                <li>Alamat email</li>
                <li>Nomor telepon</li>
                <li>Alamat lengkap</li>
                <li>Informasi perusahaan (jika applicable)</li>
                <li>Data identifikasi lainnya yang relevan dengan layanan</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.2 Informasi Layanan</h3>
              <p className="text-slate-600 mb-4">
                Informasi terkait penggunaan layanan:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-4">
                <li>Riwayat pengiriman</li>
                <li>Data logistik dan transportasi</li>
                <li>Preferensi layanan</li>
                <li>Informasi pembayaran</li>
              </ul>

              <h3 className="text-xl font-semibold text-slate-800 mb-3">2.3 Informasi Teknis</h3>
              <p className="text-slate-600 mb-4">
                Informasi yang dikumpulkan secara otomatis:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Alamat IP</li>
                <li>Jenis perangkat</li>
                <li>Browser yang digunakan</li>
                <li>Waktu akses</li>
                <li>Data analitik penggunaan website</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">3. Penggunaan Informasi</h2>
              <p className="text-slate-600 mb-4">
                Kami menggunakan informasi yang Anda berikan untuk:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Menyediakan dan meningkatkan layanan transportasi dan logistik</li>
                <li>Memproses permintaan dan transaksi Anda</li>
                <li>Mengkomunikasikan informasi terkait layanan</li>
                <li>Memberikan dukungan pelanggan</li>
                <li>Mengirimkan informasi penting terkait pengiriman</li>
                <li>Memastikan keamanan dan kepatuhan hukum</li>
                <li>Melakukan analisis untuk meningkatkan kualitas layanan</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">4. Berbagi Informasi</h2>
              <p className="text-slate-600 mb-4">
                CV MITRA WAHANA TRITUNGGAL tidak menjual, menyewakan, atau membagikan informasi 
                pribadi Anda kepada pihak ketiga untuk tujuan pemasaran. Kami hanya akan membagikan 
                informasi Anda dalam kondisi berikut:
              </p>
              <ul className="list-disc pl-6 text-slate-600 mb-4">
                <li>Dengan persetujuan Anda yang eksplisit</li>
                <li>Untuk memenuhi kebutuhan layanan yang Anda minta</li>
                <li>Untuk mematuhi kewajiban hukum</li>
                <li>Untuk melindungi hak, properti, atau keselamatan kami atau pihak lain</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">5. Keamanan Data</h2>
              <p className="text-slate-600 mb-4">
                Kami menerapkan berbagai langkah keamanan untuk melindungi informasi pribadi Anda:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Enkripsi data saat transmisi dan penyimpanan</li>
                <li>Akses terbatas ke informasi pribadi</li>
                <li>Protokol keamanan yang ketat</li>
                <li>Monitoring keamanan berkelanjutan</li>
                <li>Pelatihan reguler staf tentang keamanan data</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">6. Hak Anda</h2>
              <p className="text-slate-600 mb-4">
                Sebagai pemilik data, Anda memiliki hak untuk:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Mengakses informasi pribadi yang kami simpan tentang Anda</li>
                <li>Memperbaiki informasi yang tidak akurat</li>
                <li>Menghapus informasi pribadi Anda (dalam kondisi tertentu)</li>
                <li>Menolak pemrosesan data tertentu</li>
                <li>Meminta pembatasan pemrosesan data</li>
                <li>Memindahkan data Anda ke penyedia layanan lain</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">7. Cookies</h2>
              <p className="text-slate-600 mb-4">
                Website kami menggunakan cookies untuk meningkatkan pengalaman pengguna. Cookies 
                adalah file kecil yang disimpan di browser Anda. Kami menggunakan cookies untuk:
              </p>
              <ul className="list-disc pl-6 text-slate-600">
                <li>Menyimpan preferensi Anda</li>
                <li>Menganalisis traffic website</li>
                <li>Mempersonalisasi konten</li>
                <li>Memperbaiki performa website</li>
              </ul>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">8. Perubahan Kebijakan</h2>
              <p className="text-slate-600">
                Kami dapat memperbarui Kebijakan Privasi ini dari waktu ke waktu. Perubahan akan 
                diberitahukan melalui website atau email Anda. Kami menyarankan Anda untuk 
                secara berkala meninjau kebijakan ini untuk tetap mendapatkan informasi terbaru 
                tentang bagaimana kami melindungi data Anda.
              </p>
            </section>

            <section className="mb-8">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">9. Kontak Kami</h2>
              <p className="text-slate-600 mb-4">
                Jika Anda memiliki pertanyaan atau kekhawatiran tentang Kebijakan Privasi ini, 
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
                  Email: privacy@mitra-wahana.com
                </p>
              </div>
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