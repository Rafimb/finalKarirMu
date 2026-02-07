// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function ProfileForm({
//   initialData,
//   mode = "create", // "create" | "edit"
//   onChange,
//   onCancel,
// }) {
//   const [form, setForm] = useState({
//     headline: "",
//     about_me: "",
//     address: "",
//     location: "",
//     age: "",
//     gender: "",
//     whatsapp: "",
//   });

//   const [photoFile, setPhotoFile] = useState(null);
//   const [photoPreview, setPhotoPreview] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   /* ======================
//      Prefill data (Edit)
//   ====================== */
//   useEffect(() => {
//     if (mode === "edit" && initialData) {
//       setForm({
//         headline: initialData.headline || "",
//         about_me: initialData.about_me || "",
//         address: initialData.address || "",
//         location: initialData.location || "",
//         age: initialData.age || "",
//         gender: initialData.gender || "",
//         whatsapp: initialData.whatsapp || "",
//       });

//       if (initialData.photo?.url) {
//         setPhotoPreview(initialData.photo.url);
//       }
//     }
//   }, [mode, initialData]);

//   /* ======================
//      Input handler
//   ====================== */
//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   };

//   const handlePhotoChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setPhotoFile(file);
//     setPhotoPreview(URL.createObjectURL(file));
//   };

//   /* ======================
//      Submit
//   ====================== */
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (loading) return;

//     setLoading(true);
//     setError("");

//     try {
//       const formData = new FormData();

//       Object.entries(form).forEach(([key, value]) => {
//         formData.append(key, value);
//       });

//       if (photoFile) {
//         formData.append("photo", photoFile);
//       }

//       const url =
//         mode === "edit"
//           ? `http://localhost:5000/api/user/profile/`
//           : "http://localhost:5000/api/user/profile";

//       const method = "post";

//       const res = await axios({
//         method,
//         url,
//         data: formData,
//         headers: {
//           Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//         },
//       });

//       // ⬅️ penting: kirim balik data ke parent
//       onSaved(res.data.data);
//       onCancel?.();
//     } catch (error) {
//       setError(error.response?.data?.message || "Terjadi kesalahan");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="max-w-3xl mx-auto bg-white p-6 rounded-xl shadow">
//       <h1 className="text-2xl font-semibold mb-6">
//         {mode === "edit" ? "Edit Profil" : "Lengkapi Profil Anda"}
//       </h1>

//       <form onSubmit={handleSubmit} className="space-y-5">
//         {/* Photo Upload */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Foto Profil
//           </label>

//           {photoPreview && (
//             <img
//               src={photoPreview}
//               alt="Preview"
//               className="w-24 h-24 object-cover rounded-full mb-2"
//             />
//           )}

//           <input
//             type="file"
//             accept="image/*"
//             onChange={handlePhotoChange}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Headline */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Headline
//           </label>
//           <input
//             type="text"
//             name="headline"
//             value={form.headline}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//             required
//           />
//         </div>

//         {/* About Me */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Tentang Saya
//           </label>
//           <textarea
//             name="about_me"
//             value={form.about_me}
//             onChange={handleChange}
//             rows={4}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Address */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Alamat
//           </label>
//           <textarea
//             name="address"
//             value={form.address}
//             onChange={handleChange}
//             rows={2}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Location */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Lokasi
//           </label>
//           <input
//             type="text"
//             name="location"
//             value={form.location}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {/* Age & Gender */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Umur
//             </label>
//             <input
//               type="number"
//               name="age"
//               value={form.age}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2"
//             />
//           </div>

//           <div>
//             <label className="block text-sm font-medium mb-1">
//               Gender
//             </label>
//             <select
//               name="gender"
//               value={form.gender}
//               onChange={handleChange}
//               className="w-full border rounded-lg px-4 py-2"
//             >
//               <option value="">Pilih</option>
//               <option value="male">Laki-laki</option>
//               <option value="female">Perempuan</option>
//             </select>
//           </div>
//         </div>

