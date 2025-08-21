// app/profile/page.jsx
export default function Profile() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 py-12 text-center text-white">
        <h1 className="text-3xl font-bold">Profil Saya</h1>
        <p className="mt-2 text-gray-100">Kelola informasi akun Anda</p>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-10 grid md:grid-cols-3 gap-8">
        {/* Sidebar Profile Info */}
        <div className="bg-white shadow rounded-xl p-6 text-center">
          <img
            src="https://dummyimage.com/150x150/ebf5eb/2f855a&text=User"
            alt="Profile"
            className="w-32 h-32 mx-auto rounded-full mb-4"
          />
          <h2 className="text-xl font-semibold text-gray-800">Dandi. F</h2>
          <p className="text-gray-500 text-sm">dandi.fairuz@example.com</p>
          <button className="mt-4 w-full px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition">
            Edit Profil
          </button>
        </div>

        {/* Main Content */}
        <div className="md:col-span-2 space-y-8">
          {/* Akun */}
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Informasi Akun</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-500">Nama Lengkap</p>
                <p className="font-medium">Dandi Fairuz</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Email</p>
                <p className="font-medium">dandi.fairuz@example.com</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">No. Telepon</p>
                <p className="font-medium">+62 812-3456-7890</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Alamat</p>
                <p className="font-medium">Jl. Mawar No. 123, Jakarta</p>
              </div>
            </div>
          </div>

          {/* Pesanan */}
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Pesanan Terakhir</h3>
            <ul className="divide-y">
              <li className="py-3 flex justify-between">
                <span>Smartphone Samsung A52</span>
                <span className="text-green-600 font-medium">Selesai</span>
              </li>
              <li className="py-3 flex justify-between">
                <span>Laptop ASUS VivoBook</span>
                <span className="text-yellow-600 font-medium">Diproses</span>
              </li>
              <li className="py-3 flex justify-between">
                <span>Headset Bluetooth</span>
                <span className="text-red-600 font-medium">Dibatalkan</span>
              </li>
            </ul>
          </div>

          {/* Pengaturan */}
          <div className="bg-white shadow rounded-xl p-6">
            <h3 className="text-lg font-bold mb-4">Pengaturan Akun</h3>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
                Ubah Password
              </button>
              <button className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition">
                Kelola Alamat
              </button>
              <button className="px-4 py-2 border border-red-500 text-red-600 rounded-lg hover:bg-red-50 transition">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
