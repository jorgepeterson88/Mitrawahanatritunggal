'use client';

import { useState } from 'react';
import { Phone, Mail, MapPin, Menu, X, Shield, FileText, Users, Truck, Clock, Award, ChevronRight } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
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
                <p className="text-xs text-slate-600">Partner Terpercaya dalam Solusi Transportasi</p>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link href="/" className="text-slate-900 hover:text-blue-600 font-medium transition-colors">Beranda</Link>
              <Link href="/privacy" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Privacy Policy</Link>
              <Link href="/terms" className="text-slate-600 hover:text-blue-600 font-medium transition-colors">Terms & Conditions</Link>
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
              <Link href="/" className="block px-3 py-2 text-slate-900 hover:text-blue-600 font-medium">Beranda</Link>
              <Link href="/privacy" className="block px-3 py-2 text-slate-600 hover:text-blue-600 font-medium">Privacy Policy</Link>
              <Link href="/terms" className="block px-3 py-2 text-slate-600 hover:text-blue-600 font-medium">Terms & Conditions</Link>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="/hero-bg.jpg" alt="Transportasi dan Logistik" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-800/80"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto">
          <div className="text-center text-white">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              <span className="text-yellow-400">CV MITRA WAHANA</span>
              <br />
              <span className="text-white">TRITUNGGAL</span>
            </h2>
            <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto text-blue-100">
              Solusi transportasi dan logistik terpercaya untuk mendukung pertumbuhan bisnis Anda
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-yellow-400 text-blue-900 px-8 py-3 rounded-lg font-semibold hover:bg-yellow-300 transition-colors shadow-lg">
                Hubungi Kami
              </button>
              <button className="bg-white/20 backdrop-blur-sm text-white border-2 border-white px-8 py-3 rounded-lg font-semibold hover:bg-white/30 transition-colors">
                Pelajari Lebih Lanjut
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Mengapa Memilih Kami</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Kami berkomitmen memberikan layanan terbaik dengan profesionalisme dan kehandalan yang terjamin
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center group">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Truck className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Armada Terlengkap</h4>
              <p className="text-slate-600 text-sm">Berbagai jenis kendaraan untuk memenuhi kebutuhan transportasi Anda</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Clock className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Tepat Waktu</h4>
              <p className="text-slate-600 text-sm">Komitmen untuk pengiriman yang tepat waktu dan aman</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Users className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Tim Profesional</h4>
              <p className="text-slate-600 text-sm">Tenaga ahli yang berpengalaman dan terlatih</p>
            </div>
            
            <div className="text-center group">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-600 transition-colors">
                <Award className="text-blue-600 group-hover:text-white transition-colors" size={32} />
              </div>
              <h4 className="font-semibold text-slate-900 mb-2">Berkualitas</h4>
              <p className="text-slate-600 text-sm">Standar kualitas tinggi untuk setiap layanan</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-blue-600 to-blue-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h3 className="text-3xl font-bold text-white mb-6">Tentang <span className="text-yellow-400">CV MITRA WAHANA TRITUNGGAL</span></h3>
              <p className="text-blue-100 mb-6 leading-relaxed">
                CV MITRA WAHANA TRITUNGGAL adalah perusahaan transportasi dan logistik yang berkomitmen 
                untuk memberikan solusi terbaik bagi kebutuhan pengiriman dan distribusi Anda. 
                Dengan pengalaman bertahun-tahun, kami telah membangun reputasi sebagai mitra 
                terpercaya bagi berbagai bisnis di Sumatera Utara dan sekitarnya.
              </p>
              <p className="text-blue-100 mb-6 leading-relaxed">
                Kami mengutamakan keamanan, ketepatan waktu, dan kepuasan pelanggan dalam setiap 
                layanan yang kami berikan. Armada kami yang modern dan tim yang profesional siap 
                mendukung operasional bisnis Anda.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white font-semibold">1000+</p>
                  <p className="text-blue-100 text-sm">Pelanggan Puas</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white font-semibold">50+</p>
                  <p className="text-blue-100 text-sm">Armada Kendaraan</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                  <p className="text-white font-semibold">10+</p>
                  <p className="text-blue-100 text-sm">Tahun Pengalaman</p>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              <h4 className="text-2xl font-bold text-slate-900 mb-6">Hubungi Kami</h4>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <MapPin className="text-blue-600 mt-1" size={20} />
                  <div>
                    <p className="font-semibold text-slate-900">Alamat</p>
                    <p className="text-slate-600 text-sm">
                      JALAN BAH LIAS NOMOR 5, Desa/Kelurahan Sigulanggulang, 
                      Kec. Siantar Utara, Kota Pematangsiantar, 
                      Provinsi Sumatera Utara, 21141
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Phone className="text-blue-600" size={20} />
                  <div>
                    <p className="font-semibold text-slate-900">Telepon</p>
                    <p className="text-slate-600 text-sm">082382466327</p>
                  </div>
                </div>
                <div className="flex items-center space-x-3">
                  <Mail className="text-blue-600" size={20} />
                  <div>
                    <p className="font-semibold text-slate-900">Email</p>
                    <p className="text-slate-600 text-sm">info@mitra-wahana.com</p>
                  </div>
                </div>
              </div>
              <button className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors mt-6">
                Kirim Pesan
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold text-slate-900 mb-4">Layanan Kami</h3>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Berbagai layanan transportasi dan logistik yang disesuaikan dengan kebutuhan bisnis Anda
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Truck className="text-blue-600" size={24} />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">Pengiriman Barang</h4>
              <p className="text-slate-600 mb-4">Layanan pengiriman barang antar kota dan provinsi dengan armada yang terjamin keamanannya.</p>
              <a href="#" className="text-blue-600 font-medium flex items-center hover:text-blue-700">
                Pelajari lebih lanjut <ChevronRight size={16} className="ml-1" />
              </a>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Users className="text-blue-600" size={24} />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">Sewa Kendaraan</h4>
              <p className="text-slate-600 mb-4">Penyewaan kendaraan untuk kebutuhan bisnis dengan sopir berpengalaman dan profesional.</p>
              <a href="#" className="text-blue-600 font-medium flex items-center hover:text-blue-700">
                Pelajari lebih lanjut <ChevronRight size={16} className="ml-1" />
              </a>
            </div>
            
            <div className="bg-white rounded-xl p-6 shadow-lg hover:shadow-xl transition-shadow">
              <div className="bg-blue-100 w-12 h-12 rounded-lg flex items-center justify-center mb-4">
                <Shield className="text-blue-600" size={24} />
              </div>
              <h4 className="text-xl font-semibold text-slate-900 mb-3">Logistik Terpadu</h4>
              <p className="text-slate-600 mb-4">Solusi logistik lengkap dari gudang hingga pengiriman ke tujuan akhir.</p>
              <a href="#" className="text-blue-600 font-medium flex items-center hover:text-blue-700">
                Pelajari lebih lanjut <ChevronRight size={16} className="ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <img src="/logo.png" alt="CV MITRA WAHANA TRITUNGGAL" className="h-10 w-auto mr-3" />
                <div>
                  <h4 className="text-xl font-bold">CV MITRA WAHANA TRITUNGGAL</h4>
                  <p className="text-slate-400 text-sm">Partner Terpercaya dalam Solusi Transportasi</p>
                </div>
              </div>
              <p className="text-slate-400 mb-4">
                Perusahaan transportasi dan logistik profesional yang berkomitmen 
                memberikan layanan terbaik untuk mendukung kesuksesan bisnis Anda.
              </p>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Layanan</h5>
              <ul className="space-y-2 text-slate-400">
                <li><a href="#" className="hover:text-white transition-colors">Pengiriman Barang</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Sewa Kendaraan</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Logistik Terpadu</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Konsultasi</a></li>
              </ul>
            </div>
            
            <div>
              <h5 className="font-semibold mb-4">Legal</h5>
              <ul className="space-y-2 text-slate-400">
                <li><Link href="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link></li>
                <li><Link href="/terms" className="hover:text-white transition-colors">Terms & Conditions</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-400">
            <p>&copy; 2024 CV MITRA WAHANA TRITUNGGAL. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}