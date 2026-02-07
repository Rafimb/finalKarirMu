import { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import userIcon from "../../assets/icons/ProfilAum/user.svg";
import axios from 'axios';

/* ================= Reusable Components ================= */
const Input = ({ label, placeholder, value, onChange, type = "text" }) => (
  <div className="w-full">
    <label className="text-[13px] font-medium text-gray-700">{label}</label>
    <div className="flex items-center h-10.5 bg-[#F2F4F8] rounded-sm px-4 mt-1">
      <input
        type={type}
        placeholder={placeholder}
        value={value || ""}
        onChange={onChange}
        className="w-full bg-transparent text-sm outline-none"
      />
    </div>
  </div>
);

const Select = ({ label, placeholder, options = [], value, onChange, disabled }) => (
  <div className="w-full">
    <label className="text-[13px] font-medium text-gray-700">{label}</label>
    <div className="flex items-center h-10.5 bg-[#F2F4F8] rounded-sm px-4 mt-1">
      <select
        value={value || ""}
        onChange={onChange}
        disabled={disabled}
        className="w-full bg-transparent text-sm outline-none cursor-pointer"
      >
        <option value="" disabled>{placeholder}</option>
        {options.map((opt, i) => (
          <option key={i} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </div>
  </div>
);

const Textarea = ({ label, placeholder, value, onChange }) => (
  <div className="w-full">
    <label className="text-[13px] font-medium text-gray-700">{label}</label>
    <textarea
      rows={4}
      placeholder={placeholder}
      value={value || ""}
      onChange={onChange}
      className="mt-1 w-full bg-[#F2F4F8] px-4 py-3 rounded-sm text-sm resize-none outline-none"
    />
  </div>
);

/* ================= Main Component ================= */
const DataAum = ({ formData = {}, setFormData, submitHandler, agree, setAgree }) => {
  const navigate = useNavigate();
  const fileRef = useRef(null);
  const [logoPreview, setLogoPreview] = useState(null);
  const [showConfirm, setShowConfirm] = useState(false);
  
  // State untuk API Wilayah & Industri
  const [provinces, setProvinces] = useState([]);
  const [cities, setCities] = useState([]);
  const [loadingCity, setLoadingCity] = useState(false);
  const [industries, setIndustries] = useState([]);
  const [loadingIndustry, setLoadingIndustry] = useState(true);

  // 1. Fetch Industri (Logic Awal)
  useEffect(() => {
    const fetchIndustries = async () => {
      try {
        const res = await axios.get("http://localhost:5000/api/industries");
        setIndustries(res.data.data);
      } catch (err) {
        console.error("Gagal mengambil industry", err);
      } finally {
        setLoadingIndustry(false);
      }
    };
    fetchIndustries();
  }, []);

  // 2. Fetch Daftar Provinsi
  useEffect(() => {
    fetch("https://rizukiboy.github.io/api-wilayah-indonesia/api/provinces.json")
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((item) => ({ label: item.name, value: item.name, id: item.id }));
        setProvinces(formatted);
      })
      .catch((err) => console.error("Gagal load provinsi:", err));
  }, []);

  // 3. Fetch Daftar Kota
  useEffect(() => {
    if (!formData.province) {
      setCities([]);
      return;
    }
    const selectedProv = provinces.find((p) => p.value === formData.province);
    if (selectedProv) {
      setLoadingCity(true);
      fetch(`https://rizukiboy.github.io/api-wilayah-indonesia/api/regencies/${selectedProv.id}.json`)
        .then((res) => res.json())
        .then((data) => {
          const formatted = data.map((item) => ({ label: item.name, value: item.name }));
          setCities(formatted);
          setLoadingCity(false);
        })
        .catch((err) => {
          console.error("Gagal load kota:", err);
          setLoadingCity(false);
        });
    }
  }, [formData.province, provinces]);

  // Logic Preview Foto
  useEffect(() => {
    if (!formData.logo) {
      setLogoPreview(null);
      return;
    }
    if (formData.logo instanceof File) {
      const objectUrl = URL.createObjectURL(formData.logo);
      setLogoPreview(objectUrl);
      return () => URL.revokeObjectURL(objectUrl);
    } else if (typeof formData.logo === "string") {
      setLogoPreview(formData.logo);
    }
  }, [formData.logo]);

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) setFormData((prev) => ({ ...prev, logo: file }));
  };

  const handleChange = (key, value) => {
    setFormData((prev) => ({ ...prev, [key]: value }));
  };

  const onInternalSubmit = async () => {
    if (!formData.company_name || !formData.company_email || !formData.company_phone) {
      alert("Nama perusahaan, email, dan nomor telepon wajib diisi!");
      return false;
    }

    try {
      const data = new FormData();
      data.append("company_name", formData.company_name || "");
      data.append("company_email", formData.company_email || "");
      data.append("company_phone", formData.company_phone || "");
      data.append("company_url", formData.company_url || "");
      data.append("description", formData.description || "");
      data.append("address", formData.address || "");
      data.append("industry_id", formData.industry_id || ""); // Menggunakan ID sesuai logic awal
      data.append("employee_range", formData.employee_range || "");
      data.append("province", formData.province || "");
      data.append("city", formData.city || "");

      if (formData.logo instanceof File) {
        data.append("logo", formData.logo);
      }

      const names = [];
      if (formData.documents?.length) {
        formData.documents.forEach((doc) => {
          data.append("documents", doc.file);
          names.push(doc.name);
        });
      }
      data.append("document_names", JSON.stringify(names));

      await submitHandler(data);
      return true;
    } catch (err) {
      console.error("Gagal menyimpan data:", err);
      return false;
    }
  };

  return (
    <>
      {/* MODAL KONFIRMASI */}
      {showConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white w-623px rounded-xl shadow-lg overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="px-6 py-5">
              <h2 className="text-xl font-bold text-center">Ajukan Verifikasi Profil?</h2>
            </div>
            <div className="px-6"><hr className="border-gray-200" /></div>
            <div className="px-6 py-4 text-sm text-gray-700">
              Apakah Anda yakin data profil dan dokumen legalitas instansi sudah benar dan sesuai dengan dokumen asli?
            </div>
            <div className="px-6 py-4 text-sm text-gray-500 space-y-1">
              <p>Catatan:</p>
              <p>- Data yang diajukan akan diverifikasi oleh Admin Super.</p>
              <p>- Anda tidak dapat mengubah data profil selama proses verifikasi berlangsung.</p>
            </div>
            <div className="px-6"><hr className="border-gray-200" /></div>
            <div className="px-6 py-5 flex gap-4">
              <button
                onClick={() => setShowConfirm(false)}
                className="flex-1 border border-[#409144] text-[#409144] py-2.5 rounded-lg font-semibold hover:bg-green-50"
              >
                Periksa Kembali
              </button>
              <button
                onClick={async () => {
                  const success = await onInternalSubmit();
                  if (success) {
                    setShowConfirm(false);
                    navigate("/admin-aum/detail", { replace: true, state: { formData } });
                  } else {
                    alert("Gagal menyimpan data");
                  }
                }}
                className="flex-1 bg-[#409144] text-white py-2.5 rounded-lg font-semibold hover:opacity-90"
              >
                Ya, Ajukan
              </button>
            </div>
          </div>
        </div>
      )}

      {/* HEADER GRADASI */}
      <div
        className="px-4 py-3 rounded-t-lg mb-4 font-medium text-white"
        style={{ background: "linear-gradient(90deg, #004F8F 0%, #009B49 100%)" }}
      >
        Informasi Umum
      </div>

      <div className="bg-white rounded-b-lg p-8 flex flex-col gap-8 shadow-sm mb-10">
        {/* LOGO SECTION */}
        <div className="flex items-center gap-8">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-[#F2F4F8] flex items-center justify-center overflow-hidden border">
              {logoPreview ? (
                <img src={logoPreview} alt="Logo" className="w-full h-full object-cover" />
              ) : (
                <img src={userIcon} alt="Default" className="w-12 h-12 opacity-30" />
              )}
            </div>
            <div className="flex flex-col gap-1">
              <button
                type="button"
                onClick={() => fileRef.current.click()}
                className="border border-blue-600 text-blue-600 px-5 py-2 text-sm rounded hover:bg-blue-50 transition-colors"
              >
                Unggah Foto
              </button>
              <button
                type="button"
                className="text-sm text-red-500 hover:underline text-center pt-2"
                onClick={() => setFormData((prev) => ({ ...prev, logo: null }))}
              >
                Hapus
              </button>
              <input ref={fileRef} type="file" accept="image/*" hidden onChange={handleLogoUpload} />
            </div>
          </div>
          <div className="h-20 w-px bg-gray-300 hidden md:block" />
          <div className="text-sm text-gray-500 leading-relaxed hidden md:block">
            <p className="font-medium text-gray-700">Logo Perusahaan</p>
            <p>1. Min. 400 x 400px</p>
            <p>2. Max. 2MB</p>
            <p>3. Your face or company logo</p>
          </div>
        </div>

        {/* FORM SECTION */}
        <div className="grid md:grid-cols-2 gap-6">
          <Input label="Nama Perusahaan" placeholder="PT Contoh" value={formData.company_name} onChange={(e) => handleChange("company_name", e.target.value)} />
          <Input label="Email Perusahaan" placeholder="hrd@company.com" value={formData.company_email} onChange={(e) => handleChange("company_email", e.target.value)} />
          <Input label="Nomor Telepon" placeholder="+62" value={formData.company_phone} onChange={(e) => handleChange("company_phone", e.target.value)} />
          <Input label="Website" placeholder="https://company.com" value={formData.company_url} onChange={(e) => handleChange("company_url", e.target.value)} />

          <Select
            label="Provinsi"
            placeholder="Pilih provinsi"
            options={provinces}
            value={formData.province}
            onChange={(e) => setFormData(prev => ({ ...prev, province: e.target.value, city: "" }))}
          />

          <Select
            label="Kota / Kabupaten"
            placeholder={loadingCity ? "Loading..." : formData.province ? "Pilih kota" : "Pilih provinsi dahulu"}
            options={cities}
            value={formData.city}
            onChange={(e) => handleChange("city", e.target.value)}
            disabled={!formData.province || loadingCity}
          />

          {/* Logic Dropdown Industri (Tetap menggunakan API backend) */}
          <div className="w-full">
            <label className="text-[13px] font-medium text-gray-700">Bidang Industri</label>
            <div className="flex items-center h-10.5 bg-[#F2F4F8] rounded-sm px-4 mt-1">
              <select
                value={formData.industry_id || ""}
                onChange={(e) => handleChange("industry_id", e.target.value)}
                disabled={loadingIndustry}
                className="w-full bg-transparent text-sm outline-none cursor-pointer"
              >
                <option value="" disabled>{loadingIndustry ? "Memuat..." : "Pilih industri"}</option>
                {industries.map((item) => (
                  <option key={item._id} value={item._id}>{item.name}</option>
                ))}
              </select>
            </div>
          </div>

          <Select
            label="Jumlah Karyawan"
            placeholder="Pilih jumlah"
            options={[
              { label: "1 - 10", value: "1" },
              { label: "11 - 50", value: "11" },
              { label: "51 - 200", value: "51" },
              { label: "200+", value: "201" },
            ]}
            value={formData.employee_range}
            onChange={(e) => handleChange("employee_range", e.target.value)}
          />
        </div>

        <Textarea label="Deskripsi" placeholder="Profil singkat..." value={formData.description} onChange={(e) => handleChange("description", e.target.value)} />
        <Textarea label="Alamat Lengkap" placeholder="Alamat lengkap..." value={formData.address} onChange={(e) => handleChange("address", e.target.value)} />

        <label className="flex items-start gap-2 text-sm text-gray-600 cursor-pointer pt-2">
          <input type="checkbox" checked={agree} onChange={(e) => setAgree(e.target.checked)} className="mt-1 w-4 h-4 accent-blue-600" />
          <span>Saya menyatakan bahwa seluruh dokumen yang diunggah adalah benar dan valid.</span>
        </label>

        <div className="flex justify-end pt-2">
          <button
            type="button"
            onClick={() => {
              if (!formData.company_name || !formData.company_email || !formData.company_phone) {
                alert("Mohon lengkapi nama, email, dan telepon perusahaan!");
                return;
              }
              setShowConfirm(true);
            }}
            disabled={!agree}
            className={`px-8 py-2.5 rounded text-sm font-semibold transition-all duration-200 
              ${agree ? "bg-[#409144] text-white hover:opacity-90 active:scale-95" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
          >
            Simpan Dokumen
          </button>
        </div>
      </div>
    </>
  );
};

export default DataAum;