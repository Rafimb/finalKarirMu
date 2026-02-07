import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import AdminAumLayout from "../../components/layout/AdminAumLayout";
import EditProfileAum from "./EditProfileAum";

// ICONS
import checkIcon from "../../assets/icons/ProfilAum/check.svg";
import userIcon from "../../assets/icons/ProfilAum/user.svg";
import docTextIcon from "../../assets/icons/ProfilAum/document-text.svg";
import closeIcon from "../../assets/icons/iconClose.svg";

const DetailProfilAum = () => {
  const navigate = useNavigate();

  const [company, setCompany] = useState(null);
  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(false);
  const [alertVisible, setAlertVisible] = useState(true);

  // ===== EDIT STATE =====
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchCompanyProfile();
  }, []);

  const fetchCompanyProfile = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        "http://localhost:5000/api/admin-aum/company/profile",
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("accessToken")}`,
          },
        }
      );

      setCompany(res.data.company);
      setDocuments(res.data.documents || []);
    } catch (err) {
      console.error("Gagal fetch company:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p className="text-center py-6 text-gray-500">Loading...</p>;
  if (!company) return null;

  return (
    <AdminAumLayout>
      <div className="w-full flex justify-center px-4 py-6">
        <div className="w-full max-w-1124px flex flex-col gap-6">
          
          {/* HEADER */}
          <div className="bg-white px-4 py-3 rounded-md shadow-sm text-sm font-semibold border border-gray-200 text-gray-700">
            Profil & Legalitas AUM
          </div>

          {/* ALERT */}
          {alertVisible && (
            <div className="relative bg-green-50 border-l-4 border-green-500 rounded-md p-4 flex justify-between items-start">
              <div className="flex gap-3">
                <img src={checkIcon} className="w-5 h-5 mt-1" alt="check" />
                <div>
                  <p className="font-bold text-green-800 text-sm">Profil Anda Sudah Lengkap</p>
                  <p className="text-sm text-green-700 font-normal">
                    Anda dapat menggunakan seluruh fitur rekrutmen kami.
                  </p>
                </div>
              </div>
              <img
                src={closeIcon}
                className="w-3.5 h-3.5 cursor-pointer opacity-50 hover:opacity-100 mt-1 filter grayscale"
                alt="close"
                onClick={() => setAlertVisible(false)}
              />
            </div>
          )}

          {/* PROFIL HEADER (GRADASI) */}
          <div
            className="flex rounded-t-2xl overflow-hidden shadow-sm"
            style={{ background: "linear-gradient(90deg, #004F8F, #009B49)" }}
          >
            <div className="flex items-center p-6 flex-[0.65] text-white gap-5">
              <div className="w-20 h-20 rounded-full bg-white/20 flex items-center justify-center border border-white/30 overflow-hidden shadow-inner">
                {company.logo_url ? (
                  <img src={company.logo_url} className="w-full h-full object-cover" alt="logo" />
                ) : (
                  <img src={userIcon} className="w-10 h-10 opacity-80" alt="user" />
                )}
              </div>

              <div className="w-px h-16 bg-white/30"></div>

              <div className="min-w-0">
                <p className="font-bold text-xl truncate tracking-tight">{company.company_name}</p>
                <p className="text-sm opacity-90 line-clamp-2 mt-1 leading-relaxed font-normal">{company.address}</p>
              </div>
            </div>

            <div className="flex items-center justify-end p-6 flex-[0.35]">
              <div className="flex items-center gap-2 border border-white/50 bg-white/10 px-3 py-1.5 rounded text-white text-xs font-medium backdrop-blur-sm">
                <img src={checkIcon} className="w-4 h-4 filter brightness-0 invert" alt="verified" />
                Terverifikasi
              </div>
            </div>
          </div>

          {/* INFORMASI UMUM */}
          <SectionHeader title="Informasi Umum" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <Row label="Nama Perusahaan" value={company.company_name} />
              <Row label="No Telepon" value={company.company_phone} />
              <Row label="Provinsi" value={company.province} />
              <Row label="Bidang Industri" value={company.industry?.name || company.industry} />
            </Card>

            <Card>
              <Row label="Email Perusahaan" value={company.company_email} />
              <Row label="Website Resmi" value={company.company_url} />
              <Row label="Kota / Kabupaten" value={company.city} />
              <Row label="Jumlah Karyawan" value={company.employee_range} />
            </Card>
          </div>

          {/* DESKRIPSI AREA */}
          <div className="bg-white rounded-md border border-gray-200 shadow-sm text-sm overflow-hidden">
            <div className="p-5 border-b border-gray-100 hover:bg-gray-50/50 transition-colors">
              <p className="font-semibold text-gray-400 text-[11px] uppercase tracking-widest mb-2">Deskripsi Perusahaan</p>
              <p className="text-gray-600 leading-relaxed font-normal">
                {company.description || "-"}
              </p>
            </div>
            <div className="p-5 hover:bg-gray-50/50 transition-colors">
              <p className="font-semibold text-gray-400 text-[11px] uppercase tracking-widest mb-2">Alamat Lengkap</p>
              <p className="text-gray-600 font-normal">
                {company.address}, {company.city}, {company.province}
              </p>
            </div>
          </div>

          {/* DOKUMEN LEGALITAS DENGAN WARNA DINAMIS */}
          <SectionHeader title="Dokumen Legalitas" />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {documents.length > 0 ? (
              documents.map((doc, i) => {
                // Logika Penentuan Warna Status
                let statusStyles = "bg-gray-50 text-gray-600 border-gray-200"; 
                const statusLower = doc.status?.toLowerCase();

                if (statusLower === "pending" || statusLower === "menunggu") {
                  statusStyles = "bg-yellow-50 text-yellow-600 border-yellow-200";
                } else if (statusLower === "approved" || statusLower === "disetujui") {
                  statusStyles = "bg-green-50 text-green-600 border-green-200";
                } else if (statusLower === "rejected" || statusLower === "ditolak") {
                  statusStyles = "bg-red-50 text-red-600 border-red-200";
                }

                return (
                  <div key={i} className="bg-white rounded-md border border-gray-200 shadow-sm overflow-hidden flex flex-col">
                    <div className="p-4 flex justify-between items-center bg-gray-50/50 border-b border-gray-100">
                      <div className="flex items-center gap-2">
                        <img src={docTextIcon} className="w-5 h-5 opacity-60" alt="doc" />
                        <span className="font-medium text-gray-600">
                          {doc.document_name.replace(/_/g, " ")}
                        </span>
                      </div>
                      <span className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded border ${statusStyles}`}>
                        {doc.status}
                      </span>
                    </div>

                    <div className="p-4 flex justify-end">
                      <a
                        href={doc.document_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-5 py-1.5 rounded text-xs font-semibold bg-[#409144] text-white hover:bg-[#367a39] transition-all shadow-sm"
                      >
                        Lihat File
                      </a>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="text-center col-span-2 py-10 text-gray-400 bg-white rounded-md border border-dashed border-gray-200 text-sm">
                Belum ada dokumen legalitas.
              </p>
            )}
          </div>

          {/* EDIT BUTTON */}
          <div className="bg-white rounded-md p-4 flex justify-end shadow-sm border border-gray-200">
            <button
              onClick={() => setShowEditModal(true)}
              className="border border-gray-300 text-gray-600 px-6 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 hover:border-gray-400 transition-all shadow-sm"
            >
              Edit / Update Profil
            </button>
          </div>
        </div>
      </div>

      <EditProfileAum
        open={showEditModal}
        initialData={company}
        onClose={() => setShowEditModal(false)}
        onSuccess={() => {
          setShowEditModal(false);
          fetchCompanyProfile();
        }}
      />
    </AdminAumLayout>
  );
};

/* ================= HELPER COMPONENTS ================= */

const SectionHeader = ({ title }) => (
  <div
    className="px-5 py-2.5 rounded-t-lg font-semibold text-white text-sm shadow-sm"
    style={{ background: "linear-gradient(90deg, #004F8F, #009B49)" }}
  >
    {title}
  </div>
);

const Card = ({ children }) => (
  <div className="bg-white rounded-b-md shadow-sm divide-y divide-gray-100 text-[13.5px] border border-gray-200 overflow-hidden">
    {children}
  </div>
);

const Row = ({ label, value }) => (
  <div className="flex px-4 py-3 hover:bg-gray-50 transition-colors items-start w-full overflow-hidden">
    <div 
      className="text-gray-400 font-normal flex-none uppercase text-[11px] tracking-wider mt-0.5" 
      style={{ minWidth: '180px', maxWidth: '180px' }}
    >
      {label}
    </div>
    <div className="text-gray-700 break-all min-w-0 flex-1 font-normal">
      {value || "-"}
    </div>
  </div>
);

export default DetailProfilAum;