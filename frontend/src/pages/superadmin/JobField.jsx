import { useEffect, useState } from "react";
import axios from "axios";
import SuperAdminLayout from "../../components/layout/SuperAdminLayout"; 

// ... import lainnya
import Industries from "../superadmin/Industries"; // Jika masih dibutuhkan
import infoIcon from "../../assets/icons/ProfilAdminSuper/information.svg";

export default function JobFields() {
  const [jobFields, setJobFields] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Pagination & Popup State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [showPopup, setShowPopup] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);

  const token = localStorage.getItem("accessToken");

  // ======================
  // GET job fields
  // ======================
  const fetchJobFields = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/job-field");
      setJobFields(res.data.data);
    } catch (err) {
      setError("Gagal mengambil job fields");
    }
  };

  useEffect(() => {
    fetchJobFields();
  }, []);

  // ======================
  // CREATE job field
  // ======================
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Nama job field wajib diisi");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "http://localhost:5000/api/job-field",
        { name },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setName("");
      fetchJobFields();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menambahkan job field");
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // DELETE job field (Logic)
  // ======================
  const openPopup = (id) => {
    setIdToDelete(id);
    setShowPopup(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/job-field/${idToDelete}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      fetchJobFields();
    } catch (err) {
      alert("Gagal menghapus job field");
    } finally {
      setShowPopup(false);
      setIdToDelete(null);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(jobFields.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = jobFields.slice(startIndex, endIndex);

  const gradientBg = {
    background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
  };

  return (
    <SuperAdminLayout>
      <div className="space-y-6">
        
        {/* Error Message */}
        {error && (
          <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
            {error}
          </div>
        )}

        {/* ================= GRID TOP (TAMBAH & UPDATE TERBARU) ================= */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          
          {/* TAMBAH BIDANG */}
          <div className="space-y-4">
            <div className="px-6 py-4 font-semibold text-white rounded-t-xl" style={gradientBg}>
              Tambah Bidang
            </div>

            <div className="bg-white rounded-b-xl shadow-lg p-6 space-y-4 h-[calc(100%-4rem)]">
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Masukan Nama Bidang Baru"
                className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
                onKeyPress={(e) => e.key === 'Enter' && handleSubmit()}
              />

              <button
                onClick={handleSubmit}
                disabled={loading}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 rounded-lg flex items-center justify-center gap-2 transition-colors disabled:opacity-50"
              >
                <span className="text-xl">+</span> {loading ? "Menyimpan..." : "Tambah"}
              </button>
            </div>
          </div>

          {/* UPDATE BIDANG TERBARU (Limit 3) */}
          <div className="space-y-4">
            <div className="px-6 py-4 font-semibold text-white rounded-t-xl" style={gradientBg}>
              Update Bidang Terbaru
            </div>

            <div className="bg-white rounded-b-xl shadow-lg overflow-hidden h-[calc(100%-4rem)]">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="text-white text-sm" style={gradientBg}>
                    <tr>
                      <th className="px-6 py-3 text-left font-medium">No</th>
                      <th className="px-6 py-3 text-left font-medium">Bidang</th>
                      <th className="px-6 py-3 text-left font-medium">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {jobFields.slice(0, 3).map((item, index) => (
                      <tr key={item._id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-700">{index + 1}.</td>
                        <td className="px-6 py-4 text-sm text-gray-700">{item.name}</td>
                        <td className="px-6 py-4">
                          <button onClick={() => openPopup(item._id)} className="text-red-600 hover:text-red-700">
                            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                            </svg>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* ================= DAFTAR LIST BIDANG (With Pagination) ================= */}
        <div className="space-y-4">
          <div className="px-6 py-4 font-semibold text-white rounded-t-xl" style={gradientBg}>
            Daftar List Bidang
          </div>

          <div className="bg-white rounded-b-xl shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="text-white text-sm" style={gradientBg}>
                  <tr>
                    <th className="px-6 py-3 text-left font-medium">No</th>
                    <th className="px-6 py-3 text-left font-medium">Bidang</th>
                    <th className="px-6 py-3 text-left font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentData.map((item, index) => (
                    <tr key={item._id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 text-sm text-gray-700">{startIndex + index + 1}.</td>
                      <td className="px-6 py-4 text-sm text-gray-700">{item.name}</td>
                      <td className="px-6 py-4">
                        <button onClick={() => openPopup(item._id)} className="text-red-600 hover:text-red-700">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
                          </svg>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* PAGINATION */}
          <div className="bg-white rounded-lg shadow-sm px-6 py-4 flex justify-between items-center text-sm text-gray-600">
            <span>
              Menampilkan <b>{jobFields.length > 0 ? startIndex + 1 : 0}–{Math.min(endIndex, jobFields.length)}</b> dari <b>{jobFields.length}</b> Bidang
            </span>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setCurrentPage(currentPage - 1)}
                disabled={currentPage === 1}
                className={`${currentPage === 1 ? "text-gray-400 cursor-not-allowed" : "hover:underline"}`}
              >
                &lt; Prev
              </button>

              {[...Array(totalPages)].map((_, i) => {
                const page = i + 1;
                if (page === 1 || page === totalPages || (page >= currentPage - 1 && page <= currentPage + 1)) {
                  return (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`w-7 h-7 flex items-center justify-center rounded ${currentPage === page ? "border border-[#409144] text-[#409144] font-semibold" : "hover:underline"}`}
                    >
                      {page}
                    </button>
                  );
                } else if (page === currentPage - 2 || page === currentPage + 2) {
                  return <span key={page} className="text-gray-400">...</span>;
                }
                return null;
              })}

              <button 
                onClick={() => setCurrentPage(currentPage + 1)}
                disabled={currentPage === totalPages || totalPages === 0}
                className={`${currentPage === totalPages || totalPages === 0 ? "text-gray-400 cursor-not-allowed" : "hover:underline"}`}
              >
                Next &gt;
              </button>
            </div>
          </div>
        </div>
        
        {/* Industries Component */}
        <Industries />
      </div>

      {/* ================= POPUP KONFIRMASI HAPUS ================= */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-lg border border-gray-200">
            <div className="p-6 text-center">
              <img src={infoIcon} alt="warning" className="w-12 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-gray-800">Hapus Data Bidang?</h2>
            </div>
            <div className="h-px bg-gray-200 mx-6" />
            <div className="p-6 text-sm text-gray-700 text-center">
              <p>Apakah anda yakin ingin menghapus bidang tersebut?</p>
            </div>
            <div className="h-px bg-gray-200 mx-6" />
            <div className="flex justify-end gap-3 p-4">
              <button onClick={() => setShowPopup(false)} className="px-5 py-2 rounded-lg border border-gray-300 text-sm text-gray-700 hover:bg-gray-50">
                Batal
              </button>
              <button onClick={confirmDelete} className="px-5 py-2 rounded-lg bg-red-600 hover:bg-red-700 text-white text-sm">
                Hapus
              </button>
            </div>
          </div>
        </div>
      )}
    </SuperAdminLayout>
  );
}