//         {/* WhatsApp */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             WhatsApp
//           </label>
//           <input
//             type="text"
//             name="whatsapp"
//             value={form.whatsapp}
//             onChange={handleChange}
//             className="w-full border rounded-lg px-4 py-2"
//           />
//         </div>

//         {error && (
//           <p className="text-red-500 text-sm">{error}</p>
//         )}

//         {/* Action */}
//         <div className="flex justify-end gap-3">
//           {mode === "edit" && (
//             <button
//               type="button"
//               onClick={onCancel}
//               className="px-4 py-2 border rounded-lg"
//             >
//               Batal
//             </button>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-60"
//           >
//             {loading
//               ? "Menyimpan..."
//               : mode === "edit"
//               ? "Update Profil"
//               : "Simpan Profil"}
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// }



import { useEffect, useState } from "react";
import userIcon from "../../../assets/icons/ProfilPelamar/user-profile.svg";

export default function ProfileForm({
  value = {},
  onChange,
  mode = "create",
  onCancel,
}) {
  const [photoPreview, setPhotoPreview] = useState("");

  /* Logic Prefill Foto */
  useEffect(() => {
    if (typeof value.photo === "string") {
      setPhotoPreview(value.photo);
    }
  }, [value.photo]);

  const updateField = (name, val) => {
    onChange({
      ...value,
      [name]: val,
    });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setPhotoPreview(URL.createObjectURL(file));
    updateField("photo", file);
  };

  const handlePhotoDelete = () => {
    setPhotoPreview("");
    updateField("photo", null);
  };

  return (
    <div className="w-full space-y-6">
      {/* ================= BIODATA SECTION ================= */}
      <div>
        <div
          className="px-4 py-3 rounded-t-2xl font-medium text-white"
          style={{
            background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
          }}
        >
          {mode === "edit" ? "Edit Biodata" : "Biodata"}
        </div>

        <div className="bg-white rounded-b-2xl shadow-sm px-8 py-10 space-y-8">
          
          {/* FOTO PROFIL */}
          <div className="flex items-center gap-10 pb-2">
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 rounded-full bg-[#F2F4F8] flex items-center justify-center border overflow-hidden flex-none">
                {photoPreview ? (
                  <img src={photoPreview} className="w-full h-full object-cover" alt="Preview" />
                ) : (
                  <img src={userIcon} className="w-10 opacity-30" alt="Default User" />
                )}
              </div>

              <div className="flex flex-col gap-3">
                <label className="border border-blue-600 text-blue-600 px-5 py-2 text-sm rounded-md hover:bg-blue-50 cursor-pointer text-center font-medium transition-colors">
                  Upload Photo
                  <input
                    type="file"
                    hidden
                    accept="image/*"
                    onChange={handlePhotoChange}
                  />
                </label>

                <button
                  type="button"
                  onClick={handlePhotoDelete}
                  className={`text-sm text-red-600 hover:underline text-center w-full ${
                    !photoPreview && "opacity-50 cursor-not-allowed"
                  }`}
                  disabled={!photoPreview}
                >
                  Hapus
                </button>
              </div>
            </div>

            {/* Garis Pembatas Vertikal */}
            <div className="h-24 w-px bg-gray-200 hidden md:block" />

            <div className="text-[13px] text-gray-500 space-y-1 hidden md:block">
              <p className="font-semibold text-gray-700 mb-1">Profil Pelamar</p>
              <p>1. Min. 400 × 400px</p>
              <p>2. Max. 2MB</p>
              <p>3. Format JPG / PNG</p>
            </div>
          </div>

          {/* INPUT FIELDS */}
          <div className="space-y-6">
            <div className="w-full">
              <label className="text-[13px] font-medium text-gray-700">Headline</label>
              <div className="h-11 bg-[#F2F4F8] rounded-sm px-4 mt-1.5 flex items-center">
                <input
                  placeholder="Headline profesional Anda"
                  value={value.headline || ""}
                  onChange={(e) => updateField("headline", e.target.value)}
                  className="w-full bg-transparent text-sm outline-none text-gray-800"
                />
              </div>
            </div>

            <div className="w-full">
              <label className="text-[13px] font-medium text-gray-700">Tentang Saya</label>
              <textarea
                rows={4}
                placeholder="Tuliskan profil singkat Anda"
                value={value.about_me || ""}
                onChange={(e) => updateField("about_me", e.target.value)}
                className="mt-1.5 w-full bg-[#F2F4F8] px-4 py-3 rounded-sm text-sm resize-none outline-none text-gray-800"
              />
            </div>

            {/* Grid 2 Kolom untuk Domisili & WA */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="w-full">
                <label className="text-[13px] font-medium text-gray-700">Domisili</label>
                <div className="h-11 bg-[#F2F4F8] rounded-sm px-4 mt-1.5 flex items-center">
                  <input
                    placeholder="Kota domisili saat ini"
                    value={value.location || ""}
                    onChange={(e) => updateField("location", e.target.value)}
                    className="w-full bg-transparent text-sm outline-none text-gray-800"
                  />
                </div>
              </div>

              <div className="w-full">
                <label className="text-[13px] font-medium text-gray-700">Nomor Telepon (WhatsApp)</label>
                <div className="h-11 bg-[#F2F4F8] rounded-sm px-4 mt-1.5 flex items-center">
                  <span className="text-sm text-gray-500 mr-2 font-medium">+62</span>
                  <input
                    placeholder="8123456789"
                    value={value.whatsapp || ""}
                    onChange={(e) => updateField("whatsapp", e.target.value.replace(/[^0-9]/g, ""))}
                    className="w-full bg-transparent text-sm outline-none text-gray-800"
                  />
                </div>
              </div>
            </div>

            {/* Grid 2 Kolom untuk Gender & Usia */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="w-full">
                <label className="text-[13px] font-medium text-gray-700">Jenis Kelamin</label>
                <div className="h-11 bg-[#F2F4F8] rounded-sm px-4 mt-1.5 flex items-center">
                  <select 
                    className="w-full bg-transparent text-sm outline-none text-gray-800 cursor-pointer"
                    value={value.gender || ""}
                    onChange={(e) => updateField("gender", e.target.value)}
                  >
                    <option value="" disabled>Pilih Jenis Kelamin</option>
                    <option value="male">Laki-laki</option>
                    <option value="female">Perempuan</option>
                  </select>
                </div>
              </div>

              <div className="w-full">
                <label className="text-[13px] font-medium text-gray-700">Usia</label>
                <div className="h-11 bg-[#F2F4F8] rounded-sm px-4 mt-1.5 flex items-center">
                  <input
                    type="number"
                    placeholder="Usia / Umur"
                    value={value.age || ""}
                    onChange={(e) => updateField("age", e.target.value)}
                    className="w-full bg-transparent text-sm outline-none text-gray-800"
                  />
                </div>
              </div>
            </div>

            <div className="w-full pb-2">
              <label className="text-[13px] font-medium text-gray-700">Alamat Lengkap</label>
              <textarea
                rows={3}
                placeholder="Detail jalan, nomor gedung, dan RT/RW"
                value={value.address || ""}
                onChange={(e) => updateField("address", e.target.value)}
                className="mt-1.5 w-full bg-[#F2F4F8] px-4 py-3 rounded-sm text-sm resize-none outline-none text-gray-800"
              />
            </div>
          </div>
        </div>
      </div>

      {/* ================= ACTIONS ================= */}
      {mode === "edit" && (
        <div className="flex justify-end bg-white rounded-xl shadow-sm px-8 py-5 gap-3 border border-gray-100">
          <button
            type="button"
            onClick={onCancel}
            className="border border-gray-300 text-gray-600 px-8 py-2.5 rounded-md text-sm font-semibold hover:bg-gray-50 transition-colors"
          >
            Batal
          </button>
          <button
            type="submit"
            className="bg-[#409144] text-white px-8 py-2.5 rounded-md text-sm font-semibold hover:bg-[#367a39] transition-all"
          >
            Simpan Perubahan
          </button>
        </div>
      )}
    </div>
  );
}


