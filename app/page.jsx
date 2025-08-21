// app/page.tsx (Landing Page - sebelum login)
import Link from "next/link";

export default function LandingPage() {
  return (
    <body className="bg-white">
      {/* Navbar */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-xl font-bold text-green-600">
                DroidMart
              </a>
            </div>

            {/* Menu */}
            <nav className="hidden md:flex space-x-6 pl-5">
              <a href="#fitur" className="text-gray-600 hover:text-green-600">Fitur</a>
              <a href="#testimoni" className="text-gray-600 hover:text-green-600">Testimoni</a>
              <a href="#cta" className="text-gray-600 hover:text-green-600">Mulai</a>
            </nav>

            {/* Login / Register */}
            <div className="flex items-center space-x-4">
              <Link
                href="/login"
                className="px-4 py-2 text-green-600 border border-green-600 rounded-lg hover:bg-green-50"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Daftar
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-green-50 py-20">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center">
          <div className="flex-1 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-800 leading-tight">
              Selamat Datang di <span className="text-green-600">DroidMart</span>
            </h1>
            <p className="mt-4 text-gray-600 text-lg">
              Temukan berbagai gadget terbaru dengan harga terbaik. Belanja mudah, cepat, dan aman hanya di DroidMart.
            </p>
            <div className="mt-6 flex gap-4 justify-center md:justify-start">
              <Link
                href="/register"
                className="px-6 py-3 bg-green-600 text-white rounded-xl shadow hover:bg-green-700 transition"
              >
                Daftar Sekarang
              </Link>
              <Link
                href="/login"
                className="px-6 py-3 border border-green-600 text-green-600 rounded-xl hover:bg-green-50 transition"
              >
                Login
              </Link>
            </div>
          </div>

          <div className="flex-1 mt-10 md:mt-0 flex justify-center">
            <img
              src="https://dummyimage.com/500x400/ebf5eb/2f855a&text=E-commerce+Landing"
              alt="Hero Gadget"
              className="rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </section>

      {/* Fitur Section */}
      <section id="fitur" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">
            Kenapa Pilih DroidMart?
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 border rounded-2xl shadow hover:shadow-lg transition text-center">
              <h3 className="text-xl font-semibold mb-2">Produk Terbaru</h3>
              <p className="text-gray-600">Selalu update dengan gadget paling populer.</p>
            </div>
            <div className="p-6 border rounded-2xl shadow hover:shadow-lg transition text-center">
              <h3 className="text-xl font-semibold mb-2">Harga Terjangkau</h3>
              <p className="text-gray-600">Diskon dan promo menarik setiap hari.</p>
            </div>
            <div className="p-6 border rounded-2xl shadow hover:shadow-lg transition text-center">
              <h3 className="text-xl font-semibold mb-2">Pengiriman Cepat</h3>
              <p className="text-gray-600">Pesananmu sampai dengan aman & tepat waktu.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimoni */}
      <section id="testimoni" className="py-20 bg-green-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-12">Apa Kata Mereka?</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white border rounded-2xl shadow">
              <p className="text-gray-600">"Produk original, kualitas mantap, pengiriman cepat banget."</p>
              <h4 className="mt-4 font-semibold">Budi Santoso</h4>
            </div>
            <div className="p-6 bg-white border rounded-2xl shadow">
              <p className="text-gray-600">"Belanja jadi gampang, tinggal klik barang langsung dikirim."</p>
              <h4 className="mt-4 font-semibold">Rina Maharani</h4>
            </div>
            <div className="p-6 bg-white border rounded-2xl shadow">
              <p className="text-gray-600">"Harga lebih murah daripada toko lain, worth it banget."</p>
              <h4 className="mt-4 font-semibold">Andi Wijaya</h4>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-20 text-center bg-green-600 text-white">
        <h2 className="text-3xl font-bold mb-4">Mulai Belanja Gadget Sekarang!</h2>
        <p className="mb-6">Daftar gratis dan nikmati pengalaman belanja yang lebih mudah.</p>
        <Link
          href="/register"
          className="px-8 py-4 bg-white text-green-600 font-semibold rounded-xl shadow hover:bg-gray-100"
        >
          Daftar Gratis
        </Link>
      </section>

      {/* Footer */}
      <footer className="py-6 text-center text-gray-500 border-t mt-12">
        © {new Date().getFullYear()} DroidMart. All rights reserved.
      </footer>
    </body>
  );
}
