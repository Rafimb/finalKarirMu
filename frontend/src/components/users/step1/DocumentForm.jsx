// import { useState, useEffect } from "react";
// import axios from "axios";

// export default function DocumentForm({ initialData, onSuccess, onChange }) {
//   const [resumeFile, setResumeFile] = useState(null);
//   const [resumeUrl, setResumeUrl] = useState("");
//   const [portofolioLink, setPortofolioLink] = useState("");
//   const [loading, setLoading] = useState(false);

//   // ======================
//   // Prefill (Edit)
//   // ======================
//   useEffect(() => {
//     if (initialData) {
//       setResumeUrl(initialData.resume_cv || "");
//       setPortofolioLink(initialData.portofolio_link || "");
//     }
//   }, [initialData]);

//   // ======================
//   // Handlers
//   // ======================
//   const handleResumeChange = (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     setResumeFile(file);
//     setResumeUrl(file.name);

//     onChange?.({
//     resumeFile: file,
//     resumeUrl: file.name,
//   });
//   };

//   const handlePortofolioChange = (e) => {
//   setPortofolioLink(e.target.value);

//   onChange?.({
//     portofolioLink: e.target.value,
//   });
// };


//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     try {
//       const formData = new FormData();

//       // CV optional
//       if (resumeFile) {
//         formData.append("resume_cv", resumeFile);
//       }

//       // Portofolio optional
//       formData.append("portofolio_link", portofolioLink || "");

//       await axios.post(
//         "http://localhost:5000/api/user/document",
//         formData,
//         {
//           headers: {
//             Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
//           },
//         }
//       );

//       alert("Dokumen berhasil disimpan");
//       onSuccess?.();
//     } catch (error) {
//       alert(error.response?.data?.message || "Gagal menyimpan dokumen");
//           console.log("STATUS:", error.response.status);
//           console.log("DATA:", error.response.data);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="bg-white rounded-xl shadow p-6 max-w-xl">
//       <h2 className="text-lg font-semibold mb-4">Dokumen Pendukung</h2>

//       <form onSubmit={handleSubmit} className="space-y-4">
//         {/* Resume CV */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Resume / CV
//           </label>

//           {resumeUrl && !resumeFile && (
//             <a
//               href={resumeUrl}
//               target="_blank"
//               rel="noreferrer"
//               className="text-blue-600 text-sm underline block mb-2"
//             >
//               Lihat CV saat ini
//             </a>
//           )}

//           <input
//             type="file"
//             accept=".pdf,.doc,.docx"
//             onChange={handleResumeChange}
//             className="w-full border rounded-lg px-3 py-2"
//           />

//           <p className="text-xs text-gray-500 mt-1">
//             Upload CV hanya jika ingin memperbarui
//           </p>
//         </div>

//         {/* Portofolio */}
//         <div>
//           <label className="block text-sm font-medium mb-1">
//             Link Portofolio
//           </label>
//           <input
//             type="url"
//             value={portofolioLink}
//             onChange={(e) => setPortofolioLink(e.target.value)}
//             placeholder="https://github.com/username"
//             className="w-full border rounded-lg px-3 py-2"
//           />
//         </div>

//         {/* Submit */}
//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
//         >
//           {loading ? "Menyimpan..." : "Simpan Dokumen"}
//         </button>
//       </form>
//     </div>
//   );
// }



import { useState, useEffect } from "react";
/* IMPORT ICONSAX */
import { FolderOpen, Link1, DocumentText, TickCircle } from "iconsax-react";

export default function DocumentForm({ initialData, onChange }) {
  const [resumeFile, setResumeFile] = useState(null);
  const [resumeUrl, setResumeUrl] = useState("");
  const [portofolioLink, setPortofolioLink] = useState("");

  useEffect(() => {
    if (initialData) {
      setResumeUrl(initialData.resume_cv || "");
      setPortofolioLink(initialData.portofolio_link || "");

      onChange?.({
        resume_cv: null,
        portofolio_link: initialData.portofolio_link || "",
      });
    }
  }, [initialData]);

  const handleResumeChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setResumeFile(file);
    setResumeUrl(file.name);

    onChange?.({
      resume_cv: file,
      portofolio_link: portofolioLink,
    });
  };

  const handlePortofolioChange = (e) => {
    const value = e.target.value;
    setPortofolioLink(value);

    onChange?.({
      resume_cv: resumeFile,
      portofolio_link: value,
    });
  };

  return (
    <div className="w-full">
      {/* HEADER SECTION (Gradient) */}
      <div
        className="px-6 py-4 rounded-t-2xl font-bold text-white shadow-sm flex items-center gap-2"
        style={{
          background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
        }}
      >
        <DocumentText size="20" variant="Bold" />
        CV & Portofolio
      </div>

      <div className="bg-white rounded-b-2xl shadow-sm px-8 py-10 space-y-8 border-x border-b border-gray-100">
        
        {/* ================= UNGGAH DOKUMEN (CV) ================= */}
        <div className="space-y-2">
          <label className="text-[13px] font-bold text-gray-700">
            Unggah Dokumen (CV, Portofolio)
          </label>

          <div className="flex items-center bg-[#F2F4F8] rounded-sm overflow-hidden border border-transparent focus-within:border-gray-200 transition-all">
            {/* Tombol Pilih File - flex-none agar tidak gepeng */}
            <label className="px-6 py-3 text-sm bg-gray-200 hover:bg-gray-300 cursor-pointer text-blue-700 font-bold transition-all flex-none">
              Pilih File
              <input
                type="file"
                hidden
                accept=".pdf,.doc,.docx"
                onChange={handleResumeChange}
              />
            </label>

            {/* Area Nama File */}
            <div className="flex items-center gap-3 px-4 py-2 text-sm flex-1 truncate">
              {resumeUrl ? (
                <>
                  <TickCircle size="18" color="#22c55e" variant="Bold" className="flex-none" />
                  <span className="text-green-600 font-bold truncate">
                    {resumeUrl}
                  </span>
                </>
              ) : (
                <>
                  <FolderOpen size="18" color="#94a3b8" className="flex-none" />
                  <span className="text-gray-400">
                    Belum ada file dipilih!
                  </span>
                </>
              )}
            </div>
          </div>
          <p className="text-[11px] text-gray-400 italic">*Format: PDF, DOC, DOCX (Maks 2MB)</p>
        </div>

        {/* ================= LINK PORTOFOLIO ================= */}
        <div className="space-y-2">
          <label className="text-[13px] font-bold text-gray-700">
            Link Portofolio
          </label>
          <div className="h-12 bg-[#F2F4F8] rounded-sm px-4 flex items-center justify-between border border-transparent focus-within:border-gray-200 transition-all">
            <input
              type="url"
              value={portofolioLink}
              onChange={handlePortofolioChange}
              placeholder="https://portfolio.com atau https://github.com/username"
              className="w-full bg-transparent text-sm outline-none text-gray-800"
            />
            <Link1 size="20" color="#94a3b8" className="flex-none ml-2" />
          </div>
        </div>

      </div>
    </div>
  );
}