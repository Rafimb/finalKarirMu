import React from "react";
// Import icon jika diperlukan, atau gunakan asset yang ada
import iconEdit from "../../../assets/icons/ProfilPelamar/edit.svg"; 
import userIcon from "../../../assets/icons/ProfilPelamar/user-profile.svg";

export default function ProfileSection({ profile, onEdit }) {
  return (
    <div className="space-y-6">
      {/* ================= HEADER PROFIL (Visual Style Match) ================= */}
      <div className="bg-white rounded-t-xl shadow overflow-hidden">
        <div
          className="flex rounded-t-xl overflow-hidden"
          style={{
            background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
          }}
        >
          <div className="flex items-center p-6 flex-1 text-white gap-6">
            <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center overflow-hidden">
              {profile.photo ? (
                <img
                  src={profile.photo}
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              ) : (
                <img src={userIcon} className="w-10 h-10" alt="user" />
              )}
            </div>

            <div className="w-px bg-white/30 h-16 hidden md:block"></div>

            <div>
              <h1 className="font-bold text-xl">Profil Saya</h1>
              <p className="text-sm opacity-90">{profile.headline || "Belum ada headline"}</p>
            </div>
          </div>
        </div>
      </div>

      {/* ================= BIODATA CONTENT ================= */}
      <div className="space-y-6">
        {/* Header Seksi */}
        <div
          className="text-white font-medium px-4 py-3 rounded-t-xl"
          style={{
            background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
          }}
        >
          Informasi Pribadi
        </div>

        {/* Tentang Saya / Deskripsi */}
        {profile.about_me && (
          <div className="bg-white rounded-xl shadow p-6 text-sm text-gray-700">
            <p className="font-semibold mb-2 text-gray-800">Tentang Saya</p>
            <p className="leading-relaxed">{profile.about_me}</p>
          </div>
        )}

        {/* Detail Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Card Kiri */}
          <div className="bg-white rounded-xl shadow p-6 text-sm text-gray-700 space-y-4">
            {profile.address && (
              <div>
                <p className="font-semibold text-gray-500">Alamat</p>
                <p className="text-gray-800">{profile.address}</p>
              </div>
            )}
            {profile.location && (
              <div>
                <p className="font-semibold text-gray-500">Lokasi</p>
                <p className="text-gray-800">{profile.location}</p>
              </div>
            )}
            {profile.gender && (
              <div>
                <p className="font-semibold text-gray-500">Jenis Kelamin</p>
                <p className="text-gray-800">
                  {profile.gender === "male" ? "Laki-laki" : "Perempuan"}
                </p>
              </div>
            )}
          </div>

          {/* Card Kanan */}
          <div className="bg-white rounded-xl shadow p-6 text-sm text-gray-700 space-y-4">
            {profile.age && (
              <div>
                <p className="font-semibold text-gray-500">Umur</p>
                <p className="text-gray-800">{profile.age} Tahun</p>
              </div>
            )}
            {profile.whatsapp && (
              <div>
                <p className="font-semibold text-gray-500">WhatsApp</p>
                <p className="text-gray-800">{profile.whatsapp}</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Button */}
        <div className="bg-white rounded-xl shadow p-4 flex justify-end">
          <button
            onClick={onEdit}
            className="flex items-center gap-2 border border-[#409144] text-[#409144] px-4 py-2 rounded-md text-sm font-medium hover:bg-green-50 transition-colors"
          >
            <img src={iconEdit} alt="Edit" className="w-4 h-4" />
            Edit Profil
          </button>
        </div>
      </div>
    </div>
  );
}