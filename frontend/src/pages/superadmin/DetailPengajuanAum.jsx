import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import AdminSuperLayout from "../../components/layout/SuperAdminLayout";

// ICON & ASSETS
import documentIcon from "../../assets/icons/ProfilAdminSuper/document-text-black.svg";
import userIcon from "../../assets/icons/users.svg";

const DetailPengajuanAum = () => {
  const { companyId } = useParams();
  const token = localStorage.getItem("adminAccessToken");
  const navigate = useNavigate();

  // Logic States
  const [company, setCompany] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);

  // UI States
  const [openModal, setOpenModal] = useState(null); // null | reject | approve

  const fetchDetail = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/admin/admin-aum/${companyId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      setCompany(res.data.company);
      setDocuments(res.data.documents || []);
    } catch (err) {
      console.error(err);
      alert("Gagal mengambil detail AUM");
    } finally {
      setLoading(false);
    }
  };

  const verifyDocument = async (documentId, status) => {
    if (
      !window.confirm(
        `Yakin ingin ${status === "approved" ? "menyetujui" : "menolak"} dokumen ini?`
      )
    )
      return;

    try {
      await axios.patch(
        `http://localhost:5000/api/admin/admin-aum/document/${documentId}`,
        { status },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      fetchDetail();
    } catch (err) {
      alert(err.response?.data?.message || "Gagal memverifikasi dokumen");
    }
  };

  const handleFinalDecision = async (finalStatus) => {
    const hasPendingDoc = documents.some((d) => d.status === "pending");
    const hasRejectedDoc = documents.some((d) => d.status === "rejected");

    if (finalStatus === "approved" && hasPendingDoc) {
      return alert("Masih ada dokumen yang belum diverifikasi");
    }

    if (finalStatus === "approved" && hasRejectedDoc && !notes.trim()) {
      return alert("Wajib isi catatan jika ada dokumen ditolak");
    }

    try {
      setSubmitting(true);
      await axios.patch(
        `http://localhost:5000/api/admin/admin-aum/${companyId}/verify`,
        {
          status: finalStatus,
          notes: notes,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Pengajuan berhasil diproses");
      setOpenModal(null);
      navigate("/admin/pengajuan-aum");
    } catch (err) {
      alert(err.response?.data?.message || "Gagal memproses pengajuan");
    } finally {
      setSubmitting(false);
    }
  };

  useEffect(() => {
    fetchDetail();
  }, []);

  if (loading) return <div className="p-10 text-center text-gray-500">Loading...</div>;
  if (!company) return <div className="p-10 text-center">Data tidak ditemukan</div>;

  return (
    <AdminSuperLayout>
      <div className="space-y-6">
        {/* ================= HEADER PROFIL ================= */}
        <div className="bg-white rounded-t-xl shadow overflow-hidden">
          <div
            className="flex rounded-t-xl overflow-hidden"
            style={{
              background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
            }}
          >
            <div className="flex items-center p-6 flex-[0.6] text-white gap-6">
              <div className="w-20 h-20 rounded-full bg-gray-400 flex items-center justify-center overflow-hidden border-2 border-white">
                {company.logo_url ? (
                  <img
                    src={company.logo_url}
                    className="w-full h-full object-cover rounded-full"
                    alt="profile"
                  />
                ) : (
                  <img src={userIcon} className="w-10 h-10" alt="user" />
                )}
              </div>

              <div className="w-px bg-white h-20 opacity-50" />

              <div>
                <p className="font-bold text-lg uppercase">{company.company_name}</p>
                <p className="text-sm opacity-90">{company.address}</p>
              </div>
            </div>
          </div>
        </div>

        {/* ================= INFORMASI UMUM ================= */}
        <SectionTitle title="Informasi Umum" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white rounded-b-xl shadow p-6 space-y-3 text-sm">
            <Info label="Nama Perusahaan" value={company.company_name} />
            <Info label="No Telepon" value={company.company_phone} />
            <Info label="Provinsi" value={company.province} />
            <Info label="Bidang Industri" value={company.industry} />
          </div>

          <div className="bg-white rounded-b-xl shadow p-6 space-y-3 text-sm">
            <Info label="Email Perusahaan" value={company.company_email} />
            <Info label="Website Resmi" value={company.company_url} />
            <Info label="Kota / Kabupaten" value={company.city} />
            <Info label="Jumlah Karyawan" value={company.employee_range} />
          </div>
        </div>

        <div className="bg-white rounded-b-xl shadow p-6 space-y-4 text-sm">
          <Info label="Deskripsi" value={company.description || "-"} />
          <Info label="Alamat Lengkap" value={company.address} />
        </div>

        {/* ================= DOKUMEN LEGALITAS ================= */}
        <SectionTitle title="Dokumen Legalitas" />

        <div className="space-y-4">
          {documents.length === 0 ? (
            <div className="bg-white p-6 rounded-xl text-center text-gray-500">
              Tidak ada dokumen terlampir
            </div>
          ) : (
            documents.map((doc) => (
              <DokumenCard
                key={doc._id}
                title={doc.document_name}
                status={doc.status}
                fileUrl={doc.document_url}
                onAction={(action) => verifyDocument(doc._id, action)}
              />
            ))
          )}
        </div>

        {/* ================= AREA KEPUTUSAN ================= */}
        <SectionTitle title="Area Keputusan" />

        <div className="bg-white rounded-b-xl shadow p-6">
          <textarea
            rows={4}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Tuliskan Catatan untuk Admin AUM"
            className="w-full border rounded-lg px-4 py-3 text-sm focus:outline-none focus:ring-1 focus:ring-[#409144]"
          />
        </div>

        {/* ================= AKSI ================= */}
        <SectionTitle title="Aksi" />

        <div className="bg-white rounded-b-xl shadow p-4 flex justify-end gap-3">
          <button
            onClick={() => setOpenModal("reject")}
            className="px-6 py-2 rounded-lg bg-red-600 text-white text-sm font-medium"
          >
            Tolak
          </button>
          <button
            onClick={() => setOpenModal("approve")}
            className="px-6 py-2 rounded-lg bg-green-600 text-white text-sm font-medium"
          >
            Setujui & Aktifkan
          </button>
        </div>

        {/* ================= MODAL ================= */}
        {openModal && (
          <KonfirmasiModal
            type={openModal}
            company={company}
            notes={notes}
            setNotes={setNotes}
            onClose={() => setOpenModal(null)}
            onConfirm={() =>
              handleFinalDecision(openModal === "approve" ? "approved" : "rejected")
            }
            submitting={submitting}
          />
        )}
      </div>
    </AdminSuperLayout>
  );
};

/* ================= KOMPONEN BANTUAN ================= */

const SectionTitle = ({ title }) => (
  <div
    className="px-4 py-3 rounded-t-lg font-medium text-white"
    style={{
      background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
    }}
  >
    {title}
  </div>
);

const Info = ({ label, value }) => (
  <div className="flex gap-2">
    <span className="w-44 text-gray-600">{label}</span>
    <span className="font-medium text-gray-800">: {value}</span>
  </div>
);

const DokumenCard = ({ title, status, fileUrl, onAction }) => {
  const isApproved = status === "approved";
  const isRejected = status === "rejected";

  if (status && status !== "pending") {
    return (
      <div
        className={`rounded-xl shadow p-5 border-2 border-dashed
          ${isApproved && "bg-[#25A249]/15 border-[#25A249]"}
          ${isRejected && "bg-[#DA1E28]/15 border-[#DA1E28]"}
        `}
      >
        <div className="flex items-center justify-between text-sm">
          <span className="font-medium text-gray-800 uppercase">{title.replace(/_/g, ' ')}</span>
          <span
            className={`font-medium ${
              isApproved ? "text-[#25A249]" : "text-[#DA1E28]"
            }`}
          >
            {isApproved ? "✓ Di Setujui" : "✕ Di Tolak"}
          </span>
        </div>

        <a 
          href={fileUrl} 
          target="_blank" 
          rel="noreferrer"
          className="mt-3 flex items-center gap-2 text-sm font-medium text-[#409144] cursor-pointer hover:underline"
        >
          <img src={documentIcon} className="w-5 h-5" alt="dokumen" />
          Lihat File
        </a>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-xl shadow p-5 space-y-4">
      <div className="flex items-center gap-3 text-sm font-medium text-gray-800">
        <span className="uppercase">{title.replace(/_/g, ' ')}</span>
      </div>

      <div className="flex items-center justify-between">
        <a 
          href={fileUrl} 
          target="_blank" 
          rel="noreferrer"
          className="flex items-center gap-2 text-sm font-medium text-[#409144] hover:underline"
        >
          <img src={documentIcon} className="w-6 h-6" alt="dokumen" />
          Lihat File
        </a>

        <div className="flex gap-2">
          <button
            onClick={() => onAction("approved")}
            className="px-4 py-1.5 rounded-lg bg-green-600 text-white text-sm"
          >
            Setujui
          </button>
          <button
            onClick={() => onAction("rejected")}
            className="px-4 py-1.5 rounded-lg bg-red-600 text-white text-sm"
          >
            Tolak
          </button>
        </div>
      </div>
    </div>
  );
};

/* ================= MODAL KONFIRMASI ================= */

const KonfirmasiModal = ({ type, company, onClose, onConfirm, notes, setNotes, submitting }) => {
  const isReject = type === "reject";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">
      <div className="bg-white rounded-xl w-full max-w-lg shadow-lg border border-gray-200">
        {/* HEADER */}
        <div className="p-6 text-center">
          <h2 className="text-lg font-bold text-gray-800">
            Validasi Dokumen Instansi:
          </h2>
          <p className="text-sm font-medium text-gray-600">
            {company.company_name}
          </p>
        </div>

        <div className="h-px bg-gray-200 mx-6" />

        {/* BODY */}
        <div className="p-6 space-y-4 text-sm text-gray-700">
          <p className="text-center">
            Apakah Anda yakin ingin{" "}
            <b>{isReject ? "Menolak" : "Menyetujui"} & Mengaktifkan</b>{" "}
            Admin AUM tersebut?
          </p>

          <div className="border border-gray-200 rounded-lg p-4 space-y-2 bg-gray-50">
            <div className="flex">
              <span className="w-32 text-gray-500">Nama Instansi</span>
              <span>: {company.company_name}</span>
            </div>
            <div className="flex">
              <span className="w-32 text-gray-500">Kota</span>
              <span>: {company.city}</span>
            </div>
          </div>

          {isReject && (
            <textarea
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Tuliskan Catatan untuk Admin AUM"
              className="w-full border border-gray-300 rounded-lg px-3 py-2
                         focus:outline-none focus:ring-1 focus:ring-red-500"
            />
          )}
        </div>

        <div className="h-px bg-gray-200 mx-6" />

        {/* FOOTER */}
        <div className="flex justify-end gap-3 p-4">
          <button
            onClick={onClose}
            disabled={submitting}
            className="px-5 py-2 rounded-lg border border-gray-300
                       text-sm text-gray-700 hover:bg-gray-50"
          >
            Periksa Kembali
          </button>

          <button
            onClick={onConfirm}
            disabled={submitting}
            className={`px-5 py-2 rounded-lg text-white text-sm font-medium ${
              isReject 
              ? "bg-red-600 hover:bg-red-700" 
              : "bg-green-600 hover:bg-green-700"
            } disabled:opacity-50`}
          >
            {submitting ? "Memproses..." : isReject ? "Tolak dan Simpan" : "Setujui & Aktifkan"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailPengajuanAum;