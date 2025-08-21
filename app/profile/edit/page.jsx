"use client";

import { useState } from "react";

export default function EditProfile() {
  const [form, setForm] = useState({
    name: "Dandi Fairuz",
    email: "dandi.fairuz@example.com",
    phone: "+62 812-3456-7890",
    address: "Jl. Mawar No. 123, Jakarta",
  });

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e) {
    e.preventDefault();
    alert("Profil berhasil diperbarui! 🎉");
  }

  return (
    <main className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-green-600 py-12 text-center text-white">
        <h1 className="text-3xl font-bold">Edit Profil</h1>
        <p className="mt-2 text-gray-100">Perbarui informasi akun Anda</p>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-10">
        <form
          onSubmit={handleSubmit}
          className="bg-white shadow rounded-xl p-6 space-y-6"
        >
          {/* Nama */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nama Lengkap
            </label>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              className="mt-1 w-full border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="mt-1 w-full border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>

          {/* Nomor Telepon */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Nomor Telepon
            </label>
            <input
              type="text"
              name="phone"
              value={form.phone}
              onChange={handleChange}
              className="mt-1 w-full border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>

          {/* Alamat */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Alamat
            </label>
            <textarea
              name="address"
              value={form.address}
              onChange={handleChange}
              rows="3"
              className="mt-1 w-full border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500"
            />
          </div>

          {/* Foto Profil */}
          <div>
            <label className="block text-sm font-medium text-gray-700">
              Foto Profil
            </label>
            <input
              type="file"
              className="mt-1 w-full text-sm text-gray-500 border border-gray-300 rounded-lg cursor-pointer focus:outline-none"
            />
          </div>

          {/* Tombol Aksi */}
          <div className="flex justify-between">
            <a
              href="/profile"
              className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Batal
            </a>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Simpan Perubahan
            </button>
          </div>
        </form>
      </div>
    </main>
  );
}
