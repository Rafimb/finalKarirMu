import React from "react";
import checkIcon from "../../assets/icons/ProfilAum/check.svg";

/* ================= Sub-Component: Item Dokumen ================= */
const DocumentItem = ({ title, fileName, onUpload, isUploaded }) => (
  <div className="flex flex-col gap-2 mb-4">
    <label className="text-sm text-gray-800">{title}</label>

    <div className="flex items-center border border-gray-300 overflow-hidden bg-gray-50 rounded">
      {/* BUTTON PILIH FILE */}
      <label className="px-4 py-2 text-sm bg-gray-200 hover:bg-gray-300 cursor-pointer text-blue-600 font-medium whitespace-nowrap transition-colors border-r border-gray-300">
        {isUploaded ? "Ganti File" : "Pilih File"}
        <input
          type="file"
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={onUpload}
        />
      </label>

      {/* PLACEHOLDER / STATUS */}
      <div className="flex items-center gap-2 px-4 py-2 text-sm flex-1 truncate">
        {isUploaded ? (
          <>
            <img src={checkIcon} alt="check" className="w-4 h-4" />
            <span className="text-green-600 font-medium truncate">
              {fileName || "Terunggah"}
            </span>
          </>
        ) : (
          <span className="text-gray-500 italic">Belum ada file dipilih!</span>
        )}
      </div>
    </div>
  </div>
);

/* ================= Main Component ================= */
const DokumenAum = ({ formData, setFormData }) => {
  // Daftar dokumen sesuai kebutuhan backend
  const requiredDocuments = [
    { id: "ad_art", label: "AD/ART Muhammadiyah", value: "AD_ART" },
    { id: "sk", label: "Surat Keputusan (SK)", value: "SK" },
    { id: "qaidah", label: "Qaidah PPM", value: "QAIDAH_PPM" },
    { id: "npwp", label: "NPWP Perusahaan", value: "NPWP" },
  ];

  const handleUpload = (e, docType) => {
    const file = e.target.files[0];
    if (!file) return;

    setFormData((prev) => {
      // Logic: Hapus duplikat tipe yang sama sebelum menambah yang baru
      const filteredDocs = prev.documents.filter((d) => d.name !== docType);

      return {
        ...prev,
        documents: [
          ...filteredDocs,
          { name: docType, file: file },
        ],
      };
    });
  };

  return (
    <div className="flex flex-col gap-4">
      {/* HEADER DENGAN GRADIENT */}
      <div
        className="text-white font-medium px-4 py-3 rounded-t-lg"
        style={{
          background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)",
        }}
      >
        Dokumen Legalitas
      </div>

      {/* BODY */}
      <div className="bg-white rounded-b-lg p-8 border border-gray-200 flex flex-col gap-2">
        <p className="text-xs text-gray-400 mb-4">
          * Unggah dokumen pendukung dalam format PDF atau Gambar (Maks. 2MB).
        </p>

        {requiredDocuments.map((doc) => {
          // Cari file di state berdasarkan value/name
          const uploadedFile = formData.documents.find(
            (d) => d.name === doc.value
          );

          return (
            <DocumentItem
              key={doc.id}
              title={`Unggah Dokumen ${doc.label}`}
              fileName={uploadedFile?.file?.name}
              isUploaded={!!uploadedFile}
              onUpload={(e) => handleUpload(e, doc.value)}
            />
          );
        })}
      </div>
    </div>
  );
};

export default DokumenAum;