import { useEffect, useState } from "react";
import axios from "axios";
import infoIcon from "../../assets/icons/ProfilAdminSuper/information.svg";

export default function Industries() {
  const [industries, setIndustries] = useState([]);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Pagination & Popup State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;
  const [showPopup, setShowPopup] = useState(false);
  const [idToDelete, setIdToDelete] = useState(null);

  const token = localStorage.getItem("accessToken");

  const gradientBg = {
    background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
  };

  // ======================
  // GET industries
  // ======================
  const fetchIndustries = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/industries");
      setIndustries(res.data.data);
    } catch (err) {
      setError("Gagal mengambil data industri");
    }
  };

  useEffect(() => {
    fetchIndustries();
  }, []);

  // ======================
  // CREATE industry
  // ======================
  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Nama industri wajib diisi");
      return;
    }

    try {
      setLoading(true);
      await axios.post(
        "http://localhost:5000/api/industries",
        { name },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setName("");
      fetchIndustries();
    } catch (err) {
      setError(err.response?.data?.message || "Gagal menambahkan industri");
    } finally {
      setLoading(false);
    }
  };

  // ======================
  // DELETE Logic
  // ======================
  const openPopup = (id) => {
    setIdToDelete(id);
    setShowPopup(true);
  };

  const confirmDelete = async () => {
    try {
      await axios.delete(`http://localhost:5000/api/industries/${idToDelete}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchIndustries();
    } catch (err) {
      alert("Gagal menghapus industri");
    } finally {
      setShowPopup(false);
      setIdToDelete(null);
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(industries.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentData = industries.slice(startIndex, endIndex);

  return (
    <div className="space-y-6 mt-10">
      {/* Error Message */}
      {error && (
        <div className="bg-red-100 text-red-700 p-3 rounded-lg text-sm">
          {error}
        </div>
      )}

      {/* ================= GRID TOP ================= */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* TAMBAH INDUSTRI */}
        <div className="space-y-4">
          <div className="px-6 py-4 font-semibold text-white rounded-t-xl" style={gradientBg}>
            Tambah Industri
          </div>
          <div className="bg-white rounded-b-xl shadow-lg p-6 space-y-4 h-[calc(100%-4rem)]">
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Masukkan Nama Industri Baru"
              className="w-full border border-gray-300 rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              onKeyPress={(e) => e.key === "Enter" && handleSubmit()}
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

        {/* UPDATE INDUSTRI TERBARU */}
        <div className="space-y-4">
          <div className="px-6 py-4 font-semibold text-white rounded-t-xl" style={gradientBg}>
            Update Industri Terbaru
          </div>
          <div className="bg-white rounded-b-xl shadow-lg overflow-hidden h-[calc(100%-4rem)]">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="text-white text-sm" style={gradientBg}>
                  <tr>
                    <th className="px-6 py-3 text-left font-medium">No</th>
                    <th className="px-6 py-3 text-left font-medium">Industri</th>
                    <th className="px-6 py-3 text-left font-medium">Aksi</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {industries.slice(0, 3).map((item, index) => (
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

      {/* ================= DAFTAR LIST INDUSTRI ================= */}
      <div className="space-y-4">
        <div className="px-6 py-4 font-semibold text-white rounded-t-xl" style={gradientBg}>
          Daftar List Industri
        </div>
        <div className="bg-white rounded-b-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="text-white text-sm" style={gradientBg}>
                <tr>
                  <th className="px-6 py-3 text-left font-medium">No</th>
                  <th className="px-6 py-3 text-left font-medium">Industri</th>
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
            Menampilkan <b>{industries.length > 0 ? startIndex + 1 : 0}–{Math.min(endIndex, industries.length)}</b> dari <b>{industries.length}</b> Industri
          </span>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setCurrentPage(currentPage - 1)}
              disabled={currentPage === 1}
              className={`${currentPage === 1 ? "text-gray-400 cursor-not-allowed" : "hover:underline"}`}
            >
              &lt; Prev
            </button>
            {[...Array(totalPages)].map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentPage(i + 1)}
                className={`w-7 h-7 flex items-center justify-center rounded ${currentPage === i + 1 ? "border border-[#409144] text-[#409144] font-semibold" : "hover:underline"}`}
              >
                {i + 1}
              </button>
            ))}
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

      {/* POPUP KONFIRMASI */}
      {showPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white rounded-xl w-full max-w-lg shadow-lg border border-gray-200">
            <div className="p-6 text-center">
              <img src={infoIcon} alt="warning" className="w-12 mx-auto mb-3" />
              <h2 className="text-lg font-bold text-gray-800">Hapus Data Industri?</h2>
            </div>
            <div className="h-px bg-gray-200 mx-6" />
            <div className="p-6 text-sm text-gray-700 text-center">
              <p>Apakah anda yakin ingin menghapus industri tersebut?</p>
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
    </div>
  );
}