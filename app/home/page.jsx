import Link from "next/link";

export default function HomePage() {
  return (
    <div className="bg-white">
      {/* ================= NAVBAR ================= */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0">
              <a href="/" className="text-xl font-bold text-green-600">
                DroidMart
              </a>
            </div>

            {/* Nav Menu */}
            <nav className="hidden md:flex space-x-6 pl-5">
              <a href="/home" className="text-green-600 font-semibold">
                Home
              </a>
              <a href="#kategori" className="text-gray-600 hover:text-green-600">
                Kategori
              </a>
              <a href="#rekomendasi" className="text-gray-600 hover:text-green-600">
                Rekomendasi
              </a>
              <a href="#promo" className="text-gray-600 hover:text-green-600">
                Promo
              </a>
            </nav>

            {/* Search */}
            <div className="hidden md:flex flex-1 mx-6">
              <input
                type="text"
                placeholder="Cari produk..."
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400"
              />
            </div>

            {/* Cart & Profile */}
            <div className="flex items-center space-x-4">
              {/* Cart */}
              <button className="relative text-gray-600 hover:text-green-600">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2 9h12l-2-9"
                  />
                </svg>
                <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs px-1 rounded-full">
                  3
                </span>
              </button>

              {/* Profile */}
              <div className="relative group">
                <button className="flex items-center space-x-2 text-gray-600 hover:text-green-600">
                  <img src="https://i.pravatar.cc/100" alt="user" className="w-8 h-8 rounded-full" />
                  <span className="hidden md:block">Dandi. F</span>
                </button>
                <div className="absolute right-0 mt-2 w-40 bg-white border rounded shadow-md opacity-0 group-hover:opacity-100 group-hover:visible invisible transition-all duration-200 z-40">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Profil
                  </Link>
                  <a
                    href="#"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Pesanan Saya
                  </a>
                  <a
                    href="/"
                    className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ================= WELCOME BANNER ================= */}
      <section className="bg-green-50 py-12 text-center">
        <h1 className="text-3xl font-bold text-gray-800">
          Selamat Datang Kembali, <span className="text-green-600">Dandi</span> 👋
        </h1>
        <p className="mt-2 text-gray-600">
          Yuk cek produk terbaru & promo spesial hari ini!
        </p>
      </section>

      {/* ================= PRODUK TERBARU ================= */}
      <section id="produk" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-8">Produk Terbaru</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {["iPhone 15", "Samsung S23", "MacBook Air", "Xiaomi Pad"].map(
              (item, idx) => (
                <div
                  key={idx}
                  className="p-4 border rounded-2xl shadow hover:shadow-lg transition"
                >
                  <img
                    src={`https://dummyimage.com/300x200/ebf5eb/2f855a&text=${item}`}
                    alt={item}
                    className="rounded-lg mb-3"
                  />
                  <h3 className="text-lg font-semibold">{item}</h3>
                  <p className="text-green-600 font-bold">
                    {item.includes("iPhone")
                      ? "Rp 15.000.000"
                      : item.includes("Samsung")
                      ? "Rp 13.000.000"
                      : item.includes("MacBook")
                      ? "Rp 18.000.000"
                      : "Rp 4.000.000"}
                  </p>
                  <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 w-full">
                    Tambah ke Keranjang
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= KATEGORI ================= */}
      <section id="kategori" className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-2xl font-bold mb-8">Kategori Populer</h2>
          <div className="grid md:grid-cols-4 gap-6">
            {["Smartphone", "Laptop", "Tablet", "Aksesoris"].map((cat, idx) => (
              <div
                key={idx}
                className="p-6 border rounded-xl shadow hover:shadow-lg transition bg-white"
              >
                <h3 className="text-lg font-semibold text-green-600 mb-2">
                  {cat}
                </h3>
                <p className="text-gray-600">Lihat produk {cat.toLowerCase()} terbaik</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= REKOMENDASI ================= */}
      <section id="rekomendasi" className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-2xl font-bold mb-8">Rekomendasi Untukmu</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {["AirPods Pro", "Smartwatch", "Mechanical Keyboard"].map(
              (rec, idx) => (
                <div
                  key={idx}
                  className="p-6 border rounded-xl shadow hover:shadow-lg transition"
                >
                  <img
                    src={`https://dummyimage.com/300x200/ebf5eb/2f855a&text=${rec}`}
                    alt={rec}
                    className="rounded-lg mb-4"
                  />
                  <h3 className="text-lg font-semibold">{rec}</h3>
                  <p className="text-green-600 font-bold">
                    {rec === "AirPods Pro"
                      ? "Rp 3.000.000"
                      : rec === "Smartwatch"
                      ? "Rp 2.500.000"
                      : "Rp 1.200.000"}
                  </p>
                  <button className="mt-3 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 w-full">
                    Beli Sekarang
                  </button>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* ================= PROMO ================= */}
      <section id="promo" className="py-16 bg-green-50 text-center">
        <h2 className="text-2xl font-bold mb-4">Promo Eksklusif</h2>
        <p className="text-gray-600 mb-6">
          Nikmati diskon spesial untuk member terdaftar!
        </p>
        <a
          href="#produk"
          className="px-6 py-3 bg-green-600 text-white rounded-lg shadow hover:bg-green-700"
        >
          Cek Promo
        </a>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="py-10 bg-gray-100 text-gray-600 border-t mt-12">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold text-green-600 mb-3">DroidMart</h3>
            <p>Belanja gadget mudah, cepat, dan terpercaya.</p>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Navigasi</h4>
            <ul className="space-y-2">
              <li>
                <a href="/home" className="hover:text-green-600">
                  Home
                </a>
              </li>
              <li>
                <a href="#kategori" className="hover:text-green-600">
                  Kategori
                </a>
              </li>
              <li>
                <a href="#rekomendasi" className="hover:text-green-600">
                  Rekomendasi
                </a>
              </li>
              <li>
                <a href="#promo" className="hover:text-green-600">
                  Promo
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3">Kontak</h4>
            <p>Email: support@droidmart.com</p>
            <p>Telp: +62 812-3456-7890</p>
          </div>
        </div>
        <p className="text-center mt-8 text-sm">
          © {new Date().getFullYear()} DroidMart. All rights reserved.
        </p>
      </footer>
    </div>
  );
}
